import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

// STRY0015418 – Weak outcome rule.
// Verifies AC1 (score 85 + Below Target outcome -> Weak outcome opportunity naming KPI, current, and target)
// and AC2 (score 85 + On Target outcome -> no Weak outcome opportunity).

export const stry0015418WeakOutcomeRule = Test({
    $id: Now.ID['atf-stry0015418-weak-outcome'],
    name: 'PIVOT STRY0015418 – Weak outcome rule (score 85 Below Target vs On Target)',
    description: 'Verifies that a capability scoring 85 with a Below Target outcome creates a Weak outcome opportunity naming the KPI, current value, and target value, while On Target creates none.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015418-weak-outcome-step'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var R = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/rules.ts');

    // Pure rule checks (AC1 & AC2)
    var L = { utilization: 60, lowScore: 40, highUsage: 70 };
    var cap85 = { name: 'Incident Management', licensed: true, installed: true, score: 85, utilization: 80, purchased: 100, allocated: 80 };
    var evBelow = R.evaluateGaps(cap85, [{ kpi: 'Average days to resolve', status: 'below_target', active: true, important: false, lowVolume: false, current: 8, target: 3 }], L);
    assertEqual({ name: 'AC1 pure: weak_outcome created', shouldbe: 'weak_outcome', value: evBelow.gaps.length ? evBelow.gaps[0].type : '' });
    assertEqual({ name: 'AC1 pure: kpi captured', shouldbe: 'Average days to resolve', value: evBelow.gaps[0].kpi });
    assertEqual({ name: 'AC1 pure: current captured', shouldbe: '8', value: evBelow.gaps[0].current });
    assertEqual({ name: 'AC1 pure: target captured', shouldbe: '3', value: evBelow.gaps[0].target });

    var evOnTarget = R.evaluateGaps(cap85, [{ kpi: 'Average days to resolve', status: 'on_target', active: true, important: false, lowVolume: false, current: 2.5, target: 3 }], L);
    assertEqual({ name: 'AC2 pure: On Target creates 0 gaps', shouldbe: 0, value: evOnTarget.gaps.length });

    // Ensure default high usage threshold 70 (rolled back by ATF)
    var setProp = function (name, val) {
        var p = new GlideRecord('sys_properties');
        if (p.get('name', name) && p.getValue('value') !== val) {
            p.setValue('value', val);
            p.update();
        }
    };
    setProp('x_enno_pivot.gap.high_usage_threshold', '70');
    setProp('x_enno_pivot.high_usage_threshold', '70');

    var asm = new GlideRecord('x_enno_pivot_assessment');
    asm.initialize();
    asm.setValue('status', 'complete');
    asm.setValue('trigger', 'run_now');
    var asmId = asm.insert();

    var makeCap = function (label, kpi, status, currentVal, targetVal, active) {
        var c = new GlideRecord('x_enno_pivot_capability');
        c.initialize();
        c.setValue('name', '[ATF STRY0015418] ' + label);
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
        r.setValue('score', 85);
        r.setValue('utilization', 80);
        r.insert();

        var o = new GlideRecord('x_enno_pivot_business_outcome');
        o.initialize();
        o.setValue('capability', capId);
        o.setValue('objective', 'Improve service speed');
        o.setValue('kpi', kpi);
        o.setValue('direction', 'lower_better');
        o.setValue('measurement_type', 'manual');
        o.setValue('target', targetVal);
        o.setValue('current_value', currentVal);
        o.setValue('status', status);
        o.setValue('active', active);
        var outId = o.insert();

        return { capId: capId, outId: outId };
    };

    var below = makeCap('Below Target Cap', 'Average days to resolve', 'below_target', 8, 3, true);
    var onTarget = makeCap('On Target Cap', 'First contact resolution', 'on_target', 85, 80, true);
    var inactive = makeCap('Inactive Below Target Cap', 'Retired KPI', 'below_target', 12, 5, false);

    new x_enno_pivot.PivotGapRules().run(asmId);

    var findWeak = function (capId) {
        var op = new GlideRecord('x_enno_pivot_opportunity');
        op.addQuery('capability', capId);
        op.addQuery('type', 'weak_outcome');
        op.query();
        return op.next() ? op : null;
    };

    // AC1: Weak outcome created, naming KPI, current, and target
    var opBelow = findWeak(below.capId);
    assertEqual({ name: 'AC1: Below Target creates weak_outcome opp', shouldbe: true, value: opBelow !== null });
    var desc = String(opBelow.getValue('description') || '');
    assertEqual({ name: 'AC1: description names KPI', shouldbe: true, value: desc.indexOf('Average days to resolve') > -1 });
    assertEqual({ name: 'AC1: description names current value 8', shouldbe: true, value: desc.indexOf('8') > -1 });
    assertEqual({ name: 'AC1: description names target value 3', shouldbe: true, value: desc.indexOf('3') > -1 });
    assertEqual({ name: 'AC1: description names score 85', shouldbe: true, value: desc.indexOf('85') > -1 });
    assertEqual({ name: 'AC1: linked outcome matches', shouldbe: below.outId, value: String(opBelow.getValue('outcome')) });
    assertEqual({ name: 'AC1: business_impact is 3', shouldbe: '3', value: String(opBelow.getValue('business_impact')) });

    // AC2: On Target and inactive outcomes create 0 weak_outcome opportunities
    assertEqual({ name: 'AC2: On Target creates no weak_outcome opp', shouldbe: false, value: findWeak(onTarget.capId) !== null });
    assertEqual({ name: 'Inactive outcome creates no weak_outcome opp', shouldbe: false, value: findWeak(inactive.capId) !== null });

    // Improvement to On Target resolves the open weak_outcome on next gap run
    var oUpd = new GlideRecord('x_enno_pivot_business_outcome');
    oUpd.get(below.outId);
    oUpd.setValue('current_value', 2.5);
    oUpd.setValue('status', 'on_target');
    oUpd.update();

    new x_enno_pivot.PivotGapRules().run(asmId);
    var opAfter = findWeak(below.capId);
    assertEqual({ name: 'After outcome becomes On Target, weak_outcome is marked gap_resolved', shouldbe: true, value: opAfter !== null && String(opAfter.getValue('gap_resolved')) === '1' });

    stepResult.setOutputMessage('STRY0015418 Weak outcome rule tests passed.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
