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

function aggregateCount(table: string, filter: string): number {
    const ga = new GlideAggregate(table)
    if (filter) ga.addEncodedQuery(filter)
    ;(ga as any).addAggregate('COUNT')
    ga.setGroup(false)
    ga.query()
    return ga.next() ? Number((ga as any).getAggregate('COUNT') || 0) : 0
}

/** Value of a GlideAggregate over table + encoded query + date window. Returns { value } or { reason }. */
function aggregate(table: string, filter: string, dateField: string, daysBack: number): { value?: number; reason?: string; detail?: string } {
    const probe = new GlideRecord(table)
    if (!probe.isValid()) return { reason: 'Measure table not found', detail: 'Measure table ' + table + ' does not exist on this instance' }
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
    testFailCapabilityId?: string // Test-only failure injection; the Script Include does not expose it.
}
export type MeasureSummary = { count: number; unit: string; detail: string; inactive: number; slow: number; limitHit: boolean }
type CapabilityOptions = {
    add: (level: LogEntry['level'], step: number, message: string) => void
    deadline: number
    defaultDays: number
    timingLog: boolean
    logLevel: string
}
type ResultValues = {
    capability: string
    licensed: boolean
    installed: boolean
    actual: number | null
    target: number | null
    score: number | null
    overAllocated: boolean
    status: string
    reason: string
    measureTable: string
    filter: string
    daysBack: number
    weight: number
    entitled: number | null
    allocated: number | null
    durationMs: number
}

/** Per run: capability sys_ids that already have a Result for the assessment (filled at the start of measure()). */
const existingResults: { [assessmentId: string]: { [capabilityId: string]: boolean } } = {}

function _writeResult(assessmentId: string, values: ResultValues): void {
    const purchased = values.entitled
    const allocated = values.allocated !== null && values.allocated !== undefined && isFinite(values.allocated) && values.allocated > 0
        ? values.allocated
        : 0
    const utilization = utilizationOf(purchased, allocated).utilization
    const result = new GlideRecord(T.result)
    let exists = false
    // Speed: a run's first pass knows which capabilities already have a Result for this assessment (normally none).
    const known = existingResults[assessmentId]
    if (!known || known[values.capability]) {
        result.addQuery('assessment', assessmentId)
        result.addQuery('capability', values.capability)
        result.setLimit(1)
        result.query()
        exists = result.next()
    }
    if (!exists) result.initialize()
    // The values are calculated here (score 0–100, utilization), so the edit-time range rule is not needed.
    result.setWorkflow(false)

    result.setValue('assessment', assessmentId)
    result.setValue('capability', values.capability)
    result.setValue('licensed', values.licensed)
    result.setValue('installed', values.installed)
    result.setValue('actual_value', values.actual === null ? '' : values.actual)
    result.setValue('target_value', values.target === null ? '' : values.target)
    result.setValue('score', values.score === null ? '' : values.score)
    result.setValue('utilization', utilization === null ? '' : utilization)
    result.setValue('over_allocated', values.overAllocated)
    result.setValue('measurement_status', values.status)
    result.setValue('reason', values.reason)
    result.setValue('measure_table', values.measureTable)
    result.setValue('filter_used', values.filter.slice(0, 1000))
    result.setValue('days_back', values.daysBack)
    result.setValue('weight', values.weight)
    result.setValue('entitled_count', values.entitled === null ? '' : values.entitled)
    result.setValue('allocated_count', values.allocated === null ? '' : values.allocated)
    result.setValue('duration_ms', values.durationMs)

    const savedId = exists ? result.update() : result.insert()
    if (!savedId) throw new Error('PivotMetricEngine: unable to save Result for capability ' + values.capability)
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
        if (options.deadline && now() >= options.deadline) {
            reason = 'Run time limit reached'
            limitHit = true
        } else if (cap.licensed && !cap.installed) reason = ''
        else if (!table) reason = 'No measure table configured'
        else {
            if (usingDefaultDays) options.add('info', 3, 'Using default look-back of ' + days + ' days from ' + SCOPE + '.default_days_back for ' + str(c, 'name') + '.')
            const r = aggregate(table, filter, dateField, days)
            if (r.reason) {
                reason = r.reason
                options.add('warn', 3, 'Not measured: ' + str(c, 'name') + ' – ' + reason + (r.detail ? ' (' + r.detail + ')' : '') + '.') // PIV-017.02: "Not measured: <capability> – Measure table not found" + the table name
            } else actual = r.value === undefined ? null : r.value
        }
    } catch (ex) {
        reason = 'Measurement error'
        options.add('error', 3, 'Measurement failed for ' + str(c, 'name') + ': ' + ex)
    }
    const sc = scoreOf(cap, actual, reason || undefined)
    const util = utilizationOf(num(c, 'entitled_count'), num(c, 'allocated_count'))
    const ms = now() - t0
    const slow = ms > 60000
    if (slow && options.logLevel !== 'error') {
        options.add('warn', 3, 'Slow capability: ' + str(c, 'name') + ' took ' + Math.round(ms / 1000) + ' s')
    } else if (options.timingLog && options.logLevel !== 'error') {
        options.add('info', 3, 'Timing: ' + str(c, 'name') + ' – measure table ' + (table || 'none') + ' – ' + ms + ' ms.')
    }

    _writeResult(String(assessmentId), {
        capability: String(c.getUniqueValue()),
        licensed: cap.licensed,
        installed: cap.installed,
        actual,
        target: cap.target,
        score: sc.score,
        overAllocated: util.overAllocated,
        status: sc.status,
        reason: sc.reason,
        measureTable: table,
        filter,
        daysBack: days,
        weight: num(c, 'weight') === null ? 1 : Number(num(c, 'weight')),
        entitled: num(c, 'entitled_count'),
        allocated: num(c, 'allocated_count'),
        durationMs: ms,
    })
    return { limitHit, slow }
}

/** Measures every active Capability and writes one Result per Capability for an existing assessment. */
export function run(assessmentId: string, options?: MeasureOptions): MeasureSummary {
    const opts = options || {}
    const assessment = new GlideRecord(T.assessment)
    if (!assessmentId || !assessment.get(String(assessmentId))) {
        gs.error('PivotMetricEngine: assessment not found')
        return { count: 0, unit: 'results', detail: 'assessment not found', inactive: 0, slow: 0, limitHit: false }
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
        timingLog: String(prop('timing_log')) === 'true',
        logLevel: String(prop('log_level') || 'info').trim().toLowerCase(),
    }
    let inactive = 0, slow = 0, limitHit = false
    const inact = new GlideAggregate(T.capability)
    inact.addQuery('active', '=', false)
    if (opts.capabilityIds) inact.addQuery('sys_id', 'IN', opts.capabilityIds.join(','))
    ;(inact as any).addAggregate('COUNT')
    inact.query()
    if (inact.next()) inactive = Number((inact as any).getAggregate('COUNT')) || 0

    // Which capabilities already have a Result for this assessment (re-measure); one query instead of one per capability.
    const have: { [capabilityId: string]: boolean } = {}
    const prior = new GlideRecord(T.result)
    prior.addQuery('assessment', String(assessmentId))
    prior.query()
    while (prior.next()) have[str(prior, 'capability')] = true
    existingResults[String(assessmentId)] = have

    const capabilities = new GlideRecord(T.capability)
    capabilities.addQuery('active', true)
    if (opts.capabilityIds) capabilities.addQuery('sys_id', 'IN', opts.capabilityIds.join(','))
    capabilities.orderBy('name')
    capabilities.query()
    while (capabilities.next()) {
        const capabilityId = String(capabilities.getUniqueValue())
        try {
            if (opts.testFailCapabilityId === capabilityId) throw new Error('Simulated measurement error')
            const measured = _measure(String(assessmentId), capabilities, settings)
            if (measured.limitHit || (deadline && now() >= deadline)) limitHit = true
        } catch (ex) {
            const name = str(capabilities, 'name')
            add('error', 3, 'Measurement failed for ' + name + ': ' + ex)
            const cap = { licensed: bool(capabilities, 'licensed'), installed: bool(capabilities, 'installed'), target: num(capabilities, 'target_value') }
            const sc = scoreOf(cap, null, 'Measurement error')
            const util = utilizationOf(num(capabilities, 'entitled_count'), num(capabilities, 'allocated_count'))
            const configuredDays = num(capabilities, 'days_back')
            _writeResult(String(assessmentId), {
                capability: capabilityId,
                licensed: cap.licensed,
                installed: cap.installed,
                actual: null,
                target: cap.target,
                score: sc.score,
                overAllocated: util.overAllocated,
                status: sc.status,
                reason: sc.reason,
                measureTable: str(capabilities, 'measure_table'),
                filter: str(capabilities, 'measure_filter'),
                daysBack: configuredDays === null || configuredDays <= 0 ? settings.defaultDays : configuredDays,
                weight: num(capabilities, 'weight') === null ? 1 : Number(num(capabilities, 'weight')),
                entitled: num(capabilities, 'entitled_count'),
                allocated: num(capabilities, 'allocated_count'),
                durationMs: 0,
            })
        }
    }
    if (limitHit) add('warn', 3, 'Run time limit of ' + limitMinutes + ' min reached: the remaining capabilities are Not Measured.')

    const activeCount = aggregateCount(T.capability, 'active=true')
    const scopedCount = opts.capabilityIds
        ? aggregateCount(T.capability, 'active=true^sys_idIN' + opts.capabilityIds.join(','))
        : activeCount
    slow = aggregateCount(T.result, 'assessment=' + assessmentId + '^duration_ms>60000')
    const summary: MeasureSummary = {
        count: scopedCount,
        unit: 'results',
        detail: inactive + ' inactive skipped' + (slow ? ', ' + slow + ' slow' : ''),
        inactive,
        slow,
        limitHit,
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