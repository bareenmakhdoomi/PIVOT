import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

Test({
    $id: Now.ID['atf-stry0015341-measurement-errors'],
    name: 'PIVOT - Capability measurement errors are isolated',
    description: 'STRY0015341: missing tables, invalid filters, and a simulated capability measurement error are logged without preventing later measurements or completion.',
    active: true,
    failOnServerError: true,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015341-measurement-errors-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    gs.setProperty('x_enno_pivot.ai_enabled', 'false'); // no AI briefing in test runs: a Now Assist error would fail the test (failOnServerError); ATF rolls the property back
    var A = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/assessment.ts');
    var CAP = 'x_enno_pivot_capability';
    var ASSESSMENT = 'x_enno_pivot_assessment';
    var RESULT = 'x_enno_pivot_result';
    var OUTCOME_RESULT = 'x_enno_pivot_outcome_result';
    var OPPORTUNITY = 'x_enno_pivot_opportunity';
    var ROADMAP = 'x_enno_pivot_roadmap_item';
    var SOURCE = 'x_enno_pivot_security_test_log';
    var tag = 'ATF_STRY0015341_' + new GlideDateTime().getNumericValue();
    var filter = 'check_nameSTARTSWITH' + tag;
    var capabilityIds = [];
    var sourceIds = [];
    var assessmentId = '';
    var removeByIds = function(table, ids) {
        if (!ids.length) return;
        var row = new GlideRecord(table);
        row.addQuery('sys_id', 'IN', ids.join(','));
        row.query();
        while (row.next()) row.deleteRecord();
    };
    var removeForAssessment = function(table) {
        if (!assessmentId) return;
        var row = new GlideRecord(table);
        row.addQuery('assessment', assessmentId);
        row.query();
        while (row.next()) row.deleteRecord();
    };
    var makeSource = function() {
        var row = new GlideRecord(SOURCE);
        row.initialize();
        row.setValue('check_name', tag + '_usage');
        row.setValue('result', 'pass');
        row.setValue('role', 'x_enno_pivot.admin');
        row.setValue('table_name', CAP);
        row.setValue('expected_result', 'STRY0015341 measurement fixture');
        row.setValue('tested_at', new GlideDateTime().getValue());
        var id = row.insert();
        if (id) sourceIds.push(String(id));
        return id ? String(id) : '';
    };
    var makeCapability = function(name, table, measureFilter) {
        var cap = new GlideRecord(CAP);
        cap.initialize();
        cap.setValue('name', tag + '_' + name);
        cap.setValue('source', 'manual');
        cap.setValue('active', true);
        cap.setValue('installed', true);
        cap.setValue('measure_table', table);
        cap.setValue('measure_filter', measureFilter || '');
        cap.setValue('date_field', 'sys_created_on');
        cap.setValue('days_back', 30);
        cap.setValue('target_value', 1);
        cap.setValue('weight', 1);
        var id = cap.insert();
        if (id) capabilityIds.push(String(id));
        return id ? String(id) : '';
    };
    var resultFor = function(capabilityId) {
        var row = new GlideRecord(RESULT);
        row.addQuery('assessment', assessmentId);
        row.addQuery('capability', capabilityId);
        row.setLimit(1);
        row.query();
        return row.next() ? row : null;
    };
    try {
        var sourceId = makeSource();
        assertEqual({ name: 'usage source fixture created', shouldbe: true, value: !!sourceId });
        if (!sourceId) return false;

        var missingId = makeCapability('a_missing_table', 'u_old_table', '');
        var badFilterId = makeCapability('b_invalid_filter', SOURCE, 'u_stry0015341_unknown_field=1');
        var scriptErrorId = makeCapability('c_script_error', SOURCE, filter);
        var goodId = makeCapability('z_valid_measurement', SOURCE, filter);
        assertEqual({ name: 'four active Capability fixtures created', shouldbe: true, value: capabilityIds.length === 4 });
        if (capabilityIds.length !== 4) return false;

        var run = A.runAssessment('run_now', gs.getUserID(), { testFailMeasureCapabilityId: scriptErrorId });
        assessmentId = run.sysId;
        assertEqual({ name: 'assessment run succeeds with measurement warnings', shouldbe: true, value: run.ok });
        if (!assessmentId) return false;

        var assessment = new GlideRecord(ASSESSMENT);
        var assessmentFound = assessment.get(assessmentId);
        assertEqual({ name: 'assessment record exists', shouldbe: true, value: assessmentFound });
        if (!assessmentFound) return false;
        var status = assessment.getValue('status');
        assertEqual({ name: 'assessment completes with warnings, not Running', shouldbe: 'complete_with_warnings', value: status });

        var missing = resultFor(missingId);
        var invalidFilter = resultFor(badFilterId);
        var scriptError = resultFor(scriptErrorId);
        var good = resultFor(goodId);
        assertEqual({ name: 'missing table produces a Result', shouldbe: true, value: !!missing });
        assertEqual({ name: 'missing table Result is Not Measured', shouldbe: 'not_measured', value: missing && missing.getValue('measurement_status') });
        assertEqual({ name: 'missing table Result reason is exact', shouldbe: 'Measure table not found', value: missing && missing.getValue('reason') });
        assertEqual({ name: 'missing table name remains traceable on Result', shouldbe: 'u_old_table', value: missing && missing.getValue('measure_table') });
        assertEqual({ name: 'unknown-field filter produces a Not Measured Result', shouldbe: 'not_measured', value: invalidFilter && invalidFilter.getValue('measurement_status') });
        assertEqual({ name: 'script error is represented as Not Measured', shouldbe: 'not_measured', value: scriptError && scriptError.getValue('measurement_status') });
        assertEqual({ name: 'capability after the error is still measured', shouldbe: 'measured', value: good && good.getValue('measurement_status') });
        assertEqual({ name: 'later capability has actual usage value', shouldbe: 1, value: good ? Number(good.getValue('actual_value')) : null });

        var log = JSON.parse(assessment.getValue('log') || '[]');
        var missingLogged = false, filterLogged = false, scriptErrorLogged = false;
        for (var i = 0; i < log.length; i++) {
            if (log[i].level === 'warn' && log[i].message.indexOf('Not measured: ' + tag + '_a_missing_table') === 0 &&
                log[i].message.indexOf('u_old_table') >= 0) missingLogged = true;
            if (log[i].level === 'warn' && log[i].message.indexOf('Not measured: ' + tag + '_b_invalid_filter') === 0) filterLogged = true;
            if (log[i].level === 'error' && log[i].message.indexOf('Measurement failed for ' + tag + '_c_script_error:') === 0) scriptErrorLogged = true;
        }
        assertEqual({ name: 'invalid-filter warning names the Capability', shouldbe: true, value: filterLogged });
        assertEqual({ name: 'measurement exception is logged', shouldbe: true, value: scriptErrorLogged });
        stepResult.setOutputMessage('Status=' + status + '; missing table, invalid filter, and simulated script error were isolated; later Capability measured.');
        return run.ok && status === 'complete_with_warnings' && !!missing &&
            missing.getValue('measurement_status') === 'not_measured' && missing.getValue('reason') === 'Measure table not found' &&
            !!invalidFilter && invalidFilter.getValue('measurement_status') === 'not_measured' &&
            !!scriptError && scriptError.getValue('measurement_status') === 'not_measured' &&
            !!good && good.getValue('measurement_status') === 'measured' && Number(good.getValue('actual_value')) === 1 &&
            missingLogged && filterLogged && scriptErrorLogged;
    } finally {
        removeForAssessment(RESULT);
        removeForAssessment(OUTCOME_RESULT);
        removeForAssessment(OPPORTUNITY);
        removeForAssessment(ROADMAP);
        removeByIds(CAP, capabilityIds);
        removeByIds(SOURCE, sourceIds);
        if (assessmentId) removeByIds(ASSESSMENT, [assessmentId]);
    }
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
