import { gs, GlideRecord, GlideAggregate, GlideDateTime } from '@servicenow/glide'
import { SCOPE, outcomeStatus, periodDays } from './rules.ts'
import type { LogEntry } from './discovery.ts'

const T = {
    assessment: SCOPE + '_assessment',
    outcome: SCOPE + '_business_outcome',
    outcomeResult: SCOPE + '_outcome_result',
}
const MAX_LOG_CHARS = 60000

const str = (gr: any, field: string): string => {
    const value = gr.getValue(field)
    return value === null || value === undefined ? '' : String(value)
}
const num = (gr: any, field: string): number | null => {
    const value = str(gr, field)
    return value === '' || isNaN(Number(value)) ? null : Number(value)
}
const now = () => new GlideDateTime().getNumericValue()

function aggregate(table: string, filter: string, daysBack: number, agg: 'count' | 'sum' | 'avg', field: string): { value?: number; reason?: string; missing?: boolean } {
    const probe = new GlideRecord(table)
    if (!probe.isValid()) return { reason: 'KPI table ' + table + ' does not exist on this instance', missing: true }
    if (filter && !probe.isEncodedQueryValid(filter)) return { reason: 'Filter is not valid for ' + table }
    if (!probe.isValidField('sys_created_on')) return { reason: 'Date field sys_created_on not found on ' + table }
    if (agg !== 'count' && (!field || !probe.isValidField(field))) return { reason: 'Field to ' + (agg === 'sum' ? 'sum' : 'average') + ' not found on ' + table }

    const result = new GlideAggregate(table)
    if (filter) result.addEncodedQuery(filter)
    if (daysBack > 0) {
        const from = new GlideDateTime()
        from.addDaysUTC(-daysBack)
        result.addQuery('sys_created_on', '>=', from.getValue())
        result.addQuery('sys_created_on', '<=', new GlideDateTime().getValue())
    }
    const fn = agg === 'count' ? 'COUNT' : agg === 'sum' ? 'SUM' : 'AVG'
    if (agg === 'count') (result as any).addAggregate('COUNT')
    else result.addAggregate(fn, field)
    result.setGroup(false)
    result.query()
    if (!result.next()) return { value: 0 }
    const raw = agg === 'count' ? (result as any).getAggregate('COUNT') : result.getAggregate(fn, field)
    const value = Number(raw || 0)
    return { value: agg === 'avg' ? Math.round(value * 100) / 100 : value }
}

function aggregateCount(table: string, filter: string): number {
    const result = new GlideAggregate(table)
    if (filter) result.addEncodedQuery(filter)
    ;(result as any).addAggregate('COUNT')
    result.setGroup(false)
    result.query()
    return result.next() ? Number((result as any).getAggregate('COUNT') || 0) : 0
}

export type OutcomeRunOptions = {
    add?: (level: LogEntry['level'], step: number, message: string) => void
}
export type OutcomeRunSummary = { count: number; unit: string; detail: string }
export type KpiCalculation = { value?: number; reason?: string; missing?: boolean }

export class PivotOutcomeEngine {
    calculateKpi(outcome: any): KpiCalculation {
        const table = str(outcome, 'kpi_table')
        if (!table) return { reason: 'KPI table is required for calculated KPIs' }
        const aggregateType = str(outcome, 'kpi_aggregate')
        const agg: 'count' | 'sum' | 'avg' = aggregateType === 'sum' || aggregateType === 'avg' ? aggregateType : 'count'
        return aggregate(table, str(outcome, 'kpi_filter'), periodDays(str(outcome, 'period')), agg, str(outcome, 'kpi_field'))
    }

    run(assessmentId: string, options?: OutcomeRunOptions): OutcomeRunSummary {
        const id = String(assessmentId || '')
        const assessment = new GlideRecord(T.assessment)
        if (!id || !assessment.get(id)) {
            gs.warn('PivotOutcomeEngine: assessment not found (' + id + ')')
            return { count: 0, unit: 'outcomes', detail: 'assessment not found' }
        }

        const assessmentNumber = str(assessment, 'number')
        const entries: LogEntry[] = []
        const add = options && options.add
            ? options.add
            : (level: LogEntry['level'], step: number, message: string) => entries.push({ ts: now(), level, step, message })

        const inactive = aggregateCount(T.outcome, 'active=false')
        const outcomes = new GlideRecord(T.outcome)
        outcomes.addEncodedQuery('active=true^ORactiveISEMPTY')
        outcomes.query()
        const baselineCapturedIds: string[] = []

        while (outcomes.next()) {
            let actual: number | null = null
            let reason = ''
            const outcomeNumber = str(outcomes, 'number') || outcomes.getUniqueValue()
            try {
                if (str(outcomes, 'measurement_type') === 'manual') {
                    actual = num(outcomes, 'manual_value')
                    if (actual === null) reason = 'No manual value entered'
                    else {
                        const dated = str(outcomes, 'manual_value_date')
                        const limit = new GlideDateTime()
                        limit.addDaysUTC(-periodDays(str(outcomes, 'period')))
                        if (dated && dated < limit.getValue().split(' ')[0]) {
                            reason = 'Stale: manual value dated ' + dated + ' is older than the KPI period'
                            add('warn', 5, 'Outcome "' + str(outcomes, 'kpi') + '": manual value dated ' + dated + ' is older than its period (stale).')
                        }
                    }
                } else {
                    const calculation = this.calculateKpi(outcomes)
                    if (calculation.reason) {
                        reason = calculation.missing ? 'KPI table not found: ' + str(outcomes, 'kpi_table') : calculation.reason
                        add('warn', 5, 'Outcome ' + outcomeNumber + ' ("' + str(outcomes, 'kpi') + '") in assessment ' + assessmentNumber + ': ' + reason + '.')
                    } else actual = calculation.value === undefined ? null : calculation.value
                }

                if (actual !== null && num(outcomes, 'baseline') === null) {
                    outcomes.setValue('baseline', actual)
                    outcomes.setValue('baseline_date', new GlideDateTime().getValue().split(' ')[0])
                    baselineCapturedIds.push(outcomes.getUniqueValue())
                }
                const status = outcomeStatus({ baseline: num(outcomes, 'baseline'), target: num(outcomes, 'target'), direction: str(outcomes, 'direction') }, actual)
                if (status.reason === 'Target equals baseline') add('warn', 5, 'Outcome "' + str(outcomes, 'kpi') + '": target equals baseline – improvement cannot be calculated.')

                const outcomeResult = new GlideRecord(T.outcomeResult)
                outcomeResult.addQuery('assessment', id)
                outcomeResult.addQuery('outcome', outcomes.getUniqueValue())
                outcomeResult.setLimit(1)
                outcomeResult.query()
                const exists = outcomeResult.next()
                if (!exists) outcomeResult.initialize()
                outcomeResult.setValue('assessment', id)
                outcomeResult.setValue('outcome', outcomes.getUniqueValue())
                outcomeResult.setValue('value_source', str(outcomes, 'measurement_type') === 'manual' ? 'manual' : 'calculated')
                outcomeResult.setValue('manual_value_by', str(outcomes, 'manual_value_by'))
                outcomeResult.setValue('manual_value_date', str(outcomes, 'manual_value_date'))
                outcomeResult.setValue('capability', str(outcomes, 'capability'))
                outcomeResult.setValue('baseline', num(outcomes, 'baseline') === null ? '' : num(outcomes, 'baseline'))
                outcomeResult.setValue('actual', actual === null ? '' : actual)
                outcomeResult.setValue('target', num(outcomes, 'target') === null ? '' : num(outcomes, 'target'))
                outcomeResult.setValue('improvement_pct', status.improvement === null ? '' : status.improvement)
                outcomeResult.setValue('outcome_status', status.status)
                outcomeResult.setValue('reason', reason || status.reason)
                if (exists) outcomeResult.update()
                else outcomeResult.insert()

                if (actual !== null) {
                    outcomes.setValue('current_value', actual)
                    outcomes.setValue('current_value_date', new GlideDateTime().getValue().split(' ')[0])
                }
                outcomes.setValue('status', status.status)
                // STRY0015383 / PIV-024.08: outcomes created before Value source existed get it on the next run, so list filters find them
                outcomes.setValue('value_source', str(outcomes, 'measurement_type') === 'manual' ? 'manual' : 'calculated')
                outcomes.update()
            } catch (ex) {
                add('error', 5, 'Outcome ' + outcomeNumber + ' ("' + str(outcomes, 'kpi') + '") in assessment ' + assessmentNumber + ' could not be measured: ' + ex)
            }
        }

        const notMeasured = aggregateCount(T.outcomeResult, 'assessment=' + id + '^outcome_status=not_measured')
        const measured = aggregateCount(T.outcomeResult, 'assessment=' + id + '^outcome_statusISNOTEMPTY^outcome_status!=not_measured')
        const baselines = baselineCapturedIds.length
            ? aggregateCount(T.outcome, 'sys_idIN' + baselineCapturedIds.join(',') + '^baselineISNOTEMPTY')
            : 0
        const summary = {
            count: measured + notMeasured,
            unit: 'outcomes',
            detail: measured + ' measured, ' + notMeasured + ' Not Measured' + (baselines ? ', ' + baselines + ' baseline(s) captured' : '') + (inactive ? ', ' + inactive + ' inactive skipped' : ''),
        }

        if (!options || !options.add) {
            entries.push({ ts: now(), level: 'info', step: 5, message: 'outcomes: ' + summary.count + ' ' + summary.unit + ' (' + summary.detail + ').' })
            this.appendLog(assessment, entries)
        }
        return summary
    }

    private appendLog(assessment: any, entries: LogEntry[]): void {
        let current: LogEntry[] = []
        try {
            const parsed = JSON.parse(str(assessment, 'log') || '[]')
            if (Array.isArray(parsed)) current = parsed
        } catch (_ex) {
            current = []
        }
        current.push.apply(current, entries)
        let text = JSON.stringify(current)
        while (text.length > MAX_LOG_CHARS && current.length > 20) {
            current.splice(10, 1)
            text = JSON.stringify(current)
        }
        assessment.setValue('log', text)
        assessment.update()
    }
}
