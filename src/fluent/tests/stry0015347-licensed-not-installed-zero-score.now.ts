import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

Test({
    $id: Now.ID['atf-stry0015347-licensed-not-installed-zero-score'],
    name: 'PIVOT - Licensed but not installed scores zero without measuring',
    description: 'STRY0015347: verifies a licensed, non-installed Capability gets score 0 and the correct reason, without attempting its usage measurement.',
    active: true,
    failOnServerError: true,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015347-licensed-not-installed-zero-score-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var CAP = 'x_enno_pivot_capability';
    var ASM = 'x_enno_pivot_assessment';
    var RESULT = 'x_enno_pivot_result';
    var tag = 'ATF_STRY0015347_' + gs.generateGUID();
    var capName = tag + '_shelfware';
    var capabilityId = '';
    var assessmentId = '';
    var removeByIds = function(table, ids) {
        if (!ids || !ids.length) return;
        var row = new GlideRecord(table);
        row.addQuery('sys_id', 'IN', ids.join(','));
        row.query();
        while (row.next()) row.deleteRecord();
    };
    try {
        var capability = new GlideRecord(CAP);
        capability.initialize();
        capability.setValue('name', capName);
        capability.setValue('source', 'manual');
        capability.setValue('active', true);
        capability.setValue('licensed', true);
        capability.setValue('installed', false);
        capability.setValue('target_value', 500);
        capability.setValue('weight', 1);
        capability.setValue('measure_table', 'u_stry0015347_missing');
        capability.setValue('measure_filter', 'active=true');
        capability.setValue('date_field', 'sys_created_on');
        capability.setValue('days_back', 30);
        capabilityId = String(capability.insert() || '');
        assertEqual({ name: 'licensed-not-installed Capability created', shouldbe: true, value: !!capabilityId });
        if (!capabilityId) return false;

        var assessment = new GlideRecord(ASM);
        assessment.initialize();
        assessment.setValue('status', 'queued');
        assessment.setValue('trigger', 'run_now');
        assessmentId = String(assessment.insert() || '');
        assertEqual({ name: 'Assessment fixture created', shouldbe: true, value: !!assessmentId });
        if (!assessmentId) return false;

        var assessmentModule = new x_enno_pivot.PivotAssessment();
        var run = assessmentModule.run(assessmentId, { capabilityIds: [capabilityId] });
        assertEqual({ name: 'fixture-scoped Assessment run completes', shouldbe: true, value: run.ok });
        if (!run.ok) return false;

        var result = new GlideRecord(RESULT);
        result.addQuery('assessment', assessmentId);
        result.addQuery('capability', capabilityId);
        result.setLimit(1);
        result.query();
        var hasResult = result.next();
        assertEqual({ name: 'Result is created', shouldbe: true, value: hasResult });
        if (!hasResult) return false;

        var score = result.getValue('score');
        assertEqual({ name: 'licensed but not installed score is zero', shouldbe: 0, value: score === '' || score === null ? null : Number(score) });
        assertEqual({ name: 'Result explains licensed but not installed state', shouldbe: 'Licensed but not installed', value: result.getValue('reason') });
        assertEqual({ name: 'Result status is not_installed', shouldbe: 'not_installed', value: result.getValue('measurement_status') });
        assertEqual({ name: 'Result has no measured actual value', shouldbe: true, value: result.getValue('actual_value') === '' || result.getValue('actual_value') === null });

        var assessmentLog = new GlideRecord(ASM);
        assessmentLog.get(assessmentId);
        var logText = assessmentLog.getValue('log') || '';
        assertEqual({
            name: 'measurement query was skipped despite missing measure table',
            shouldbe: false,
            value: logText.indexOf('Not measured: ' + capName) > -1 ||
                logText.indexOf('Measurement failed for ' + capName) > -1
        });

        stepResult.setOutputMessage('STRY0015347: licensed-but-not-installed Result scored zero with the correct reason; usage measurement was skipped.');
        return true;
    } finally {
        if (assessmentId) removeByIds(RESULT, (function() {
            var ids = [];
            var result = new GlideRecord(RESULT);
            result.addQuery('assessment', assessmentId);
            result.query();
            while (result.next()) ids.push(String(result.getUniqueValue()));
            return ids;
        })());
        removeByIds(CAP, capabilityId ? [capabilityId] : []);
        removeByIds(ASM, assessmentId ? [assessmentId] : []);
    }
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})