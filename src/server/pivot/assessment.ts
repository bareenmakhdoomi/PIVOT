// PIV-034 – the PIVOT assessment orchestrator (design B9). One entry point, run(assessmentId), used by the weekly
// job (PIV-035), Run Now through the event x_enno_pivot.run_assessment (PIV-036) and the PivotAssessment script include.
// Steps, always in this order (log step numbers in brackets):
//   [1] start · [2] discover · [3] measure (+ utilization) · [4] score · [5] outcomes · [6] gaps · [7] priority
//   [8] roadmap · [9] notify · [10] complete. Each step logs "<step>: <count> <unit> in <seconds> s".
// A step that throws stops the run: status Failed, the step name and error in the log, later steps do not run.
// Every count is a GlideAggregate (never a row-by-row loop). Only PIVOT tables are written.
import { gs, GlideRecord, GlideAggregate, GlideDateTime } from '@servicenow/glide'
import { SCOPE, PROPERTIES, OPP_ACTIVE, overallScore, priorityOf, priorityReason, roadmapPhase } from './rules.ts'
import { runDiscovery, LogEntry } from './discovery.ts'
import { run as runMetricEngine } from './metric-engine.ts'
import { PivotOutcomeEngine } from './outcome-engine.ts'
import { runGapRules } from './gaps.ts'
import { generate as generateRoadmap } from './roadmap.ts'
import { briefingForRun } from './ai.ts'

const T = {
    capability: SCOPE + '_capability',
    assessment: SCOPE + '_assessment',
    result: SCOPE + '_result',
    opportunity: SCOPE + '_opportunity',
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
const parseJson = (value: string, fallback: any) => {
    if (!value) return fallback
    try {
        return JSON.parse(value)
    } catch (ex) {
        return fallback
    }
}

export type RunSummary = { ok: boolean; number: string; sysId: string; overallScore: number | null; message: string }
export type RunOptions = {
    failAt?: string
    capabilityIds?: string[]
    testFailMeasureCapabilityId?: string
    limitMinutes?: number | string
    measureStartMs?: number
} // tests only
export const STEPS = ['discover', 'measure', 'score', 'outcomes', 'gaps', 'priority', 'roadmap', 'notify']
export const EVENT_RUN = SCOPE + '.run_assessment'
export const EVENT_COMPLETE = SCOPE + '.run_complete'
export const EVENT_FAILED = SCOPE + '.run_failed'
const secs = (ms: number) => String(Math.round(ms / 100) / 10)

/** Aggregate count helper for summary totals; never counts records by iterating Result rows. */
function aggregateCount(table: string, filter: string): number {
    const ga = new GlideAggregate(table)
    if (filter) ga.addEncodedQuery(filter)
    ;(ga as any).addAggregate('COUNT')
    ga.setGroup(false)
    ga.query()
    return ga.next() ? Number((ga as any).getAggregate('COUNT') || 0) : 0
}

export type MeasureOptions = {
    add?: (level: LogEntry['level'], step: number, message: string) => void
    startMs?: number
    limitMinutes?: number
    capabilityIds?: string[]
    testFailCapabilityId?: string
}
export type MeasureSummary = { count: number; unit: string; detail: string; inactive: number; slow: number; limitHit: boolean }

export function setMeasurementSummary(assessment: any, measured: number, notMeasured: number, inactive: number, slow: number) {
    assessment.setValue('scored_count', measured)
    assessment.setValue('not_measured_count', notMeasured)
    assessment.setValue('inactive_count', inactive)
    assessment.setValue('slow_count', slow)
}

/** Backward-compatible assessment helper; measurement implementation lives in PivotMetricEngine. */
export function _measure(assessmentId: string, options?: MeasureOptions): MeasureSummary {
    return runMetricEngine(assessmentId, options)
}

/** The run that blocks a new one (Queued or Running), or null. A run older than 2 × the time limit
 *  (at least 60 minutes) is treated as crashed and set to Failed so it no longer blocks (PIV-035.03 / PIV-036.06). */
export function busyRun(): { number: string; sysId: string; status: string } | null {
    const limitMinutes = Number(prop('max_run_minutes')) || 0
    const busy = new GlideRecord(T.assessment)
    busy.addQuery('status', 'IN', 'queued,running')
    busy.query()
    while (busy.next()) {
        const started = str(busy, 'run_date') || str(busy, 'sys_created_on') // hand-made records have no run date
        const age = started ? (now() - new GlideDateTime(started).getNumericValue()) / 60000 : 0
        if (age < Math.max(60, limitMinutes * 2)) return { number: str(busy, 'number'), sysId: busy.getUniqueValue(), status: str(busy, 'status') }
        const was = str(busy, 'status')
        busy.setValue('status', 'failed')
        busy.setValue('log', JSON.stringify([{ ts: now(), level: 'error', step: 10, message: 'Set to Failed: it stayed ' + was + ' for ' + Math.round(age) + ' minutes (crashed or created by hand).' }]))
        busy.update()
    }
    return null
}

/** Creates a Queued assessment (PIV-034.03). Refused while another run is Queued or Running. */
export function queueAssessment(trigger: 'weekly' | 'run_now', runBy: string): RunSummary {
    const b = busyRun()
    if (b) return { ok: false, number: b.number, sysId: '', overallScore: null, message: 'An assessment is already running. Try again when it completes.' }
    const a = new GlideRecord(T.assessment)
    a.newRecord()
    a.setValue('status', 'queued')
    a.setValue('trigger', trigger)
    if (runBy) a.setValue('run_by', runBy)
    const sysId = String(a.insert() || '')
    if (!sysId) return { ok: false, number: '', sysId: '', overallScore: null, message: 'The assessment record could not be created.' }
    a.get(sysId)
    return { ok: true, number: str(a, 'number'), sysId, overallScore: null, message: str(a, 'number') + ' queued.' }
}

/** Run Now (PIV-036): queue an assessment and fire the event; the script action runs it in the background. */
export function startRunNow(runBy: string): RunSummary {
    const q = queueAssessment('run_now', runBy)
    if (!q.ok) {
        if (q.number) return Object.assign({}, q, { message: 'Assessment ' + q.number + ' is already running. Only one assessment can run at a time.' })
        return q
    }
    const a = new GlideRecord(T.assessment)
    a.get(q.sysId)
    gs.eventQueue(EVENT_RUN, a, q.sysId, runBy)
    return { ok: true, number: q.number, sysId: q.sysId, overallScore: null, message: 'Assessment started. Refresh this list to see progress.' }
}

/** Queue and run straight away in this thread (weekly job, on-demand job, background tests). */
export function runAssessment(trigger: 'weekly' | 'run_now', runBy: string, opts?: RunOptions): RunSummary {
    const q = queueAssessment(trigger, runBy)
    if (!q.ok) return { ok: false, number: q.number, sysId: '', overallScore: null, message: 'Assessment ' + q.number + ' is already running. Only one assessment can run at a time.' }
    return run(q.sysId, opts)
}

export type TimedTestSummary = {
    ok: boolean
    passed: boolean
    number: string
    sysId: string
    durationSeconds: number
    thresholdSeconds: number
    slowCapabilities: string[]
    slowest3: string[]
    message: string
}

/** Run a full assessment and save the timed-test result on the Assessment record. */
export function runTimedTest(runBy: string, opts?: RunOptions & { thresholdMinutes?: number }): TimedTestSummary {
    const run = runAssessment('run_now', runBy, opts)
    if (!run.sysId) {
        return {
            ok: false, passed: false, number: run.number, sysId: '', durationSeconds: 0,
            thresholdSeconds: 0, slowCapabilities: [], slowest3: [],
            message: run.message,
        }
    }

    const thresholdMinutes = opts && opts.thresholdMinutes !== undefined
        ? Number(opts.thresholdMinutes)
        : Number(prop('timed_run_threshold_minutes'))
    const thresholdSeconds = Number.isFinite(thresholdMinutes) && thresholdMinutes > 0
        ? Math.round(thresholdMinutes * 60)
        : 0

    const a = new GlideRecord(T.assessment)
    if (!a.get(run.sysId)) {
        return {
            ok: false, passed: false, number: run.number, sysId: run.sysId, durationSeconds: 0,
            thresholdSeconds, slowCapabilities: [], slowest3: [],
            message: 'Timed test Assessment record was not found.',
        }
    }

    const rawDuration = num(a, 'duration_seconds')
    const durationSeconds = rawDuration === null ? 0 : rawDuration
    const slow: string[] = []
    const slowest: Array<{ name: string; ms: number }> = []
    const r = new GlideRecord(T.result)
    r.addQuery('assessment', run.sysId)
    r.addQuery('duration_ms', '>', 60000)
    r.orderByDesc('duration_ms')
    r.query()
    while (r.next()) {
        const ms = num(r, 'duration_ms')
        const name = r.getDisplayValue('capability') || str(r, 'capability')
        if (ms === null) continue
        slow.push(name + ': ' + ms + ' ms')
    }

    const top3 = new GlideRecord(T.result)
    top3.addQuery('assessment', run.sysId)
    top3.orderByDesc('duration_ms')
    top3.setLimit(3)
    top3.query()
    while (top3.next()) {
        const ms = num(top3, 'duration_ms')
        const name = top3.getDisplayValue('capability') || str(top3, 'capability')
        if (ms !== null) slowest.push({ name, ms })
    }

    const failedByThreshold = thresholdSeconds > 0 && durationSeconds > thresholdSeconds
    const passed = run.ok && !failedByThreshold
    const slowest3 = slowest.map((x) => x.name + ': ' + x.ms + ' ms')
    const timedStatus = passed ? 'pass' : 'fail'
    a.setValue('timed_test_status', timedStatus)
    a.setValue('timed_test_threshold_seconds', thresholdSeconds)
    a.setValue('timed_test_slow_capabilities', slow.join('\n') || 'None')
    a.setValue('timed_test_slowest3', slowest3.join('\n') || 'None')

    const log: LogEntry[] = parseJson(str(a, 'log'), [])
    const message = passed
        ? 'Timed run test passed: ' + durationSeconds + ' s; threshold ' + thresholdSeconds + ' s.'
        : 'Timed run test failed: ' + durationSeconds + ' s exceeds threshold ' + thresholdSeconds + ' s.'
    log.push({ ts: now(), level: passed ? 'info' : 'error', step: 10, message })
    a.setValue('log', JSON.stringify(log).slice(0, 65000))
    if (failedByThreshold) a.setValue('status', 'failed')
    a.update()

    return {
        ok: run.ok,
        passed,
        number: run.number,
        sysId: run.sysId,
        durationSeconds,
        thresholdSeconds,
        slowCapabilities: slow,
        slowest3,
        message,
    }
}

/** PIV-034.01 – the orchestrator. Runs one Queued assessment through every step. */
export function run(assessmentId: string, opts?: RunOptions): RunSummary {
    const o0: RunOptions = opts || {}
    const a = new GlideRecord(T.assessment)
    if (!assessmentId || !a.get(String(assessmentId))) {
        gs.warn('PIVOT assessment: Assessment not found (' + assessmentId + ')')
        return { ok: false, number: '', sysId: '', overallScore: null, message: 'Assessment not found' }
    }
    const sysId = a.getUniqueValue(), number = str(a, 'number'), status = str(a, 'status')
    if (status === 'complete' || status === 'complete_with_warnings') {
        gs.info('PIVOT assessment ' + number + ': Assessment already complete')
        return { ok: false, number, sysId, overallScore: num(a, 'overall_score'), message: 'Assessment already complete' }
    }
    if (status && status !== 'queued') {
        gs.info('PIVOT assessment ' + number + ': not started, status is ' + status)
        return { ok: false, number, sysId, overallScore: null, message: 'Assessment ' + number + ' is ' + status + '; only a Queued assessment can run.' }
    }

    const limitMinutes = o0.limitMinutes === undefined
        ? Number(prop('max_run_minutes')) || 0
        : Number(o0.limitMinutes) || 0
    const runStartedAt = new GlideDateTime()
    const runStartedAtValue = runStartedAt.getValue()
    const startMs = runStartedAt.getNumericValue()
    const log: LogEntry[] = []
    const add = (level: LogEntry['level'], step: number, message: string) => log.push({ ts: now(), level, step, message })
    const save = (fields: { [k: string]: any }) => {
        let text = JSON.stringify(log)
        while (text.length > MAX_LOG_CHARS && log.length > 20) {
            log.splice(10, 1)
            text = JSON.stringify(log)
        }
        a.setValue('log', text)
        Object.keys(fields).forEach((k) => a.setValue(k, fields[k]))
        a.update()
    }
    const duration = () => {
        const d = new GlideDateTime('1970-01-01 00:00:00')
        d.add(Math.max(1000, now() - startMs)) // PIV-034.05 – never 0
        return d.getValue()
    }
    const durationSeconds = () => Math.max(1, Math.round((now() - startMs) / 1000))
    // PIV-034.03 / .05 – Running, with run date and run by (the scheduled job's user for weekly runs)
    if (!str(a, 'run_by')) a.setValue('run_by', gs.getUserID())
    const trigger = str(a, 'trigger')
    add('info', 1, 'Started by ' + gs.getUserDisplayName() + ' (' + (trigger === 'run_now' ? 'Run Now' : 'weekly schedule') + ').' + (limitMinutes ? ' Time limit ' + limitMinutes + ' min.' : ' No time limit set.'))
    save({ status: 'running', run_date: runStartedAtValue })

    // One step: runs fn, logs "<name>: <count> <unit> (<detail>) in <s> s". A throw carries the step name.
    let current = ''
    const step = (n: number, name: string, fn: () => { count: number; unit: string; detail?: string }) => {
        current = name
        if (o0.capabilityIds && name !== 'measure' && name !== 'score') {
            add('info', n, name + ' skipped for fixture-scoped test run.')
            save({})
            return { count: 0, unit: 'steps', detail: 'skipped for fixture-scoped test run' }
        }
        const t0 = now()
        if (o0.failAt === name) throw new Error('Forced failure for the test')
        const r = fn()
        add('info', n, name + ': ' + r.count + ' ' + r.unit + (r.detail ? ' (' + r.detail + ')' : '') + ' in ' + secs(now() - t0) + ' s')
        save({})
    }

    let pvs: number | null = null
    try {
        // ---- [2] discover
        step(2, 'discover', () => {
            const d = runDiscovery(runStartedAtValue)
            d.log.forEach((l) => log.push(l))
            const caps = d.licences.created + d.licences.updated + d.apps.created + d.apps.updated + d.plugins.created + d.plugins.updated
            return { count: caps, unit: 'capabilities created or updated', detail: d.licences.read + ' licences, ' + d.apps.read + ' store apps, ' + d.plugins.read + ' plugins read' }
        })

        // ---- [3] measure (usage and licence utilization) – one Result per active capability
        let inactive = 0, slow = 0, limitHit = false
        step(3, 'measure', () => {
            const measured = _measure(sysId, {
                add,
                startMs: o0.measureStartMs === undefined ? startMs : o0.measureStartMs,
                limitMinutes,
                capabilityIds: o0.capabilityIds,
                testFailCapabilityId: o0.testFailMeasureCapabilityId,
            })
            inactive = measured.inactive
            slow = measured.slow
            limitHit = measured.limitHit
            return measured
        })

        // ---- [4] score – reads the Results created by this assessment (PIV-034.02 AC 2)
        let measured = 0, notMeasured = 0
        step(4, 'score', () => {
            const scores: { score: number | null; weight: number | null }[] = []
            const r = new GlideRecord(T.result)
            r.addQuery('assessment', sysId)
            if (o0.capabilityIds) r.addQuery('capability', 'IN', o0.capabilityIds.join(','))
            r.query()
            while (r.next()) {
                const sc = num(r, 'score')
                scores.push({ score: sc, weight: num(r, 'weight') })
            }
            let resultFilter = 'assessment=' + sysId
            if (o0.capabilityIds) resultFilter += '^capabilityIN' + o0.capabilityIds.join(',')
            measured = aggregateCount(T.result, resultFilter + '^scoreISNOTEMPTY')
            notMeasured = aggregateCount(T.result, resultFilter + '^scoreISEMPTY')
            pvs = overallScore(scores)
            add('info', 4, pvs === null ? 'Platform Value Score stays empty (Not Measured): no capability could be scored.' : 'Platform Value Score ' + pvs + ' (weighted average of ' + measured + ' scored capabilities; Not Measured are left out).')
            a.setValue('overall_score', pvs === null ? '' : pvs)
            const measuredCapabilities = measured + notMeasured
            setMeasurementSummary(a, measuredCapabilities, notMeasured, inactive, slow)
            return { count: measured, unit: 'capabilities scored', detail: notMeasured + ' Not Measured' }
        })

        // ---- [5] outcomes – delegated to PivotOutcomeEngine for independent KPI logic.
        const outcomeEngine = new PivotOutcomeEngine()
        step(5, 'outcomes', () => outcomeEngine.run(sysId, { add }))

        // ---- [6] gaps (PIV-028–030)
        step(6, 'gaps', () => {
            const g = runGapRules(sysId, number, (level, _s, message) => add(level, 6, message))
            a.setValue('opportunities_created', g.created)
            if (g.errors) add('warn', 6, g.errors + ' gap rule error(s) – see the lines above.')
            return { count: g.created, unit: 'opportunities', detail: g.updated + ' updated, ' + g.resolved + ' gap(s) no longer detected' + (g.kept ? ', ' + g.kept + ' Rejected/Done kept closed' : '') }
        })

        // ---- [7] priority (PIV-031) – every active opportunity with the current weights
        step(7, 'priority', () => {
            const wv = Number(prop('priority_weight_value')) || 1
            const wiRaw = String(prop('priority_weight_impact')), wi = wiRaw === '' || isNaN(Number(wiRaw)) ? 1 : Number(wiRaw)
            const we = Number(prop('priority_weight_effort')) || 1
            const nowAt = Number(prop('priority_now')), nextAt = Number(prop('priority_next'))
            const ph: { [k: string]: number } = { now: 0, next: 0, later: 0 }
            let n = 0, changed = 0
            const op = new GlideRecord(T.opportunity)
            op.addQuery('state', 'IN', OPP_ACTIVE.join(','))
            op.query()
            while (op.next()) {
                n++
                const v = num(op, 'value'), e = num(op, 'effort'), i = num(op, 'business_impact')
                if (v !== null && e !== null && e > 0) {
                    const p = priorityOf(v, i, e, wv, wi, we), reason = priorityReason(v, i, e, p, wv, wi, we)
                    if (num(op, 'priority') !== p || str(op, 'priority_reason') !== reason) {
                        op.setValue('priority', p)
                        op.setValue('priority_reason', reason)
                        op.update()
                        changed++
                    }
                }
                ph[roadmapPhase(num(op, 'priority'), nowAt, nextAt)]++
            }
            return { count: n, unit: 'opportunities ranked', detail: 'Now ' + ph.now + ', Next ' + ph.next + ', Later ' + ph.later + (changed ? ', ' + changed + ' priority updated' : '') }
        })

        // ---- [8] roadmap (PIV-033)
        step(8, 'roadmap', () => {
            const rm = generateRoadmap(sysId)
            if (!rm.ok) throw new Error(rm.message)
            add('info', 8, rm.message)
            return { count: rm.now + rm.next + rm.later, unit: 'items' }
        })

        // ---- [9] notify – the run complete event (emails: PIV-042)
        step(9, 'notify', () => {
            // PIV-056.03 – the AI briefing is written before the email so the email can include it. A failure never
            // fails the run: it is logged as the warning "Briefing not created" and the run stays Complete.
            const br = briefingForRun(sysId)
            if (!br.ok) add('warn', 9, br.message.indexOf('Briefing not created') === 0 ? br.message : 'Briefing not created: ' + br.message)
            else if (/Briefing created/.test(br.message)) add('info', 9, br.message)
            a.get(sysId) // re-read so the briefing saved by the AI step is not overwritten by the next save
            gs.eventQueue(EVENT_COMPLETE, a, sysId, runRecipients(a))
            return { count: 1, unit: 'event', detail: EVENT_COMPLETE }
        })

        // ---- [10] complete
        const warn = log.some((l) => l.level !== 'info'), err = log.some((l) => l.level === 'error')
        add(err ? 'warn' : 'info', 10, 'Complete in ' + secs(now() - startMs) + ' s' + (warn ? ' with warnings – see the log.' : '.'))
        save({ status: err || limitHit ? 'complete_with_warnings' : 'complete', duration: duration(), duration_seconds: durationSeconds() }) // PIV-026.01 AC 3
        return { ok: true, number, sysId, overallScore: pvs, message: number + ' complete. Platform Value Score ' + (pvs === null ? 'Not Measured' : pvs) + '.' }
    } catch (ex) {
        // PIV-034.04 – Failed, with the step name and the error; later steps do not run
        const msg = ex && (ex as any).message ? (ex as any).message : String(ex)
        add('error', 10, 'Step ' + (current || 'start') + ' failed: ' + msg)
        gs.error('PIVOT assessment ' + number + ' failed in step ' + current + ': ' + msg)
        save({ status: 'failed', duration: duration(), duration_seconds: durationSeconds() })
        try { gs.eventQueue(EVENT_FAILED, a, sysId, runRecipients(a)) } catch (e2) { /* the failure is already logged */ }
        return { ok: false, number, sysId, overallScore: null, message: number + ' failed in step ' + current + ': ' + msg }
    }
}

/** PIV-042.01 / PIV-070.06 – who gets the run complete / failed email (comma-separated sys_ids for parm2):
 *  the person who started the run with Run Now (the signed-in user; a weekly run has nobody) and the active members of
 *  the group named in x_enno_pivot.admin_group. Holding the PIVOT admin role alone no longer adds anyone. */
export function runRecipients(a?: any): string {
    const ids: string[] = []
    const add = (u: string) => { if (u && ids.indexOf(u) < 0) ids.push(u) }
    if (a && str(a, 'trigger') === 'run_now') {
        const starter = str(a, 'run_by')
        if (/^[0-9a-f]{32}$/i.test(starter)) {
            const u = new GlideRecord('sys_user')
            u.addEncodedQuery('sys_id=' + starter + '^active=true')
            u.setLimit(1)
            u.query()
            if (u.hasNext()) add(starter)
        }
    }
    const group = String(prop('admin_group') || '').trim()
    if (group) {
        const m = new GlideRecord('sys_user_grmember')
        m.addEncodedQuery('group.name=' + group + '^user.active=true')
        m.query()
        while (m.next()) add(str(m, 'user'))
    }
    return ids.join(',')
}
/** Old name, kept for callers outside this module. */
export function adminRecipients(): string { return runRecipients() }

/** Script action on x_enno_pivot.run_assessment (PIV-036.02): parm1 = assessment sys_id. */
export function onRunEvent(parm1: string) {
    if (!parm1) {
        gs.warn('PIVOT assessment: No assessment id supplied')
        return
    }
    const r = run(parm1)
    gs.info('PIVOT assessment: ' + r.message)
}

/** Weekly job "PIVOT weekly assessment" (PIV-035): skipped while another run is Queued or Running. */
export function weeklyJob() {
    const b = busyRun()
    if (b) {
        gs.info('PIVOT weekly run skipped: assessment already running (' + b.number + ')')
        return
    }
    const r = runAssessment('weekly', gs.getUserID())
    gs.info('PIVOT weekly assessment: ' + r.message)
}

/** On-demand scheduled job "PIVOT – Run assessment" (kept for admins and tests; same orchestrator). */
export function assessmentJob() {
    const r = runAssessment('run_now', gs.getUserID())
    gs.info('PIVOT assessment: ' + r.message)
}
