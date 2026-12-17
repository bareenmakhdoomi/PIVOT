import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'
import { admin } from '../roles/roles.now'

// STRY0015434 – Configurable priority weights.
// Verifies AC1 (value, impact, effort weight properties default to 1 and match simple v1 formula)
// and AC2 (admin sets value weight to 2 -> value counts double and Priority reason shows the weight).

export const stry0015434ConfigurablePriorityWeights = Test({
    $id: Now.ID['atf-stry0015434-priority-weights'],
    name: 'PIVOT STRY0015434 – Configurable priority weights (value, impact, effort)',
    description: 'Verifies x_enno_pivot.priority_weight_value/impact/effort default to 1, simple v1 formula at default weights, and value weight=2 doubling value and showing 2×value in Priority reason.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.createUser({
        $id: Now.ID['atf-stry0015434-admin-user'],
        firstName: 'ATF',
        lastName: 'STRY0015434 Admin',
        fieldValues: {},
        groups: [],
        roles: [admin],
        impersonate: true,
    })

    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015434-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var R = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/rules.ts');
    var W = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/workspace-api.ts');

    // Verify all 3 weight properties exist in sys_properties with default value '1'
    var checkProp = function (name) {
        var p = new GlideRecord('sys_properties');
        assertEqual({ name: name + ' exists', shouldbe: true, value: p.get('name', name) });
        assertEqual({ name: name + ' default is 1', shouldbe: '1', value: String(p.getValue('value')) });
    };
    checkProp('x_enno_pivot.priority_weight_value');
    checkProp('x_enno_pivot.priority_weight_impact');
    checkProp('x_enno_pivot.priority_weight_effort');

    // Validation check: effort weight cannot be 0
    assertEqual({ name: 'effort weight 0 rejected', shouldbe: 'Enter a weight above 0 and up to 10.', value: R.validateProperty('priority_weight_effort', 0, {}).error });

    // Create capability & opportunity
    var cap = new GlideRecord('x_enno_pivot_capability');
    cap.newRecord();
    cap.setValue('name', '[ATF STRY0015434] Weights Cap');
    cap.setValue('source', 'store_app');
    cap.setValue('active', true);
    var capId = cap.insert();

    var opp = new GlideRecord('x_enno_pivot_opportunity');
    opp.newRecord();
    opp.setValue('capability', capId);
    opp.setValue('type', 'weak_outcome');
    opp.setValue('state', 'open');
    opp.setValue('short_description', '[ATF STRY0015434] Weights Opp');
    opp.setValue('value', 4);
    opp.setValue('business_impact', 3);
    opp.setValue('effort', 2);
    var oppId = opp.insert();
    opp.get(oppId);
    var oppNum = String(opp.getValue('number'));

    // AC1: Default weights (1, 1, 1) match simple v1 formula: (4 + 3) / 2 = 3.5
    assertEqual({ name: 'AC1 default priority is 3.5', shouldbe: '3.5', value: String(opp.getValue('priority')) });
    assertEqual({ name: 'AC1 default priority_reason', shouldbe: '(4 + 3) ÷ 2 = 3.5 – high value, low effort', value: String(opp.getValue('priority_reason')) });

    // AC2: Admin sets value weight to 2 via Settings API
    var setVal2 = W.runActionWithNote({ action: 'setProp', name: 'x_enno_pivot.priority_weight_value', value: '2' });
    assertEqual({ name: 'AC2 setProp value weight=2 ok=true', shouldbe: true, value: !!setVal2.ok });

    // Next priority calculation (re-saving scores or business rule)
    var scoreRes = W.runActionWithNote({ action: 'scores', number: oppNum, value: 4, business_impact: 3, effort: 2 });
    assertEqual({ name: 'AC2 scores recalc ok=true', shouldbe: true, value: !!scoreRes.ok });

    opp.get(oppId);
    assertEqual({ name: 'AC2 priority with value weight 2 is 5.5', shouldbe: '5.5', value: String(opp.getValue('priority')) });
    assertEqual({ name: 'AC2 priority_reason shows 2×4', shouldbe: '(2×4 + 3) ÷ 2 = 5.5 – high value, low effort', value: String(opp.getValue('priority_reason')) });

    // Also test impact weight=2 and effort weight=2: (2×4 + 2×3) / (2×2) = 14 / 4 = 3.5
    W.runActionWithNote({ action: 'setProp', name: 'x_enno_pivot.priority_weight_impact', value: '2' });
    W.runActionWithNote({ action: 'setProp', name: 'x_enno_pivot.priority_weight_effort', value: '2' });
    W.runActionWithNote({ action: 'scores', number: oppNum, value: 4, business_impact: 3, effort: 2 });
    opp.get(oppId);
    assertEqual({ name: 'All weights=2 priority is 3.5', shouldbe: '3.5', value: String(opp.getValue('priority')) });
    assertEqual({ name: 'All weights=2 reason shows all weights', shouldbe: '(2×4 + 2×3) ÷ (2×2) = 3.5 – high value, low effort', value: String(opp.getValue('priority_reason')) });

    stepResult.setOutputMessage('STRY0015434 configurable priority weights tests passed.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
