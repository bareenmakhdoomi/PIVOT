import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

Test({
    $id: Now.ID['atf-stry0015339-one-result-per-capability'],
    name: 'PIVOT - One Result per Capability per assessment',
    description: 'STRY0015339: verifies 40 active Capabilities produce 40 traceable Results and repeating measurement updates rather than duplicates.',
    active: true,
    failOnServerError: true,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015339-one-result-per-capability-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var CAP = 'x_enno_pivot_capability';
    var ASSESSMENT = 'x_enno_pivot_assessment';
    var RESULT = 'x_enno_pivot_result';
    var SOURCE = 'x_enno_pivot_security_test_log';
    var tag = 'ATF_STRY0015339_' + new GlideDateTime().getNumericValue();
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
    var makeSource = function(suffix) {
        var row = new GlideRecord(SOURCE);
        row.initialize();
        row.setValue('check_name', tag + '_' + suffix);
        row.setValue('result', 'pass');
        row.setValue('role', 'x_enno_pivot.admin');
        row.setValue('table_name', CAP);
        row.setValue('expected_result', 'STRY0015339 measurement fixture');
        row.setValue('tested_at', new GlideDateTime().getValue());
        var id = row.insert();
        if (id) sourceIds.push(String(id));
        return id ? String(id) : '';
    };
    var inspectResults = function(expectedActual) {
        var expectedCapabilities = {};
        for (var i = 0; i < capabilityIds.length; i++) expectedCapabilities[capabilityIds[i]] = true;
        var rows = new GlideRecord(RESULT);
        rows.addQuery('assessment', assessmentId);
        rows.query();
        var count = 0, duplicates = 0, incomplete = 0, wrongActual = 0;
        var seen = {};
        while (rows.next()) {
            count++;
            var capability = String(rows.getValue('capability') || '');
            if (seen[capability]) duplicates++;
            seen[capability] = true;
            if (!expectedCapabilities[capability] ||
                rows.getValue('assessment') !== assessmentId ||
                !capability || rows.getValue('actual_value') === '' ||
                rows.getValue('measure_table') !== SOURCE ||
                rows.getValue('filter_used') !== filter ||
                Number(rows.getValue('days_back')) !== 30) incomplete++;
            if (Number(rows.getValue('actual_value')) !== expectedActual) wrongActual++;
        }
        return { count: count, duplicates: duplicates, incomplete: incomplete, wrongActual: wrongActual };
    };
    try {
        var firstSource = makeSource('first');
        assertEqual({ name: 'initial measurement source fixture created', shouldbe: true, value: !!firstSource });
        if (!firstSource) return false;

        var assessment = new GlideRecord(ASSESSMENT);
        assessment.initialize();
        assessment.setValue('status', 'running');
        assessment.setValue('trigger', 'run_now');
        assessmentId = String(assessment.insert() || '');
        assertEqual({ name: 'assessment fixture created', shouldbe: true, value: !!assessmentId });
        if (!assessmentId) return false;

        for (var i = 0; i < 40; i++) {
            var cap = new GlideRecord(CAP);
            cap.initialize();
            cap.setValue('name', tag + '_cap_' + i);
            cap.setValue('source', 'manual');
            cap.setValue('active', true);
            cap.setValue('installed', true);
            cap.setValue('measure_table', SOURCE);
            cap.setValue('measure_filter', filter);
            cap.setValue('date_field', 'sys_created_on');
            cap.setValue('days_back', 30);
            cap.setValue('target_value', 10);
            cap.setValue('weight', 1);
            var capId = cap.insert();
            if (capId) capabilityIds.push(String(capId));
        }
        assertEqual({ name: '40 active Capability fixtures created', shouldbe: 40, value: capabilityIds.length });
        if (capabilityIds.length !== 40) return false;

        var engine = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/metric-engine.ts');
        var firstRun = engine.run(assessmentId, { capabilityIds: capabilityIds });
        var first = inspectResults(1);
        assertEqual({ name: 'first measurement processes all 40 Capabilities', shouldbe: 40, value: firstRun.count });
        assertEqual({ name: 'first measurement writes exactly 40 Results', shouldbe: 40, value: first.count });
        assertEqual({ name: 'first measurement writes no duplicate Capability results', shouldbe: 0, value: first.duplicates });
        assertEqual({ name: 'first Results contain trace fields and actual value', shouldbe: 0, value: first.incomplete + first.wrongActual });

        var secondSource = makeSource('second');
        assertEqual({ name: 'second measurement source fixture created', shouldbe: true, value: !!secondSource });
        if (!secondSource) return false;
        var secondRun = engine.run(assessmentId, { capabilityIds: capabilityIds });
        var second = inspectResults(2);
        assertEqual({ name: 'repeat measurement processes all 40 Capabilities', shouldbe: 40, value: secondRun.count });
        assertEqual({ name: 'repeat measurement still has exactly 40 Results', shouldbe: 40, value: second.count });
        assertEqual({ name: 'repeat measurement updates each existing Result', shouldbe: 0, value: second.duplicates + second.incomplete + second.wrongActual });

        stepResult.setOutputMessage('First run: 40 Results. Repeat run: still 40 Results, updated actual value to 2, no duplicates.');
        return firstRun.count === 40 && first.count === 40 && first.duplicates === 0 &&
            first.incomplete === 0 && first.wrongActual === 0 && secondRun.count === 40 &&
            second.count === 40 && second.duplicates === 0 && second.incomplete === 0 && second.wrongActual === 0;
    } finally {
        if (assessmentId) {
            var results = new GlideRecord(RESULT);
            results.addQuery('assessment', assessmentId);
            results.query();
            while (results.next()) results.deleteRecord();
        }
        removeByIds(CAP, capabilityIds);
        removeByIds(SOURCE, sourceIds);
        if (assessmentId) removeByIds(ASSESSMENT, [assessmentId]);
    }
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
