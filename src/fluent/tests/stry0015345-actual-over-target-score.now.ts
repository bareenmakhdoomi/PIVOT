import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

Test({
    $id: Now.ID['atf-stry0015345-actual-over-target-score'],
    name: 'PIVOT - Score equals actual divided by target',
    description: 'STRY0015345: verifies 250/500 scores 50, 125/400 rounds to 31, and actual 0 for an installed capability scores 0.',
    active: true,
    failOnServerError: true,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015345-actual-over-target-score-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var CAP = 'x_enno_pivot_capability';
    var ASM = 'x_enno_pivot_assessment';
    var RESULT = 'x_enno_pivot_result';
    var LOG = 'x_enno_pivot_security_test_log';
    var tag = 'ATF_STRY0015345_' + gs.generateGUID();
    var tag250 = tag + '_250';
    var tag125 = tag + '_125';
    var tagZero = tag + '_zero';
    var capabilityIds = [];
    var logIds = [];
    var assessmentIds = [];
    var removeByIds = function(table, ids) {
        if (!ids || !ids.length) return;
        var row = new GlideRecord(table);
        row.addQuery('sys_id', 'IN', ids.join(','));
        row.query();
        while (row.next()) row.deleteRecord();
    };
    var makeUsageRows = function(prefix, count) {
        var made = 0;
        for (var i = 0; i < count; i++) {
            var log = new GlideRecord(LOG);
            log.initialize();
            log.setValue('check_name', prefix + '_' + i);
            log.setValue('result', 'pass');
            log.setValue('role', 'x_enno_pivot.viewer');
            log.setValue('table_name', CAP);
            log.setValue('expected_result', 'STRY0015345 scoring fixture');
            var id = String(log.insert() || '');
            if (id) logIds.push(id);
            if (id) made++;
        }
        return made;
    };
    var makeCapability = function(name, target, filter) {
        var cap = new GlideRecord(CAP);
        cap.initialize();
        cap.setValue('name', tag + '_' + name);
        cap.setValue('source', 'manual');
        cap.setValue('active', true);
        cap.setValue('licensed', false);
        cap.setValue('installed', true);
        cap.setValue('weight', 1);
        cap.setValue('measure_table', LOG);
        cap.setValue('measure_filter', filter);
        cap.setValue('date_field', 'sys_created_on');
        cap.setValue('days_back', 30);
        cap.setValue('target_value', target);
        var id = String(cap.insert() || '');
        if (id) capabilityIds.push(id);
        return id;
    };
    var makeAssessment = function() {
        var assessment = new GlideRecord(ASM);
        assessment.initialize();
        assessment.setValue('status', 'queued');
        assessment.setValue('trigger', 'run_now');
        var id = String(assessment.insert() || '');
        if (id) assessmentIds.push(id);
        return id;
    };
    var findResult = function(assessmentId, capabilityId) {
        var result = new GlideRecord(RESULT);
        result.addQuery('assessment', assessmentId);
        result.addQuery('capability', capabilityId);
        result.setLimit(1);
        result.query();
        return result.next() ? result : null;
    };
    var numeric = function(result, field) {
        var value = result.getValue(field);
        return value === null || value === '' ? null : Number(value);
    };
    try {
        var made250 = makeUsageRows(tag250, 250);
        var made125 = makeUsageRows(tag125, 125);
        assertEqual({ name: '250 usage fixtures created', shouldbe: 250, value: made250 });
        assertEqual({ name: '125 usage fixtures created', shouldbe: 125, value: made125 });

        var c250 = makeCapability('250-of-500', 500, 'check_nameSTARTSWITH' + tag250);
        var c125 = makeCapability('125-of-400', 400, 'check_nameSTARTSWITH' + tag125);
        var cZero = makeCapability('0-of-500', 500, 'check_nameSTARTSWITH' + tagZero);
        assertEqual({ name: 'three scoring fixtures created', shouldbe: true, value: !!c250 && !!c125 && !!cZero });
        if (!c250 || !c125 || !cZero) return false;

        var assessmentId = makeAssessment();
        assertEqual({ name: 'Assessment fixture created', shouldbe: true, value: !!assessmentId });
        if (!assessmentId) return false;

        var assessmentModule = new x_enno_pivot.PivotAssessment();
        var run = assessmentModule.run(assessmentId, { capabilityIds: [c250, c125, cZero] });
        assertEqual({ name: 'fixture-scoped Assessment run completes', shouldbe: true, value: run.ok });
        if (!run.ok) return false;

        var r250 = findResult(assessmentId, c250);
        var r125 = findResult(assessmentId, c125);
        var rZero = findResult(assessmentId, cZero);
        assertEqual({ name: '250/500 Result exists', shouldbe: true, value: !!r250 });
        assertEqual({ name: '125/400 Result exists', shouldbe: true, value: !!r125 });
        assertEqual({ name: '0/500 Result exists', shouldbe: true, value: !!rZero });

        assertEqual({ name: '250/500 actual is 250', shouldbe: 250, value: r250 ? numeric(r250, 'actual_value') : -1 });
        assertEqual({ name: '250/500 target is 500', shouldbe: 500, value: r250 ? numeric(r250, 'target_value') : -1 });
        assertEqual({ name: '250/500 score is 50', shouldbe: 50, value: r250 ? numeric(r250, 'score') : -1 });
        assertEqual({ name: '250/500 status is measured', shouldbe: 'measured', value: r250 ? r250.getValue('measurement_status') : 'missing' });

        assertEqual({ name: '125/400 actual is 125', shouldbe: 125, value: r125 ? numeric(r125, 'actual_value') : -1 });
        assertEqual({ name: '125/400 target is 400', shouldbe: 400, value: r125 ? numeric(r125, 'target_value') : -1 });
        assertEqual({ name: '125/400 score rounds to 31', shouldbe: 31, value: r125 ? numeric(r125, 'score') : -1 });
        assertEqual({ name: '125/400 status is measured', shouldbe: 'measured', value: r125 ? r125.getValue('measurement_status') : 'missing' });

        assertEqual({ name: '0/500 actual is 0', shouldbe: 0, value: rZero ? numeric(rZero, 'actual_value') : -1 });
        assertEqual({ name: '0/500 target is 500', shouldbe: 500, value: rZero ? numeric(rZero, 'target_value') : -1 });
        assertEqual({ name: '0/500 score is 0', shouldbe: 0, value: rZero ? numeric(rZero, 'score') : -1 });
        assertEqual({ name: '0/500 status is measured', shouldbe: 'measured', value: rZero ? rZero.getValue('measurement_status') : 'missing' });

        stepResult.setOutputMessage('STRY0015345: actual/target scoring persisted correctly for 250/500, 125/400, and 0/500.');
        return true;
    } finally {
        if (assessmentIds.length) {
            var result = new GlideRecord(RESULT);
            result.addQuery('assessment', 'IN', assessmentIds.join(','));
            result.query();
            while (result.next()) result.deleteRecord();
        }
        removeByIds(CAP, capabilityIds);
        removeByIds(ASM, assessmentIds);
        removeByIds(LOG, logIds);
    }
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
