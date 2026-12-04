import { gs, GlideRecord, GlideAggregate, GlideDateTime } from '@servicenow/glide'
import { SCOPE, PROPERTIES, scoreOf, utilizationOf } from './rules.ts'

type LogEntry = { ts: number; level: 'info' | 'warn' | 'error'; step: number; message: string }

const T = {
    capability: SCOPE + '_capability',
    assessment: SCOPE + '_assessment',
    result: SCOPE + '_result',
}
const MAX_LOG_CHARS = 60000

const str = (gr: any, f: string): string => {
    const v = gr.getValue(f)
    return v === null || v === undefined ? '' : String(v)
}
const num = (gr: any, f: string): number | null => {
    const v = str(gr, f)
    return v === '' || isNaN(Number(v)) ? null : Number(v)
}
const bool = (gr: any, f: string) => str(gr, f) === '1' || str(gr, f) === 'true'
const prop = (name: string) => gs.getProperty(SCOPE + '.' + name, PROPERTIES[name] ? PROPERTIES[name].def : '')
const now = () => new GlideDateTime().getNumericValue()

/** Value of a GlideAggregate over table + encoded query + date window. Returns { value } or { reason }. */
function aggregate(table: string, filter: string, dateField: string, daysBack: number): { value?: number; reason?: string } {
    const probe = new GlideRecord(table)
    if (!probe.isValid()) return { reason: 'Measure table ' + table + ' does not exist on this instance' }
    if (filter && !probe.isEncodedQueryValid(filter)) return { reason: 'Filter is not valid for ' + table }
    if (dateField && !probe.isValidField(dateField)) return { reason: 'Date field ' + dateField + ' not found on ' + table }
    const ga = new GlideAggregate(table)
    if (filter) ga.addEncodedQuery(filter)
    if (dateField && daysBack > 0) {
        const from = new GlideDateTime()
        from.addDaysUTC(-daysBack)
        ga.addQuery(dateField, '>=', from.getValue())
        ga.addQuery(dateField, '<=', new GlideDateTime().getValue())
    }
    ;(ga as any).addAggregate('COUNT')
    ga.setGroup(false)
    ga.query()
    if (!ga.next()) return { value: 0 }
    return { value: Number((ga as any).getAggregate('COUNT') || 0) }
}

export type MeasureOptions = {
    add?: (level: LogEntry['level'], step: number, message: string) => void
    startMs?: number
    limitMinutes?: number
    capabilityIds?: string[]
}
export type MeasureSummary = { count: number; unit: string; detail: string; inactive: number; slow: number }
type CapabilityOptions = {
    add: (level: LogEntry['level'], step: number, message: string) => void
    deadline: number
    defaultDays: number
    slowSeconds: number
    timingLog: boolean
}

function _measure(assessmentId: string, c: any, options: CapabilityOptions): { limitHit: boolean; slow: boolean } {
    const t0 = now()
    const cap = { licensed: bool(c, 'licensed'), installed: bool(c, 'installed'), target: num(c, 'target_value') }
    const table = str(c, 'measure_table'), filter = str(c, 'measure_filter'), dateField = str(c, 'date_field') || 'sys_created_on'
    const configuredDays = num(c, 'days_back')
    const usingDefaultDays = configuredDays === null || configuredDays <= 0
    const days = usingDefaultDays ? options.defaultDays : configuredDays
    let actual: number | null = null, reason = '', limitHit = false
    try {
        if (cap.licensed && !cap.installed) reason = ''
        else if (options.deadline && now() > options.deadline) {
            reason = 'Run time limit reached'
            limitHit = true
        } else if (!table) reason = 'No measure table configured'
        else {
            if (usingDefaultDays) options.add('info', 3, 'Using default look-back of ' + days + ' days from ' + SCOPE + '.default_days_back for ' + str(c, 'name') + '.')
            const r = aggregate(table, filter, dateField, days)
            if (r.reason) {
                reason = r.reason
                options.add('warn', 3, 'Not measured: ' + str(c, 'name') + ' – ' + reason + '.')
            } else actual = r.value === undefined ? null : r.value
        }
    } catch (ex) {
        reason = 'Measurement error'
        options.add('error', 3, 'Measurement failed for ' + str(c, 'name') + ': ' + ex)
    }
    const sc = scoreOf(cap, actual, reason || undefined)
    const util = utilizationOf(num(c, 'entitled_count'), num(c, 'allocated_count'))
    const ms = now() - t0
    const slow = ms > options.slowSeconds * 1000
    if (slow) {
        options.add('warn', 3, 'Slow capability: ' + str(c, 'name') + ' took ' + Math.round(ms / 1000) + ' s (' + table + ').')
    } else if (options.timingLog && actual !== null) options.add('info', 3, 'Timing: ' + str(c, 'name') + ' – ' + ms + ' ms (' + table + ').')

    const r = new GlideRecord(T.result)
    r.initialize()
    r.setValue('assessment', assessmentId)
    r.setValue('capability', c.getUniqueValue())
    r.setValue('licensed', cap.licensed)
    r.setValue('installed', cap.installed)
    if (actual !== null) r.setValue('actual_value', actual)
    if (cap.target !== null) r.setValue('target_value', cap.target)
    if (sc.score !== null) r.setValue('score', sc.score)
    if (util.utilization !== null) r.setValue('utilization', util.utilization)
    r.setValue('over_allocated', util.overAllocated)
    r.setValue('measurement_status', sc.status)
    r.setValue('reason', sc.reason)
    r.setValue('measure_table', table)
    r.setValue('filter_used', filter.slice(0, 1000))
    r.setValue('days_back', days)
    r.setValue('weight', num(c, 'weight') === null ? 1 : num(c, 'weight'))
    if (num(c, 'entitled_count') !== null) r.setValue('entitled_count', num(c, 'entitled_count'))
    if (num(c, 'allocated_count') !== null) r.setValue('allocated_count', num(c, 'allocated_count'))
    r.setValue('duration_ms', ms)
    r.insert()
    return { limitHit, slow }
}

/** Measures every active Capability and writes one Result per Capability for an existing assessment. */
export function run(assessmentId: string, options?: MeasureOptions): MeasureSummary {
    const opts = options || {}
    const assessment = new GlideRecord(T.assessment)
    if (!assessmentId || !assessment.get(String(assessmentId))) {
        gs.error('PivotMetricEngine: assessment not found')
        return { count: 0, unit: 'results', detail: 'assessment not found', inactive: 0, slow: 0 }
    }

    const entries: LogEntry[] = []
    const add: CapabilityOptions['add'] =
        opts.add || ((level, step, message) => entries.push({ ts: now(), level, step, message }))
    const startMs = opts.startMs === undefined ? now() : opts.startMs
    const limitMinutes = opts.limitMinutes === undefined ? Number(prop('max_run_minutes')) || 0 : opts.limitMinutes
    const deadline = limitMinutes ? startMs + limitMinutes * 60000 : 0
    const settings: CapabilityOptions = {
        add,
        deadline,
        defaultDays: Number(prop('default_days_back')) || 90,
        slowSeconds: Number(prop('slow_capability_seconds')) || 60,
        timingLog: String(prop('timing_log')) === 'true',
    }
    let inactive = 0, slow = 0, limitHit = false, results = 0
    const inact = new GlideAggregate(T.capability)
    inact.addQuery('active', '=', false)
    if (opts.capabilityIds) inact.addQuery('sys_id', 'IN', opts.capabilityIds.join(','))
    ;(inact as any).addAggregate('COUNT')
    inact.query()
    if (inact.next()) inactive = Number((inact as any).getAggregate('COUNT')) || 0

    const capabilities = new GlideRecord(T.capability)
    capabilities.addQuery('active', true)
    if (opts.capabilityIds) capabilities.addQuery('sys_id', 'IN', opts.capabilityIds.join(','))
    capabilities.orderBy('name')
    capabilities.query()
    while (capabilities.next()) {
        const measured = _measure(String(assessmentId), capabilities, settings)
        if (measured.limitHit) limitHit = true
        if (measured.slow) slow++
        results++
    }
    if (limitHit) add('warn', 3, 'Run time limit of ' + limitMinutes + ' min reached: the remaining capabilities are Not Measured.')

    const summary: MeasureSummary = {
        count: results,
        unit: 'results',
        detail: inactive + ' inactive skipped' + (slow ? ', ' + slow + ' slow' : ''),
        inactive,
        slow,
    }
    if (!opts.add) {
        add('info', 3, 'measure: ' + summary.count + ' ' + summary.unit + ' (' + summary.detail + ').')
        const log: LogEntry[] = str(assessment, 'log') ? JSON.parse(str(assessment, 'log')) : []
        if (!Array.isArray(log)) throw new Error('Cannot save measurement log: assessment log is not an array.')
        log.push.apply(log, entries)
        let text = JSON.stringify(log)
        while (text.length > MAX_LOG_CHARS && log.length > 20) {
            log.splice(10, 1)
            text = JSON.stringify(log)
        }
        assessment.setValue('log', text)
        assessment.update()
    }
    return summary
}

export { run as _measure }