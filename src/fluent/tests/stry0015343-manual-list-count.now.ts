import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

Test({
    $id: Now.ID['atf-stry0015343-manual-list-count'],
    name: 'PIVOT - PIVOT usage counts match manual list counts',
    description: 'STRY0015343: compares PIVOT GlideAggregate counts with manual list counts for Incident, Service Catalog Request Item and Knowledge, recording defects on mismatches.',
    active: true,
    failOnServerError: true,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015343-manual-list-count-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var CAP = 'x_enno_pivot_capability';
    var ASSESSMENT = 'x_enno_pivot_assessment';
    var RESULT = 'x_enno_pivot_result';
    var TEST_LOG = 'x_enno_pivot_security_test_log';
    var DEFECT = 'x_enno_pivot_security_defect';
    var tag = 'ATF_STRY0015343_' + gs.generateGUID();
    var capabilityIds = [];
    var assessmentId = '';
    var sourceIds = [];
    var testLogIds = [];
    var removeByIds = function(table, ids) {
        if (!ids.length) return;
        var row = new GlideRecord(table);
        row.addQuery('sys_id', 'IN', ids.join(','));
        row.query();
        while (row.next()) row.deleteRecord();
    };
    var removeByAssessment = function(table) {
        if (!assessmentId) return;
        var row = new GlideRecord(table);
        row.addQuery('assessment', assessmentId);
        row.query();
        while (row.next()) row.deleteRecord();
    };
    var countList = function(table, filter) {
        var row = new GlideRecord(table);
        if (filter) row.addEncodedQuery(filter);
        var from = new GlideDateTime();
        from.addDaysUTC(-30);
        row.addQuery('sys_created_on', '>=', from.getValue());
        row.addQuery('sys_created_on', '<=', new GlideDateTime().getValue());
        row.query();
        var count = 0;
        while (row.next()) count++;
        return count;
    };
    var addSourceRows = function(table, shortDescriptionField, count) {
        var ids = [];
        for (var i = 0; i < count; i++) {
            var row = new GlideRecord(table);
            row.initialize();
            if (row.isValidField(shortDescriptionField)) row.setValue(shortDescriptionField, tag + '_row_' + i);
            var id = row.insert();
            if (id) ids.push(String(id));
        }
        sourceIds.push.apply(sourceIds, ids);
        return ids.length;
    };
    var makeCapability = function(name, table, filter) {
        var cap = new GlideRecord(CAP);
        cap.initialize();
        cap.setValue('name', name + ' - ' + tag);
        cap.setValue('source', 'manual');
        cap.setValue('active', true);
        cap.setValue('installed', true);
        cap.setValue('measure_table', table);
        cap.setValue('measure_filter', filter);
        cap.setValue('date_field', 'sys_created_on');
        cap.setValue('days_back', 30);
        cap.setValue('target_value', 1);
        cap.setValue('weight', 1);
        var id = String(cap.insert() || '');
        if (id) capabilityIds.push(id);
        return id;
    };
    var getResult = function(capabilityId) {
        var result = new GlideRecord(RESULT);
        result.addQuery('assessment', assessmentId);
        result.addQuery('capability', capabilityId);
        result.setLimit(1);
        result.query();
        return result.next() ? result : null;
    };
    var recordComparison = function(name, table, filter, pivotCount, manualCount) {
        var passed = pivotCount === manualCount;
        var log = new GlideRecord(TEST_LOG);
        log.initialize();
        log.setValue('check_name', tag + '_' + name);
        log.setValue('result', passed ? 'pass' : 'fail');
        log.setValue('role', 'x_enno_pivot.viewer');
        log.setValue('table_name', table);
        log.setValue('expected_result', 'PIVOT count equals manual list count using filter ' + filter);
        log.setValue('actual_result', 'PIVOT count=' + pivotCount + '; manual list count=' + manualCount + '; filter=' + filter);
        var id = String(log.insert() || '');
        if (id) testLogIds.push(id);
        return { passed: passed, logId: id };
    };
    try {
        var tables = [
            { name: 'Incident', table: 'incident', field: 'short_description', rows: 3 },
            { name: 'Service Catalog', table: 'sc_req_item', field: 'short_description', rows: 2 },
            { name: 'Knowledge', table: 'kb_knowledge', field: 'short_description', rows: 1 }
        ];
        for (var t = 0; t < tables.length; t++) {
            var probe = new GlideRecord(tables[t].table);
            if (!probe.isValid()) {
                assertEqual({ name: tables[t].table + ' table exists', shouldbe: true, value: false });
                return false;
            }
        }

        var assessment = new GlideRecord(ASSESSMENT);
        assessment.initialize();
        assessment.setValue('status', 'queued');
        assessment.setValue('trigger', 'run_now');
        assessmentId = String(assessment.insert() || '');
        assertEqual({ name: 'assessment fixture created', shouldbe: true, value: !!assessmentId });
        if (!assessmentId) return false;

        var comparisons = [];
        for (var i = 0; i < tables.length; i++) {
            var fixture = tables[i];
            var created = addSourceRows(fixture.table, fixture.field, fixture.rows);
            assertEqual({ name: fixture.name + ' fixture rows created', shouldbe: fixture.rows, value: created });
            if (created !== fixture.rows) return false;
            var filter = fixture.field + 'STARTSWITH' + tag;
            var capabilityId = makeCapability(fixture.name, fixture.table, filter);
            assertEqual({ name: fixture.name + ' Capability created', shouldbe: true, value: !!capabilityId });
            if (!capabilityId) return false;

            var engine = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/metric-engine.ts');
            var run = engine.run(assessmentId, { capabilityIds: [capabilityId] });
            var result = getResult(capabilityId);
            var pivotCount = result ? Number(result.getValue('actual_value')) : null;
            var manualCount = countList(fixture.table, filter);
            var comparison = recordComparison(fixture.name, fixture.table, filter, pivotCount, manualCount);
            comparisons.push(comparison);
            assertEqual({ name: fixture.name + ' PIVOT count matches manual list count', shouldbe: manualCount, value: pivotCount });
            assertEqual({ name: fixture.name + ' comparison recorded as pass', shouldbe: true, value: comparison.passed });
        }

        for (var c = 0; c < comparisons.length; c++) {
            if (!comparisons[c].passed) {
                var defect = new GlideRecord(DEFECT);
                defect.addQuery('test_log', comparisons[c].logId);
                defect.setLimit(1);
                defect.query();
                assertEqual({ name: 'mismatched comparison created a Security Defect', shouldbe: true, value: defect.next() });
            }
        }
        var allPassed = comparisons.length === 3 &&
            comparisons[0].passed && comparisons[1].passed && comparisons[2].passed;
        stepResult.setOutputMessage(allPassed
            ? 'All 3 PIVOT counts match their manual list counts.'
            : 'One or more PIVOT counts differ from their manual list counts; defects were recorded.');
        return allPassed;
    } finally {
        removeByAssessment(RESULT);
        removeByIds(CAP, capabilityIds);
        if (testLogIds.length) {
            var defects = new GlideRecord(DEFECT);
            defects.addQuery('test_log', 'IN', testLogIds.join(','));
            defects.query();
            while (defects.next()) defects.deleteRecord();
        }
        removeByIds(TEST_LOG, testLogIds);
        removeByIds(ASSESSMENT, assessmentId ? [assessmentId] : []);
        if (sourceIds.length && typeof tables !== 'undefined') {
            for (var k = 0; k < tables.length; k++) removeByIds(tables[k].table, sourceIds);
        }
    }
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
