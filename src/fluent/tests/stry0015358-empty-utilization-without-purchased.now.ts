import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

Test({
    $id: Now.ID['atf-stry0015358-empty-utilization-without-purchased'],
    name: 'PIVOT - Leave utilization empty without purchased count',
    description: 'Verifies utilization is empty when purchased count is missing or zero, no divide-by-zero error is logged, and empty utilization is excluded from a below-50 Result query.',
    active: true,
    failOnServerError: true,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015358-empty-utilization-without-purchased-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var CAP = 'x_enno_pivot_capability';
    var ASM = 'x_enno_pivot_assessment';
    var RESULT = 'x_enno_pivot_result';
    var LOG = 'x_enno_pivot_security_test_log';
    var tag = 'ATF_STRY0015358_' + gs.generateGUID();
    var capabilityIds = [];
    var assessmentId = '';
    var logId = '';
    var removeByIds = function(table, ids) {
        if (!ids.length) return;
        var row = new GlideRecord(table);
        row.addQuery('sys_id', 'IN', ids.join(','));
        row.query();
        while (row.next()) row.deleteRecord();
    };
    var makeCapability = function(name, purchased, allocated) {
        var capability = new GlideRecord(CAP);
        capability.initialize();
        capability.setValue('name', tag + '_' + name);
        capability.setValue('source', 'manual');
        capability.setValue('active', true);
        capability.setValue('installed', true);
        capability.setValue('weight', 1);
        capability.setValue('measure_table', LOG);
        capability.setValue('measure_filter', 'check_name=' + tag);
        capability.setValue('date_field', 'sys_created_on');
        capability.setValue('days_back', 30);
        capability.setValue('target_value', 1);
        if (purchased !== null) capability.setValue('entitled_count', purchased);
        if (allocated !== null) capability.setValue('allocated_count', allocated);
        var id = String(capability.insert() || '');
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
    try {
        var log = new GlideRecord(LOG);
        log.initialize();
        log.setValue('check_name', tag);
        log.setValue('result', 'pass');
        log.setValue('role', 'x_enno_pivot.viewer');
        log.setValue('table_name', CAP);
        log.setValue('expected_result', 'STRY0015358 usage fixture');
        logId = String(log.insert() || '');
        assertEqual({ name: 'measurement fixture row created', shouldbe: true, value: !!logId });
        if (!logId) return false;

        var missingPurchasedId = makeCapability('missing-purchased', null, 5);
        var zeroPurchasedId = makeCapability('zero-purchased', 0, 5);
        var positivePurchasedId = makeCapability('positive-purchased-control', 100, 45);
        assertEqual({ name: 'test Capabilities created', shouldbe: true, value: !!missingPurchasedId && !!zeroPurchasedId && !!positivePurchasedId });
        if (!missingPurchasedId || !zeroPurchasedId || !positivePurchasedId) return false;

        var assessment = new GlideRecord(ASM);
        assessment.initialize();
        assessment.setValue('status', 'queued');
        assessment.setValue('trigger', 'run_now');
        assessmentId = String(assessment.insert() || '');
        assertEqual({ name: 'Assessment fixture created', shouldbe: true, value: !!assessmentId });
        if (!assessmentId) return false;

        var engine = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/metric-engine.ts');
        var summary = engine.run(assessmentId, { capabilityIds: [missingPurchasedId, zeroPurchasedId, positivePurchasedId] });
        assertEqual({ name: 'metric engine creates Results for all active fixtures', shouldbe: 3, value: summary.count });

        var missingPurchasedResult = findResult(missingPurchasedId);
        var zeroPurchasedResult = findResult(zeroPurchasedId);
        var positivePurchasedResult = findResult(positivePurchasedId);
        assertEqual({ name: 'Result for missing purchased count exists', shouldbe: true, value: !!missingPurchasedResult });
        assertEqual({ name: 'Result for zero purchased count exists', shouldbe: true, value: !!zeroPurchasedResult });
        assertEqual({ name: 'positive purchased control Result exists', shouldbe: true, value: !!positivePurchasedResult });
        var missingUtilization = missingPurchasedResult ? missingPurchasedResult.getValue('utilization') : 'missing';
        var zeroUtilization = zeroPurchasedResult ? zeroPurchasedResult.getValue('utilization') : 'missing';
        assertEqual({ name: 'missing purchased utilization remains empty', shouldbe: true, value: !!missingPurchasedResult && (missingUtilization === '' || missingUtilization === null) });
        assertEqual({ name: 'zero purchased utilization remains empty', shouldbe: true, value: !!zeroPurchasedResult && (zeroUtilization === '' || zeroUtilization === null) });
        assertEqual({ name: 'positive purchased utilization is calculated', shouldbe: 45, value: positivePurchasedResult ? Number(positivePurchasedResult.getValue('utilization')) : -1 });

        var assessmentLog = new GlideRecord(ASM);
        assessmentLog.get(assessmentId);
        var logged = assessmentLog.getValue('log') || '';
        assertEqual({ name: 'no divide-by-zero error logged', shouldbe: false, value: /divide[ -]by[ -]zero|division by zero/i.test(logged) });

        var belowFifty = new GlideRecord(RESULT);
        belowFifty.addQuery('assessment', assessmentId);
        belowFifty.addQuery('utilization', '<', 50);
        belowFifty.query();
        var belowFiftyIds = [];
        while (belowFifty.next()) belowFiftyIds.push(String(belowFifty.getValue('capability')));
        assertEqual({ name: 'missing utilization excluded from below-50 filter', shouldbe: false, value: belowFiftyIds.indexOf(missingPurchasedId) > -1 });
        assertEqual({ name: 'zero-purchased utilization excluded from below-50 filter', shouldbe: false, value: belowFiftyIds.indexOf(zeroPurchasedId) > -1 });
        assertEqual({ name: 'valid 45% utilization included in below-50 filter', shouldbe: true, value: belowFiftyIds.indexOf(positivePurchasedId) > -1 });

        stepResult.setOutputMessage('Missing and zero purchased counts store empty utilization, avoid division errors, and are excluded from below-50 Results.');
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
