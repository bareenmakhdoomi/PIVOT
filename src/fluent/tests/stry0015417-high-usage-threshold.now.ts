import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

// STRY0015417 – Agree definition of high usage (x_enno_pivot.gap.high_usage_threshold).
// Verifies property creation (default 70), validation, pure rule boundaries, and end-to-end gap run behavior when changed to 80.

export const stry0015417HighUsageRule = Test({
    $id: Now.ID['atf-stry0015417-high-usage-rule'],
    name: 'PIVOT STRY0015417 – High usage property & Weak outcome boundary rules',
    description: 'Verifies x_enno_pivot.gap.high_usage_threshold exists with value 70, validates 0–100 integer inputs, and checks Weak outcome boundaries at 70 and 80.',
    active: true,
    failOnServerError: true,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015417-high-usage-rule-step'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var R = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/rules.ts');

    // AC1: Property exists in sys_properties with default value 70 and documentation
    var pr = new GlideRecord('sys_properties');
    var found = pr.get('name', 'x_enno_pivot.gap.high_usage_threshold');
    assertEqual({ name: 'AC1 property x_enno_pivot.gap.high_usage_threshold exists', shouldbe: true, value: found });
    assertEqual({ name: 'AC1 property type is integer', shouldbe: 'integer', value: String(pr.getValue('type')) });
    assertEqual({ name: 'AC1 property default value is 70', shouldbe: '70', value: String(pr.getValue('value')) });
    assertEqual({ name: 'AC1 property has description', shouldbe: true, value: String(pr.getValue('description') || '').length > 10 });

    // Property metadata & validation
    assertEqual({ name: 'PROPERTIES registry default is 70', shouldbe: '70', value: R.PROPERTIES['gap.high_usage_threshold'].def });
    assertEqual({ name: 'resolveHighUsageThreshold prefers gap property', shouldbe: 80, value: R.resolveHighUsageThreshold('80', '70') });
    assertEqual({ name: 'resolveHighUsageThreshold falls back when empty', shouldbe: 70, value: R.resolveHighUsageThreshold('', '70') });
    assertEqual({ name: 'resolveHighUsageThreshold handles 0', shouldbe: 0, value: R.resolveHighUsageThreshold('0', '70') });
    assertEqual({ name: 'validateProperty accepts 80', shouldbe: '80', value: R.validateProperty('gap.high_usage_threshold', '80', {}).value });
    assertEqual({ name: 'validateProperty rejects 101', shouldbe: 'Threshold must be a whole number from 0 to 100', value: R.validateProperty('gap.high_usage_threshold', 101, {}).error });
    assertEqual({ name: 'validateProperty rejects -1', shouldbe: 'Threshold must be a whole number from 0 to 100', value: R.validateProperty('gap.high_usage_threshold', -1, {}).error });
    assertEqual({ name: 'validateProperty rejects decimal 75.5', shouldbe: 'Threshold must be a whole number from 0 to 100', value: R.validateProperty('gap.high_usage_threshold', 75.5, {}).error });

    // Pure rule boundary checks at 70 and 80
    var cap = function (score) { return { name: 'ATF Cap', licensed: true, installed: true, score: score, utilization: 80, purchased: 10, allocated: 8 }; };
    var weakOut = [{ kpi: 'MTTR', status: 'below_target', active: true, important: false, lowVolume: false, current: 10, target: 5 }];
    var onTargetOut = [{ kpi: 'MTTR', status: 'on_target', active: true, important: false, lowVolume: false, current: 4, target: 5 }];

    assertEqual({ name: 'threshold 70: score 69 -> no weak_outcome', shouldbe: 0, value: R.evaluateGaps(cap(69), weakOut, { utilization: 60, lowScore: 40, highUsage: 70 }).gaps.length });
    var g70 = R.evaluateGaps(cap(70), weakOut, { utilization: 60, lowScore: 40, highUsage: 70 }).gaps;
    assertEqual({ name: 'threshold 70: score 70 -> weak_outcome', shouldbe: 'weak_outcome', value: g70.length ? g70[0].type : '' });
    assertEqual({ name: 'threshold 70: score 70 -> threshold recorded on gap', shouldbe: 70, value: g70.length ? g70[0].threshold : -1 });
    assertEqual({ name: 'threshold 70: score 75 on_target -> no weak_outcome', shouldbe: 0, value: R.evaluateGaps(cap(75), onTargetOut, { utilization: 60, lowScore: 40, highUsage: 70 }).gaps.length });

    assertEqual({ name: 'threshold 80: score 75 -> no weak_outcome', shouldbe: 0, value: R.evaluateGaps(cap(75), weakOut, { utilization: 60, lowScore: 40, highUsage: 80 }).gaps.length });
    assertEqual({ name: 'threshold 80: score 79 -> no weak_outcome', shouldbe: 0, value: R.evaluateGaps(cap(79), weakOut, { utilization: 60, lowScore: 40, highUsage: 80 }).gaps.length });
    var g80 = R.evaluateGaps(cap(80), weakOut, { utilization: 60, lowScore: 40, highUsage: 80 }).gaps;
    assertEqual({ name: 'threshold 80: score 80 -> weak_outcome', shouldbe: 'weak_outcome', value: g80.length ? g80[0].type : '' });

    stepResult.setOutputMessage('STRY0015417 property, validation, and Weak outcome boundary checks passed.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})

export const stry0015417HighUsageGapRun = Test({
    $id: Now.ID['atf-stry0015417-high-usage-gap-run'],
    name: 'PIVOT STRY0015417 – Gap run respects x_enno_pivot.gap.high_usage_threshold changes (70 -> 80)',
    description: 'Runs PivotGapRules at threshold 70 (75 and 80 trigger weak_outcome, 69 does not), then changes x_enno_pivot.gap.high_usage_threshold to 80 and re-runs: only 80+ counts as high usage while 75 is marked gap_resolved.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015417-high-usage-gap-run-step'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var setProp = function (name, value) {
        var p = new GlideRecord('sys_properties');
        if (p.get('name', name)) {
            p.setValue('value', value);
            p.update();
        }
    };
    setProp('x_enno_pivot.gap.high_usage_threshold', '70');

    var asm = new GlideRecord('x_enno_pivot_assessment');
    asm.initialize();
    asm.setValue('status', 'complete');
    asm.setValue('trigger', 'run_now');
    var asmId = asm.insert();

    var makeCap = function (label, score) {
        var c = new GlideRecord('x_enno_pivot_capability');
        c.initialize();
        c.setValue('name', '[ATF STRY0015417] ' + label);
        c.setValue('source', 'store_app');
        c.setValue('active', true);
        c.setValue('installed', true);
        c.setValue('licensed', true);
        c.setValue('entitled_count', 100);
        c.setValue('allocated_count', 80);
        var capId = c.insert();

        var r = new GlideRecord('x_enno_pivot_result');
        r.initialize();
        r.setValue('assessment', asmId);
        r.setValue('capability', capId);
        r.setValue('score', score);
        r.setValue('utilization', 80);
        r.insert();

        var o = new GlideRecord('x_enno_pivot_business_outcome');
        o.initialize();
        o.setValue('capability', capId);
        o.setValue('objective', 'Reduce resolution time');
        o.setValue('kpi', 'MTTR');
        o.setValue('direction', 'lower_better');
        o.setValue('measurement_type', 'manual');
        o.setValue('target', 5);
        o.setValue('current_value', 10);
        o.setValue('status', 'below_target');
        o.setValue('active', true);
        o.insert();

        return capId;
    };

    var cap69 = makeCap('score 69', 69);
    var cap75 = makeCap('score 75', 75);
    var cap80 = makeCap('score 80', 80);

    var findWeakOpp = function (capId) {
        var op = new GlideRecord('x_enno_pivot_opportunity');
        op.addQuery('capability', capId);
        op.addQuery('type', 'weak_outcome');
        op.query();
        return op.next() ? op : null;
    };

    // Run 1 at threshold 70
    new x_enno_pivot.PivotGapRules().run(asmId);
    assertEqual({ name: 'Run 1 (threshold 70): score 69 has no weak_outcome', shouldbe: false, value: findWeakOpp(cap69) !== null });
    var opp75 = findWeakOpp(cap75);
    var opp80 = findWeakOpp(cap80);
    assertEqual({ name: 'Run 1 (threshold 70): score 75 has weak_outcome', shouldbe: true, value: opp75 !== null });
    assertEqual({ name: 'Run 1 (threshold 70): score 80 has weak_outcome', shouldbe: true, value: opp80 !== null });

    // AC2: Change property to 80 and add a score 79 capability
    setProp('x_enno_pivot.gap.high_usage_threshold', '80');
    var cap79 = makeCap('score 79', 79);

    // Run 2 at threshold 80
    new x_enno_pivot.PivotGapRules().run(asmId);
    assertEqual({ name: 'Run 2 (threshold 80): score 79 has no weak_outcome', shouldbe: false, value: findWeakOpp(cap79) !== null });
    var opp75After = findWeakOpp(cap75);
    var opp80After = findWeakOpp(cap80);
    assertEqual({ name: 'Run 2 (threshold 80): score 75 marked gap_resolved', shouldbe: true, value: opp75After !== null && String(opp75After.getValue('gap_resolved')) === '1' });
    assertEqual({ name: 'Run 2 (threshold 80): score 80 stays unresolved', shouldbe: true, value: opp80After !== null && String(opp80After.getValue('gap_resolved')) !== '1' });

    stepResult.setOutputMessage('STRY0015417 end-to-end gap run threshold switch (70 -> 80) passed.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
