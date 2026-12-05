import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

Test({
    $id: Now.ID['atf-stry0015361-utilization-calculation'],
    name: 'PIVOT - Unit test utilization calculation',
    description: 'STRY0015361: verifies persisted utilization is 45% for 45/100, empty without purchased count, and 120% with the over-allocated flag for 120/100.',
    active: true,
    failOnServerError: true,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015361-utilization-calculation-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var CAP = 'x_enno_pivot_capability';
    var ASM = 'x_enno_pivot_assessment';
    var RESULT = 'x_enno_pivot_result';
    var LOG = 'x_enno_pivot_security_test_log';
    var tag = 'ATF_STRY0015361_' + gs.generateGUID();
    var capabilityIds = [];
    var assessmentId = '';
    var logId = '';
    var removeByIds = function(table, ids) {
        if (!ids || !ids.length) return;
        var row = new GlideRecord(table);
        row.addQuery('sys_id', 'IN', ids.join(','));
        row.query();
        while (row.next()) row.deleteRecord();
    };
    var makeCapability = function(name, purchased, allocated) {
        var cap = new GlideRecord(CAP);
        cap.initialize();
        cap.setValue('name', tag + '_' + name);
        cap.setValue('source', 'manual');
        cap.setValue('licensed', true);
        cap.setValue('installed', true);
        cap.setValue('active', true);
        cap.setValue('weight', 1);
        cap.setValue('measure_table', LOG);
        cap.setValue('measure_filter', 'check_name=' + tag);
        cap.setValue('date_field', 'sys_created_on');
        cap.setValue('days_back', 30);
        if (purchased !== null) cap.setValue('entitled_count', purchased);
        if (allocated !== null) cap.setValue('allocated_count', allocated);
        var id = String(cap.insert() || '');
        if (id) capabilityIds.push(id);
        return id;
    };
    var findResult = function(capabilityId) {
        var result = new GlideRecord(RESULT);
        result.addQuery('assessment', assessmentId);
        result.addQuery('capability', capabilityId);
        result.setLimit(1);
        result.query();
        return result.next() ? result : null;
    };
    var numericValue = function(record, field) {
        var value = record.getValue(field);
        return value === null || value === '' ? null : Number(value);
    };
    var isTrue = function(value) {
        return value === '1' || value === 'true';
    };
    try {
        var fixture = new GlideRecord(LOG);
        fixture.initialize();
        fixture.setValue('check_name', tag);
        fixture.setValue('result', 'pass');
        fixture.setValue('role', 'x_enno_pivot.viewer');
        fixture.setValue('table_name', CAP);
        fixture.setValue('expected_result', 'STRY0015361 utilization fixture');
        logId = String(fixture.insert() || '');
        assertEqual({ name: 'measurement fixture created', shouldbe: true, value: !!logId });
        if (!logId) return false;

        var normalId = makeCapability('purchased-100-allocated-45', 100, 45);
        var missingPurchasedId = makeCapability('no-purchased-count', null, 45);
        var overAllocatedId = makeCapability('purchased-100-allocated-120', 100, 120);
        assertEqual({ name: 'three Capability fixtures created', shouldbe: true, value: !!normalId && !!missingPurchasedId && !!overAllocatedId });
        if (!normalId || !missingPurchasedId || !overAllocatedId) return false;

        var assessment = new GlideRecord(ASM);
        assessment.initialize();
        assessment.setValue('status', 'queued');
        assessment.setValue('trigger', 'run_now');
        assessmentId = String(assessment.insert() || '');
        assertEqual({ name: 'Assessment fixture created', shouldbe: true, value: !!assessmentId });
        if (!assessmentId) return false;

        var engine = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/metric-engine.ts');
        var summary = engine.run(assessmentId, { capabilityIds: [normalId, missingPurchasedId, overAllocatedId] });
        assertEqual({ name: 'metric engine creates all three Results', shouldbe: 3, value: summary.count });

        var normal = findResult(normalId);
        var noPurchased = findResult(missingPurchasedId);
        var overAllocated = findResult(overAllocatedId);
        assertEqual({ name: '45% Result exists', shouldbe: true, value: !!normal });
        assertEqual({ name: 'empty utilization Result exists', shouldbe: true, value: !!noPurchased });
        assertEqual({ name: '120% Result exists', shouldbe: true, value: !!overAllocated });

        assertEqual({ name: 'purchased 100 and allocated 45 stores utilization 45%', shouldbe: 45, value: normal ? numericValue(normal, 'utilization') : null });
        assertEqual({
            name: 'no purchased count stores empty utilization, not 0',
            shouldbe: true,
            value: !!noPurchased && (noPurchased.getValue('utilization') === '' || noPurchased.getValue('utilization') === null)
        });
        assertEqual({ name: 'purchased 100 and allocated 120 stores utilization 120%', shouldbe: 120, value: overAllocated ? numericValue(overAllocated, 'utilization') : null });
        assertEqual({ name: '120% Result is marked over-allocated', shouldbe: true, value: !!overAllocated && isTrue(overAllocated.getValue('over_allocated')) });
        assertEqual({ name: '45% Result is not over-allocated', shouldbe: false, value: !!normal && isTrue(normal.getValue('over_allocated')) });

        stepResult.setOutputMessage('STRY0015361: persisted utilization is 45%, empty without purchased count, and 120% with over-allocated=true.');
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
        removeByIds(CAP, capabilityIds);
        if (assessmentId) removeByIds(ASM, [assessmentId]);
        if (logId) removeByIds(LOG, [logId]);
    }
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
