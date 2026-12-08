import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

export const stry0015366RunTimeLimit = Test({
    $id: Now.ID['atf-stry0015366-run-time-limit'],
    name: 'PIVOT - Assessment stops measuring at the run time limit',
    description: 'STRY0015366: checks that remaining Capabilities are Not Measured with the exact timeout reason, the Assessment completes with warnings, and an empty limit logs that no time limit is set.',
    active: true,
    failOnServerError: true,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015366-run-time-limit-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    gs.setProperty('x_enno_pivot.ai_enabled', 'false'); // no AI briefing in test runs: a Now Assist error would fail the test (failOnServerError); ATF rolls the property back
    var A = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/assessment.ts');
    var CAP = 'x_enno_pivot_capability';
    var ASSESSMENT = 'x_enno_pivot_assessment';
    var RESULT = 'x_enno_pivot_result';
    var tag = 'ATF_STRY0015366_' + new GlideDateTime().getNumericValue();
    var capabilityIds = [];
    var assessmentIds = [];
    var removeByIds = function(table, ids) {
        if (!ids.length) return;
        var row = new GlideRecord(table);
        row.addQuery('sys_id', 'IN', ids.join(','));
        row.query();
        while (row.next()) row.deleteRecord();
    };
    var removeForAssessment = function(assessmentId) {
        var row = new GlideRecord(RESULT);
        row.addQuery('assessment', assessmentId);
        row.query();
        while (row.next()) row.deleteRecord();
    };
    var makeCapability = function(name, licensed, installed) {
        var cap = new GlideRecord(CAP);
        cap.initialize();
        cap.setValue('name', tag + '_' + name);
        cap.setValue('source', 'manual');
        cap.setValue('active', true);
        cap.setValue('licensed', licensed);
        cap.setValue('installed', installed);
        cap.setValue('measure_table', '');
        var id = cap.insert();
        if (id) capabilityIds.push(String(id));
        return id ? String(id) : '';
    };
    var resultFor = function(assessmentId, capabilityId) {
        var row = new GlideRecord(RESULT);
        row.addQuery('assessment', assessmentId);
        row.addQuery('capability', capabilityId);
        row.setLimit(1);
        row.query();
        return row.next() ? row : null;
    };
    try {
        var firstId = makeCapability('ATF STRY0015366 first capability', false, true);
        var remainingId = makeCapability('ATF STRY0015366 licensed not installed', true, false);
        assertEqual({ name: 'timeout capability fixtures created', shouldbe: true, value: !!firstId && !!remainingId });
        if (!firstId || !remainingId) return false;

        var oldMeasureStart = new GlideDateTime().getNumericValue() - 31 * 60 * 1000;
        var timedOut = A.runAssessment('run_now', gs.getUserID(), {
            capabilityIds: [firstId, remainingId],
            limitMinutes: 30,
            measureStartMs: oldMeasureStart
        });
        if (timedOut.sysId) assessmentIds.push(String(timedOut.sysId));
        assertEqual({ name: 'timed-out assessment run returns successfully', shouldbe: true, value: timedOut.ok });

        var timedAssessment = new GlideRecord(ASSESSMENT);
        var timedFound = !!timedOut.sysId && timedAssessment.get(timedOut.sysId);
        assertEqual({ name: 'timed-out assessment reaches Completed with warnings', shouldbe: 'complete_with_warnings', value: timedFound ? timedAssessment.getValue('status') : '' });
        var timedResults = [resultFor(timedOut.sysId, firstId), resultFor(timedOut.sysId, remainingId)];
        for (var i = 0; i < timedResults.length; i++) {
            assertEqual({ name: 'capability left after timeout is Not Measured', shouldbe: 'not_measured', value: timedResults[i] && timedResults[i].getValue('measurement_status') });
            assertEqual({ name: 'timeout reason is recorded exactly', shouldbe: 'Run time limit reached', value: timedResults[i] && timedResults[i].getValue('reason') });
        }
        var timedLog = timedFound ? timedAssessment.getValue('log') || '' : '';
        assertEqual({ name: 'timeout is logged', shouldbe: true, value: timedLog.indexOf('Run time limit of 30 min reached') >= 0 });

        var noLimitId = makeCapability('ATF STRY0015366 empty limit', false, true);
        assertEqual({ name: 'empty-limit capability fixture created', shouldbe: true, value: !!noLimitId });
        if (!noLimitId) return false;
        var noLimit = A.runAssessment('run_now', gs.getUserID(), { capabilityIds: [noLimitId], limitMinutes: '' });
        if (noLimit.sysId) assessmentIds.push(String(noLimit.sysId));
        assertEqual({ name: 'empty limit does not cause a timeout', shouldbe: true, value: noLimit.ok });
        var noLimitAssessment = new GlideRecord(ASSESSMENT);
        var noLimitFound = !!noLimit.sysId && noLimitAssessment.get(noLimit.sysId);
        var noLimitLog = noLimitFound ? noLimitAssessment.getValue('log') || '' : '';
        assertEqual({ name: 'empty limit logs no time limit notice', shouldbe: true, value: noLimitLog.indexOf('No time limit set.') >= 0 });
        assertEqual({ name: 'empty limit does not log timeout', shouldbe: false, value: noLimitLog.indexOf('Run time limit reached') >= 0 });

        stepResult.setOutputMessage('Timeout status, Not Measured reasons, and the empty-limit notice verified.');
        return timedOut.ok && timedFound && timedAssessment.getValue('status') === 'complete_with_warnings' &&
            timedResults[0] && timedResults[1] &&
            timedResults[0].getValue('measurement_status') === 'not_measured' &&
            timedResults[0].getValue('reason') === 'Run time limit reached' &&
            timedResults[1].getValue('measurement_status') === 'not_measured' &&
            timedResults[1].getValue('reason') === 'Run time limit reached' &&
            timedLog.indexOf('Run time limit of 30 min reached') >= 0 &&
            noLimit.ok && noLimitFound && noLimitLog.indexOf('No time limit set.') >= 0 &&
            noLimitLog.indexOf('Run time limit reached') < 0;
    } finally {
        for (var j = 0; j < assessmentIds.length; j++) {
            removeForAssessment(assessmentIds[j]);
            removeByIds(ASSESSMENT, [assessmentIds[j]]);
        }
        removeByIds(CAP, capabilityIds);
    }
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
