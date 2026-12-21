import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

// STRY0015421 – Unit tests for outcome-aware rules.
// Covers Weak outcome, low volume suppression, Adoption potential, and capabilities with no linked outcome
// across both pure rules (evaluateGaps) and end-to-end PivotGapRules.run(assessmentId).

export const stry0015421OutcomeAwareUnitTests = Test({
    $id: Now.ID['atf-stry0015421-outcome-aware-rules'],
    name: 'PIVOT STRY0015421 – Unit tests for outcome-aware rules (Weak outcome, Low volume, Adoption potential)',
    description: 'Verifies all three outcome-aware gap rules create only expected opportunities, and capabilities with no linked outcome trigger none of the outcome-aware rules.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015421-outcome-aware-rules-step'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var R = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/rules.ts');
    var L = { utilization: 60, lowScore: 40, highUsage: 70 };
    var cap = function (score) {
        return { name: 'ATF Cap', licensed: true, installed: true, score: score, utilization: 80, purchased: 100, allocated: 80 };
    };
    var gapTypes = function (ev) {
        var t = [];
        for (var i = 0; i < ev.gaps.length; i++) t.push(ev.gaps[i].type);
        return t.sort().join(',');
    };

    // 1. Pure unit tests for all 3 outcome-aware scenarios + no-outcome control (AC1 & AC2)
    var evWeak = R.evaluateGaps(cap(85), [{ kpi: 'MTTR', status: 'below_target', active: true, important: false, lowVolume: false, current: 10, target: 4 }], L);
    assertEqual({ name: 'AC1 pure Weak outcome only', shouldbe: 'weak_outcome', value: gapTypes(evWeak) });

    var evLowVol = R.evaluateGaps(cap(25), [{ kpi: 'Audit rate', status: 'on_target', active: true, important: false, lowVolume: true, current: 95, target: 90 }], L);
    assertEqual({ name: 'AC1 pure Low volume suppression -> 0 gaps', shouldbe: '', value: gapTypes(evLowVol) });
    assertEqual({ name: 'AC1 pure Low volume suppression note', shouldbe: 'Low adoption skipped: low volume expected', value: evLowVol.notes[0] });

    var evAdopt = R.evaluateGaps(cap(30), [{ kpi: 'Portal adoption', status: 'below_target', active: true, important: true, lowVolume: false, current: 20, target: 60 }], L);
    assertEqual({ name: 'AC1 pure Adoption potential + Low adoption', shouldbe: 'adoption_potential,low_adoption', value: gapTypes(evAdopt) });

    // AC2 pure: no linked outcome -> none of the 3 outcome-aware rules fire
    assertEqual({ name: 'AC2 pure score 85 no outcome -> 0 gaps', shouldbe: '', value: gapTypes(R.evaluateGaps(cap(85), [], L)) });
    assertEqual({ name: 'AC2 pure score 25 no outcome -> only low_adoption (no suppression, no adoption_potential)', shouldbe: 'low_adoption', value: gapTypes(R.evaluateGaps(cap(25), [], L)) });

    // 2. End-to-end PivotGapRules.run(asmId) verification (AC1 & AC2)
    var setProp = function (name, val) {
        var p = new GlideRecord('sys_properties');
        if (p.get('name', name) && p.getValue('value') !== val) {
            p.setValue('value', val);
            p.update();
        }
    };
    setProp('x_enno_pivot.utilization_threshold', '60');
    setProp('x_enno_pivot.low_score_threshold', '40');
    setProp('x_enno_pivot.gap.high_usage_threshold', '70');
    setProp('x_enno_pivot.high_usage_threshold', '70');

    var asm = new GlideRecord('x_enno_pivot_assessment');
    asm.newRecord();
    asm.setValue('status', 'complete');
    asm.setValue('trigger', 'run_now');
    var asmId = asm.insert();

    var makeCap = function (label, score, outcomeCfg) {
        var c = new GlideRecord('x_enno_pivot_capability');
        c.newRecord();
        c.setValue('name', '[ATF STRY0015421] ' + label);
        c.setValue('source', 'store_app');
        c.setValue('active', true);
        c.setValue('installed', true);
        c.setValue('licensed', true);
        c.setValue('entitled_count', 100);
        c.setValue('allocated_count', 80);
        var capId = c.insert();

        var r = new GlideRecord('x_enno_pivot_result');
        r.newRecord();
        r.setValue('assessment', asmId);
        r.setValue('capability', capId);
        r.setValue('score', score);
        r.setValue('utilization', 80);
        r.insert();

        if (outcomeCfg) {
            var o = new GlideRecord('x_enno_pivot_business_outcome');
            o.newRecord();
            o.setValue('capability', capId);
            o.setValue('objective', 'ATF objective ' + label);
            o.setValue('kpi', 'KPI ' + label);
            o.setValue('direction', 'higher_better');
            o.setValue('measurement_type', 'manual');
            o.setValue('target', 80);
            o.setValue('current_value', outcomeCfg.current || 50);
            o.setValue('status', outcomeCfg.status || 'on_target');
            o.setValue('low_volume_expected', !!outcomeCfg.lowVolume);
            o.setValue('important_objective', !!outcomeCfg.important);
            o.setValue('active', true);
            o.insert();
        }
        return capId;
    };

    var capWeak = makeCap('Weak Outcome', 85, { status: 'below_target', current: 30 });
    var capLowVol = makeCap('Low Volume', 25, { status: 'on_target', current: 85, lowVolume: true });
    var capAdopt = makeCap('Adoption Potential', 30, { status: 'below_target', current: 20, important: true });
    var capNoOut85 = makeCap('No Outcome 85', 85, null);
    var capNoOut25 = makeCap('No Outcome 25', 25, null);

    new x_enno_pivot.PivotGapRules().run(asmId);

    var oppTypesFor = function (capId) {
        var op = new GlideRecord('x_enno_pivot_opportunity');
        op.addQuery('capability', capId);
        op.query();
        var list = [];
        while (op.next()) list.push(String(op.getValue('type')));
        return list.sort().join(',');
    };

    // AC1 assertions on records
    assertEqual({ name: 'AC1 record Weak outcome created only', shouldbe: 'weak_outcome', value: oppTypesFor(capWeak) });
    assertEqual({ name: 'AC1 record Low volume creates 0 opps', shouldbe: '', value: oppTypesFor(capLowVol) });
    assertEqual({ name: 'AC1 record Adoption potential + Low adoption', shouldbe: 'adoption_potential,low_adoption', value: oppTypesFor(capAdopt) });

    // AC2 assertions on records (no linked outcome -> none of the 3 outcome-aware rules fire)
    assertEqual({ name: 'AC2 record No Outcome 85 -> 0 opps', shouldbe: '', value: oppTypesFor(capNoOut85) });
    assertEqual({ name: 'AC2 record No Outcome 25 -> only low_adoption (no suppression, no adoption_potential)', shouldbe: 'low_adoption', value: oppTypesFor(capNoOut25) });

    stepResult.setOutputMessage('STRY0015421 outcome-aware unit & ATF tests passed.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
