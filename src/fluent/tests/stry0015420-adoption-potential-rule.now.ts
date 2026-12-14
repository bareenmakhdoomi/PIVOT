import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

// STRY0015420 – Adoption potential rule.
// Verifies AC1 (score 30 + active important_objective -> adoption_potential created),
// AC2 (both low_adoption and adoption_potential created with distinct descriptions),
// and AC3 (inactive important outcome -> no adoption_potential created).

export const stry0015420AdoptionPotentialRule = Test({
    $id: Now.ID['atf-stry0015420-adoption-potential'],
    name: 'PIVOT STRY0015420 – Adoption potential rule (score 30, active vs inactive important objective)',
    description: 'Verifies that a capability scoring 30 with an active important objective creates both low_adoption and adoption_potential opportunities with distinct reasons, while an inactive important outcome creates no adoption_potential opportunity.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015420-adoption-potential-step'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var R = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/rules.ts');

    // Pure rule checks (AC1, AC2, AC3)
    var L = { utilization: 60, lowScore: 40, highUsage: 70 };
    var cap30 = { name: 'HR Portal', licensed: true, installed: true, score: 30, utilization: 80, purchased: 100, allocated: 80 };
    var evBoth = R.evaluateGaps(cap30, [{ kpi: 'Employee self-service rate', status: 'below_target', active: true, important: true, lowVolume: false, current: 20, target: 60 }], L);
    var typesBoth = [];
    for (var i = 0; i < evBoth.gaps.length; i++) typesBoth.push(evBoth.gaps[i].type);
    assertEqual({ name: 'AC1/AC2 pure: both low_adoption and adoption_potential', shouldbe: 'adoption_potential,low_adoption', value: typesBoth.sort().join(',') });

    var evInact = R.evaluateGaps(cap30, [{ kpi: 'Employee self-service rate', status: 'below_target', active: false, important: true, lowVolume: false, current: 20, target: 60 }], L);
    var typesInact = [];
    for (var j = 0; j < evInact.gaps.length; j++) typesInact.push(evInact.gaps[j].type);
    assertEqual({ name: 'AC3 pure: inactive important outcome -> only low_adoption', shouldbe: 'low_adoption', value: typesInact.join(',') });

    // Ensure default low_score_threshold 40 (rolled back by ATF)
    var p = new GlideRecord('sys_properties');
    if (p.get('name', 'x_enno_pivot.low_score_threshold') && p.getValue('value') !== '40') {
        p.setValue('value', '40');
        p.update();
    }

    var asm = new GlideRecord('x_enno_pivot_assessment');
    asm.initialize();
    asm.setValue('status', 'complete');
    asm.setValue('trigger', 'run_now');
    var asmId = asm.insert();

    var makeCap = function (label, kpi, active) {
        var c = new GlideRecord('x_enno_pivot_capability');
        c.initialize();
        c.setValue('name', '[ATF STRY0015420] ' + label);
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
        r.setValue('score', 30);
        r.setValue('utilization', 80);
        r.insert();

        var o = new GlideRecord('x_enno_pivot_business_outcome');
        o.initialize();
        o.setValue('capability', capId);
        o.setValue('objective', 'Drive self-service adoption');
        o.setValue('kpi', kpi);
        o.setValue('direction', 'higher_better');
        o.setValue('measurement_type', 'manual');
        o.setValue('target', 60);
        o.setValue('current_value', 20);
        o.setValue('status', 'below_target');
        o.setValue('important_objective', true);
        o.setValue('low_volume_expected', false);
        o.setValue('active', active);
        var outId = o.insert();

        return { capId: capId, outId: outId };
    };

    var activeImp = makeCap('Active Important Cap', 'Employee self-service rate', true);
    var inactiveImp = makeCap('Inactive Important Cap', 'Retired self-service KPI', false);

    new x_enno_pivot.PivotGapRules().run(asmId);

    var findOpp = function (capId, type) {
        var op = new GlideRecord('x_enno_pivot_opportunity');
        op.addQuery('capability', capId);
        op.addQuery('type', type);
        op.query();
        return op.next() ? op : null;
    };

    // AC1 & AC2: Both low_adoption and adoption_potential created with distinct descriptions
    var opAdopt = findOpp(activeImp.capId, 'adoption_potential');
    var opLow = findOpp(activeImp.capId, 'low_adoption');
    assertEqual({ name: 'AC1: adoption_potential opportunity created', shouldbe: true, value: opAdopt !== null });
    assertEqual({ name: 'AC2: low_adoption opportunity also created', shouldbe: true, value: opLow !== null });

    var adoptDesc = String(opAdopt.getValue('description') || '');
    var lowDesc = String(opLow.getValue('description') || '');
    assertEqual({ name: 'AC2: adoption_potential description explains important objective', shouldbe: true, value: adoptDesc.indexOf('important objective') > -1 && adoptDesc.indexOf('Employee self-service rate') > -1 });
    assertEqual({ name: 'AC2: low_adoption description explains below threshold', shouldbe: true, value: lowDesc.indexOf('below the threshold') > -1 });
    assertEqual({ name: 'AC2: descriptions are distinct', shouldbe: true, value: adoptDesc !== lowDesc });

    // AC3: Inactive important outcome -> no adoption_potential created (low_adoption still created)
    assertEqual({ name: 'AC3: inactive important outcome creates no adoption_potential', shouldbe: false, value: findOpp(inactiveImp.capId, 'adoption_potential') !== null });
    assertEqual({ name: 'AC3: inactive important outcome still creates low_adoption', shouldbe: true, value: findOpp(inactiveImp.capId, 'low_adoption') !== null });

    // Deactivating the active important outcome resolves adoption_potential on next run
    var oUpd = new GlideRecord('x_enno_pivot_business_outcome');
    oUpd.get(activeImp.outId);
    oUpd.setValue('active', false);
    oUpd.update();

    new x_enno_pivot.PivotGapRules().run(asmId);
    var opAdoptAfter = findOpp(activeImp.capId, 'adoption_potential');
    assertEqual({ name: 'Deactivating important outcome marks adoption_potential gap_resolved', shouldbe: true, value: opAdoptAfter !== null && String(opAdoptAfter.getValue('gap_resolved')) === '1' });

    stepResult.setOutputMessage('STRY0015420 Adoption potential rule tests passed.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
