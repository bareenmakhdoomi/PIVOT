import '@servicenow/sdk/global'
import { IntegerColumn, Table, StringColumn, ChoiceColumn, DecimalColumn, ReferenceColumn, DateTimeColumn, DurationColumn, MultiLineTextColumn, DomainIdColumn, GenericColumn } from '@servicenow/sdk/core'

// PIV-003 Assessment – one record per run (weekly or Run Now)
export const x_enno_pivot_assessment = Table({
    name: 'x_enno_pivot_assessment',
    label: 'Assessment',
    display: 'number',
    audit: true, // PIV-003.06: creates, changes and deletes appear in the audit history
    autoNumber: { prefix: 'PVA', number: 1000, numberOfDigits: 7 },
    schema: {
        number: StringColumn({ label: 'Number', maxLength: 40, readOnly: true, default: 'javascript:global.getNextObjNumberPadded();' }),
        run_date: DateTimeColumn({ label: 'Run date', default: 'javascript:new GlideDateTime().getDisplayValue()' }),
        status: ChoiceColumn({ dropdown: 'dropdown_without_none',
            label: 'Status', default: 'queued',
            choices: { queued: { label: 'Queued', sequence: 10 }, running: { label: 'Running', sequence: 20 }, complete: { label: 'Complete', sequence: 30 }, complete_with_warnings: { label: 'Completed with warnings', sequence: 35 }, failed: { label: 'Failed', sequence: 40 } },
        }),
        trigger: ChoiceColumn({ dropdown: 'dropdown_without_none',
            label: 'Trigger', default: 'weekly',
            choices: { weekly: { label: 'Weekly schedule', sequence: 10 }, run_now: { label: 'Run Now', sequence: 20 } },
        }),
        overall_score: DecimalColumn({ label: 'Overall score', hint: 'Weighted average of capability scores. Not Measured capabilities are excluded',
            scale: 0,
        }),
        run_by: ReferenceColumn({ label: 'Run by', referenceTable: 'sys_user', default: 'javascript:gs.getUserID()' }),
        duration: DurationColumn({ label: 'Duration' }),
        duration_seconds: IntegerColumn({ label: 'Duration (seconds)', hint: 'Total elapsed assessment run time in seconds.' }),
        timed_test_status: ChoiceColumn({ dropdown: 'dropdown_with_none',
            label: 'Timed test status',
            choices: { pass: { label: 'Pass', sequence: 10 }, fail: { label: 'Fail', sequence: 20 } },
        }),
        timed_test_threshold_seconds: IntegerColumn({ label: 'Timed test threshold (seconds)' }),
        timed_test_slow_capabilities: MultiLineTextColumn({ label: 'Timed test slow capabilities', maxLength: 8000 }),
        timed_test_slowest3: MultiLineTextColumn({ label: 'Timed test slowest 3', maxLength: 8000 }),
        log: MultiLineTextColumn({ label: 'Log', maxLength: 65000, attributes: { no_audit: true } }), // the run log changes many times per run – not audited
        opportunities_created: IntegerColumn({ label: 'Opportunities created', hint: 'New opportunities created by the gap rules in this run (PIV-028.02)' }),
        work_notes: GenericColumn({ label: 'Work notes', columnType: 'journal_input' }),
        scored_count: IntegerColumn({ label: 'Capabilities measured' }),
        not_measured_count: IntegerColumn({ label: 'Not measured' }),
        inactive_count: IntegerColumn({ label: 'Skipped as inactive' }),
        slow_count: IntegerColumn({ label: 'Slow capabilities' }),
        // PIV-056.03 – AI briefing (JSON: label, headline, changed, now, warnings, text, source) written at the end of the run
        briefing: MultiLineTextColumn({ label: 'Briefing', maxLength: 8000, attributes: { no_audit: true } }),
        sys_domain: DomainIdColumn({ label: 'Domain' }),
    },
})
