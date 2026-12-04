import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

Test({
    $id: Now.ID['atf-stry0015342-active-capabilities-only'],
    name: 'PIVOT - Assessment measures only active Capabilities',
    description: 'Verifies inactive Capabilities receive no Result, deactivating a Capability does not alter prior Results, and Assessment summary counts reflect each run.',
    active: true,
    failOnServerError: true,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015342-active-capabilities-only-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var CAP = 'x_enno_pivot_capability';
    var ASM = 'x_enno_pivot_assessment';
    var RESULT = 'x_enno_pivot_result';
    var LOG = 'x_enno_pivot_security_test_log';
    var tag = 'ATF_STRY0015342_' + gs.generateGUID();
    var capabilityIds = [];
    var assessmentIds = [];
    var logId = '';
    var removeByIds = function(table, ids) {
        if (!ids.length) return;
        var row = new GlideRecord(table);
        row.addQuery('sys_id', 'IN', ids.join(','));
        row.query();
        while (row.next()) row.deleteRecord();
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
    var makeCapability = function(name, active, withMeasure) {
        var capability = new GlideRecord(CAP);
        capability.initialize();
        capability.setValue('name', tag + '_' + name);
        capability.setValue('source', 'manual');
        capability.setValue('active', active);
        capability.setValue('installed', true);
        capability.setValue('weight', 3);
        if (withMeasure) {
            capability.setValue('measure_table', LOG);
            capability.setValue('measure_filter', 'check_name=' + tag);
            capability.setValue('date_field', 'sys_created_on');
            capability.setValue('days_back', 30);
            capability.setValue('target_value', 1);
        }
        var id = String(capability.insert() || '');
        if (id) capabilityIds.push(id);
        return id;
    };
    try {
        var summaryField = new GlideRecord('sys_dictionary');
        summaryField.addQuery('name', ASM);
        summaryField.addQuery('element', 'scored_count');
        summaryField.setLimit(1);
        summaryField.query();
        assertEqual({ name: 'Assessment measured-count field exists', shouldbe: true, value: summaryField.next() });
        if (summaryField.isValidRecord()) {
            assertEqual({ name: 'Assessment count label says Capabilities measured', shouldbe: 'Capabilities measured', value: summaryField.getValue('column_label') });
        }

        var inactiveField = new GlideRecord('sys_dictionary');
        inactiveField.addQuery('name', ASM);
        inactiveField.addQuery('element', 'inactive_count');
        inactiveField.setLimit(1);
        inactiveField.query();
        assertEqual({ name: 'Assessment skipped-inactive count field exists', shouldbe: true, value: inactiveField.next() });

        var log = new GlideRecord(LOG);
        log.initialize();
        log.setValue('check_name', tag);
        log.setValue('result', 'pass');
        log.setValue('role', 'x_enno_pivot.viewer');
        log.setValue('table_name', CAP);
        log.setValue('expected_result', 'STRY0015342 usage fixture');
        logId = String(log.insert() || '');
        assertEqual({ name: 'measurement fixture row created', shouldbe: true, value: !!logId });
        if (!logId) return false;

        var toDeactivateId = makeCapability('deactivate-between-runs', true, true);
        var notMeasuredId = makeCapability('active-not-measured', true, false);
        var initiallyInactiveId = makeCapability('initially-inactive', false, false);
        assertEqual({ name: 'measured, Not Measured, and inactive test Capabilities created', shouldbe: true, value: !!toDeactivateId && !!notMeasuredId && !!initiallyInactiveId });
        if (!toDeactivateId || !notMeasuredId || !initiallyInactiveId) return false;

        var assessmentModule = new x_enno_pivot.PivotAssessment();
        var firstAssessmentId = makeAssessment();
        assertEqual({ name: 'first Assessment created', shouldbe: true, value: !!firstAssessmentId });
        if (!firstAssessmentId) return false;

        var selectedCapabilityIds = [toDeactivateId, notMeasuredId, initiallyInactiveId];
        var firstRun = assessmentModule.run(firstAssessmentId, { capabilityIds: selectedCapabilityIds });
        assertEqual({ name: 'first full Assessment run completes', shouldbe: true, value: firstRun.ok });
        var firstResult = findResult(firstAssessmentId, toDeactivateId);
        var notMeasuredResult = findResult(firstAssessmentId, notMeasuredId);
        var inactiveFirstResult = findResult(firstAssessmentId, initiallyInactiveId);
        assertEqual({ name: 'first run creates a Result for the active Capability', shouldbe: true, value: !!firstResult });
        assertEqual({ name: 'active Not Measured Capability still gets a Result', shouldbe: true, value: !!notMeasuredResult });
        var notMeasuredScore = notMeasuredResult ? notMeasuredResult.getValue('score') : 'missing';
        assertEqual({ name: 'active Not Measured Result has no score', shouldbe: true, value: !!notMeasuredResult && (notMeasuredScore === null || notMeasuredScore === '') });
        assertEqual({ name: 'first run creates no Result for the inactive Capability', shouldbe: false, value: !!inactiveFirstResult });
        if (!firstResult) return false;

        var original = {
            score: firstResult.getValue('score'),
            actual: firstResult.getValue('actual_value'),
            status: firstResult.getValue('measurement_status'),
            weight: firstResult.getValue('weight')
        };
        assertEqual({ name: 'measured fixture has expected actual value', shouldbe: '1', value: firstResult.getValue('actual_value') });
        assertEqual({ name: 'measured fixture has expected score', shouldbe: '100', value: firstResult.getValue('score') });
        var measuredCount = 2;
        var notMeasuredCount = 1;
        var firstAssessment = new GlideRecord(ASM);
        firstAssessment.get(firstAssessmentId);
        var firstStatus = firstAssessment.getValue('status');
        assertEqual({ name: 'first Assessment completed', shouldbe: true, value: firstStatus === 'complete' || firstStatus === 'complete_with_warnings' });
        assertEqual({ name: 'first Assessment stores measured capability count', shouldbe: measuredCount, value: Number(firstAssessment.getValue('scored_count')) });
        assertEqual({ name: 'first Assessment stores Not Measured count', shouldbe: notMeasuredCount, value: Number(firstAssessment.getValue('not_measured_count')) });
        assertEqual({ name: 'first Assessment stores skipped inactive count', shouldbe: 1, value: Number(firstAssessment.getValue('inactive_count')) });

        var capability = new GlideRecord(CAP);
        capability.get(toDeactivateId);
        capability.setValue('active', false);
        capability.update();

        var secondAssessmentId = makeAssessment();
        assertEqual({ name: 'second Assessment created', shouldbe: true, value: !!secondAssessmentId });
        if (!secondAssessmentId) return false;
        var secondRun = assessmentModule.run(secondAssessmentId, { capabilityIds: selectedCapabilityIds });
        assertEqual({ name: 'second full Assessment run completes', shouldbe: true, value: secondRun.ok });
        var secondResult = findResult(secondAssessmentId, toDeactivateId);
        var secondNotMeasuredResult = findResult(secondAssessmentId, notMeasuredId);
        var secondInitiallyInactiveResult = findResult(secondAssessmentId, initiallyInactiveId);
        assertEqual({ name: 'next run does not create a Result for newly inactive Capability', shouldbe: false, value: !!secondResult });
        assertEqual({ name: 'still-active Not Measured Capability gets a second-run Result', shouldbe: true, value: !!secondNotMeasuredResult });
        assertEqual({ name: 'initially inactive Capability still gets no Result', shouldbe: false, value: !!secondInitiallyInactiveResult });

        var historical = findResult(firstAssessmentId, toDeactivateId);
        assertEqual({ name: 'earlier Result remains present after deactivation', shouldbe: true, value: !!historical });
        if (historical) {
            assertEqual({ name: 'earlier Result score remains unchanged', shouldbe: original.score, value: historical.getValue('score') });
            assertEqual({ name: 'earlier Result actual remains unchanged', shouldbe: original.actual, value: historical.getValue('actual_value') });
            assertEqual({ name: 'earlier Result status remains unchanged', shouldbe: original.status, value: historical.getValue('measurement_status') });
            assertEqual({ name: 'earlier Result weight remains unchanged', shouldbe: original.weight, value: historical.getValue('weight') });
        }

        var secondAssessment = new GlideRecord(ASM);
        secondAssessment.get(secondAssessmentId);
        var secondStatus = secondAssessment.getValue('status');
        assertEqual({ name: 'second Assessment completed', shouldbe: true, value: secondStatus === 'complete' || secondStatus === 'complete_with_warnings' });
        assertEqual({ name: 'second Assessment counts active Not Measured capability as measured', shouldbe: 1, value: Number(secondAssessment.getValue('scored_count')) });
        assertEqual({ name: 'second Assessment stores one Not Measured result', shouldbe: 1, value: Number(secondAssessment.getValue('not_measured_count')) });
        assertEqual({ name: 'second Assessment stores skipped inactive count', shouldbe: 2, value: Number(secondAssessment.getValue('inactive_count')) });

        stepResult.setOutputMessage('Active-only measurement, inactive summary counts, and prior Result snapshot preservation passed.');
        return firstRun.ok && secondRun.ok &&
            !!historical && !secondResult && !secondInitiallyInactiveResult && !!secondNotMeasuredResult;
    } finally {
        var results = new GlideRecord(RESULT);
        if (assessmentIds.length) {
            results.addQuery('assessment', 'IN', assessmentIds.join(','));
            results.query();
            while (results.next()) results.deleteRecord();
        }
        removeByIds(CAP, capabilityIds);
        removeByIds(ASM, assessmentIds);
        if (logId) removeByIds(LOG, [logId]);
    }
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
