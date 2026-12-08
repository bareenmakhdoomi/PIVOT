import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

Test({
    $id: Now.ID['atf-stry0015337-glideaggregate-count'],
    name: 'PIVOT - Capability usage counts use GlideAggregate',
    description: 'STRY0015337: verifies filtered incident counts, unfiltered sc_req_item counts, and zero is stored as an actual value.',
    active: true,
    failOnServerError: true,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015337-glideaggregate-count-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var CAP = 'x_enno_pivot_capability';
    var ASSESSMENT = 'x_enno_pivot_assessment';
    var RESULT = 'x_enno_pivot_result';
    var tag = 'ATF_STRY0015337_' + new GlideDateTime().getNumericValue();
    var capabilityIds = [];
    var assessmentId = '';
    var removeByIds = function(table, ids) {
        if (!ids.length) return;
        var row = new GlideRecord(table);
        row.addQuery('sys_id', 'IN', ids.join(','));
        row.query();
        while (row.next()) row.deleteRecord();
    };
    var makeCapability = function(name, table, filter) {
        var cap = new GlideRecord(CAP);
        cap.initialize();
        cap.setValue('name', tag + '_' + name);
        cap.setValue('source', 'manual');
        cap.setValue('active', true);
        cap.setValue('installed', true);
        cap.setValue('measure_table', table);
        cap.setValue('measure_filter', filter);
        cap.setValue('date_field', 'sys_created_on');
        cap.setValue('days_back', 30);
        cap.setValue('target_value', 10);
        cap.setValue('weight', 1);
        var id = cap.insert();
        if (id) capabilityIds.push(String(id));
        return id ? String(id) : '';
    };
    var countInWindow = function(table, filter) {
        var ga = new GlideAggregate(table);
        if (filter) ga.addEncodedQuery(filter);
        var from = new GlideDateTime();
        from.addDaysUTC(-30);
        ga.addQuery('sys_created_on', '>=', from.getValue());
        ga.addQuery('sys_created_on', '<=', new GlideDateTime().getValue());
        ga.addAggregate('COUNT');
        ga.query();
        return ga.next() ? Number(ga.getAggregate('COUNT') || 0) : 0;
    };
    var resultFor = function(capabilityId) {
        var result = new GlideRecord(RESULT);
        result.addQuery('assessment', assessmentId);
        result.addQuery('capability', capabilityId);
        result.setLimit(1);
        result.query();
        return result.next() ? {
            actual: result.getValue('actual_value'),
            filter: String(result.getValue('filter_used') || ''), // an empty filter is stored as null
            status: result.getValue('measurement_status')
        } : null;
    };
    var actualValue = function(result) {
        return result && result.actual !== null && result.actual !== '' ? Number(result.actual) : null;
    };
    try {
        var incidentFilter = 'active=true';
        var zeroFilter = 'sys_id=00000000000000000000000000000000';
        var incidentCapId = makeCapability('active_incidents', 'incident', incidentFilter);
        var requestItemCapId = makeCapability('all_request_items', 'sc_req_item', '');
        var zeroCapId = makeCapability('no_matching_incidents', 'incident', zeroFilter);
        assertEqual({ name: 'three Capability fixtures created', shouldbe: true, value: !!incidentCapId && !!requestItemCapId && !!zeroCapId });
        if (!incidentCapId || !requestItemCapId || !zeroCapId) return false;

        var assessment = new GlideRecord(ASSESSMENT);
        assessment.initialize();
        assessment.setValue('status', 'running');
        assessment.setValue('trigger', 'run_now');
        assessmentId = String(assessment.insert() || '');
        assertEqual({ name: 'assessment fixture created', shouldbe: true, value: !!assessmentId });
        if (!assessmentId) return false;

        var engine = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/metric-engine.ts');
        var measured = engine.run(assessmentId, { capabilityIds: capabilityIds });
        var incidentResult = resultFor(incidentCapId);
        var requestItemResult = resultFor(requestItemCapId);
        var zeroResult = resultFor(zeroCapId);
        var expectedIncidents = countInWindow('incident', incidentFilter);
        var expectedRequestItems = countInWindow('sc_req_item', '');

        assertEqual({ name: 'measurement produces one result for each fixture', shouldbe: 3, value: measured.count });
        assertEqual({ name: 'incident result uses the active=true encoded filter', shouldbe: incidentFilter, value: incidentResult && incidentResult.filter });
        assertEqual({ name: 'active incident actual equals the GlideAggregate count', shouldbe: expectedIncidents, value: actualValue(incidentResult) });
        assertEqual({ name: 'active incident actual is measured', shouldbe: 'measured', value: incidentResult && incidentResult.status });
        assertEqual({ name: 'unfiltered sc_req_item result has no extra condition', shouldbe: '', value: requestItemResult && requestItemResult.filter });
        assertEqual({ name: 'sc_req_item actual equals all records in the look-back window', shouldbe: expectedRequestItems, value: actualValue(requestItemResult) });
        assertEqual({ name: 'sc_req_item actual is measured', shouldbe: 'measured', value: requestItemResult && requestItemResult.status });
        assertEqual({ name: 'no matching records store actual value zero', shouldbe: 0, value: actualValue(zeroResult) });
        assertEqual({ name: 'zero-count result is measured', shouldbe: 'measured', value: zeroResult && zeroResult.status });
        stepResult.setOutputMessage('Active incidents=' + (incidentResult ? incidentResult.actual : 'missing') +
            '; unfiltered request items=' + (requestItemResult ? requestItemResult.actual : 'missing') +
            '; zero-match actual=' + (zeroResult ? zeroResult.actual : 'missing') + '.');
        return measured.count === 3 && !!incidentResult && incidentResult.filter === incidentFilter &&
            actualValue(incidentResult) === expectedIncidents && incidentResult.status === 'measured' &&
            !!requestItemResult && requestItemResult.filter === '' &&
            actualValue(requestItemResult) === expectedRequestItems && requestItemResult.status === 'measured' &&
            !!zeroResult && actualValue(zeroResult) === 0 && zeroResult.status === 'measured';
    } finally {
        if (assessmentId) {
            var results = new GlideRecord(RESULT);
            results.addQuery('assessment', assessmentId);
            results.query();
            while (results.next()) results.deleteRecord();
        }
        removeByIds(CAP, capabilityIds);
        if (assessmentId) removeByIds(ASSESSMENT, [assessmentId]);
    }
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
