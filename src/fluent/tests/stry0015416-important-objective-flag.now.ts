import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'
import { business_owner } from '../roles/roles.now'

// STRY0015416 – Important objective flag.
// Verifies AC1 (business owner ticks Important objective -> persisted, returned by bootstrap, and present in outcome list columns)
// and AC2 (retired/inactive outcome with Important objective ticked is ignored by gap rules).

export const stry0015416ImportantObjectiveFlag = Test({
    $id: Now.ID['atf-stry0015416-important-objective'],
    name: 'PIVOT STRY0015416 – Important objective flag & retired outcome exclusion',
    description: 'Verifies business owner saving important_objective=true, column presence in x_enno_pivot_business_outcome list, and that retired/inactive outcomes have Important objective ignored by gap rules.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015416-setup'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    // Ensure default low_score_threshold 40 (rolled back by ATF)
    var p = new GlideRecord('sys_properties');
    if (p.get('name', 'x_enno_pivot.low_score_threshold') && p.getValue('value') !== '40') {
        p.setValue('value', '40');
        p.update();
    }

    var cap = new GlideRecord('x_enno_pivot_capability');
    cap.newRecord();
    cap.setValue('name', '[ATF STRY0015416] Important Objective Cap');
    cap.setValue('source', 'store_app');
    cap.setValue('active', true);
    cap.setValue('installed', true);
    cap.setValue('licensed', true);
    cap.setValue('entitled_count', 100);
    cap.setValue('allocated_count', 80);
    var capId = cap.insert();

    var asm = new GlideRecord('x_enno_pivot_assessment');
    asm.newRecord();
    asm.setValue('status', 'complete');
    asm.setValue('trigger', 'run_now');
    var asmId = asm.insert();

    var res = new GlideRecord('x_enno_pivot_result');
    res.newRecord();
    res.setValue('assessment', asmId);
    res.setValue('capability', capId);
    res.setValue('score', 30);
    res.setValue('utilization', 80);
    res.insert();

    // AC2: Retired (active=false) outcome with important_objective=true
    var retired = new GlideRecord('x_enno_pivot_business_outcome');
    retired.newRecord();
    retired.setValue('capability', capId);
    retired.setValue('objective', 'Retired strategic objective');
    retired.setValue('kpi', 'Retired Important KPI');
    retired.setValue('direction', 'higher_better');
    retired.setValue('measurement_type', 'manual');
    retired.setValue('target', 80);
    retired.setValue('status', 'below_target');
    retired.setValue('important_objective', true);
    retired.setValue('active', false);
    retired.insert();

    // Run gap rules while only the retired outcome exists -> 0 adoption_potential opportunities
    new x_enno_pivot.PivotGapRules().run(asmId);

    var op = new GlideRecord('x_enno_pivot_opportunity');
    op.addQuery('capability', capId);
    op.addQuery('type', 'adoption_potential');
    op.query();
    assertEqual({ name: 'AC2: retired outcome Important objective ignored by gap rules', shouldbe: 0, value: op.getRowCount() });

    // AC1: Verify important_objective column exists in x_enno_pivot_business_outcome list layout
    var le = new GlideRecord('sys_ui_list_element');
    le.addQuery('list_id.name', 'x_enno_pivot_business_outcome');
    le.addQuery('element', 'important_objective');
    le.query();
    assertEqual({ name: 'AC1: important_objective is in x_enno_pivot_business_outcome list columns', shouldbe: true, value: le.hasNext() });

    outputs.cap_id = capId;
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })

    atf.server.createUser({
        $id: Now.ID['atf-stry0015416-owner-user'],
        firstName: 'ATF',
        lastName: 'STRY0015416 Owner',
        fieldValues: {},
        groups: [],
        roles: [business_owner],
        impersonate: true,
    })

    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015416-owner-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var W = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/workspace-api.ts');
    var cap = new GlideRecord('x_enno_pivot_capability');
    cap.addQuery('name', '[ATF STRY0015416] Important Objective Cap');
    cap.orderByDesc('sys_created_on');
    cap.setLimit(1);
    cap.query();
    assertEqual({ name: 'capability found', shouldbe: true, value: cap.next() });
    var capId = cap.getUniqueValue();

    // AC1: Business owner creates/saves outcome with important_objective=true
    var saveRes = W.runActionWithNote({
        action: 'saveOutcome',
        fields: {
            capability: capId,
            objective: 'Increase digital workflow adoption',
            kpi: 'Digital adoption rate',
            direction: 'higher_better',
            measurement_type: 'manual',
            target: 75,
            period: 'monthly',
            important_objective: true,
            low_volume_expected: false,
        },
    });
    assertEqual({ name: 'AC1: business owner saveOutcome ok=true ' + (saveRes.error || JSON.stringify(saveRes.errors || '')), shouldbe: true, value: !!saveRes.ok });

    var bo = new GlideRecord('x_enno_pivot_business_outcome');
    assertEqual({ name: 'AC1: saved outcome found', shouldbe: true, value: bo.get(saveRes.id) });
    assertEqual({ name: 'AC1: important_objective stored as true', shouldbe: '1', value: String(bo.getValue('important_objective')) });

    var rawJson = '';
    W.bootstrap(null, {
        setStatus: function () {},
        setContentType: function () {},
        getStreamWriter: function () { return { writeString: function (s) { rawJson = s; } }; },
    });
    var snap = JSON.parse(rawJson).result;
    var found = null;
    for (var i = 0; i < snap.outcomes.length; i++) {
        if (snap.outcomes[i].id === saveRes.id) { found = snap.outcomes[i]; break; }
    }
    assertEqual({ name: 'AC1: bootstrap outcome list includes important_objective=true', shouldbe: true, value: found !== null && found.important_objective === true });

    stepResult.setOutputMessage('STRY0015416 Important objective flag and retired exclusion tests passed.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
