import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'
import { analyst } from '../roles/roles.now'

// STRY0015429 – Priority calculation with outcome data.
// Verifies AC1 (value=4, impact=2, effort=2 -> priority=3) and
// AC2 (value=5, impact=3, effort=3 -> priority=2.67 rounded to 2 decimals) across pure rules, records, and Workspace API.

export const stry0015429PriorityWithOutcome = Test({
    $id: Now.ID['atf-stry0015429-priority-with-outcome'],
    name: 'PIVOT STRY0015429 – Priority calculation with outcome data (3 and 2.67)',
    description: 'Verifies (value + business impact) ÷ effort across pure rules, opportunity records, and Workspace API for (4+2)÷2 = 3 and (5+3)÷3 = 2.67.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.createUser({
        $id: Now.ID['atf-stry0015429-analyst-user'],
        firstName: 'ATF',
        lastName: 'STRY0015429 Analyst',
        fieldValues: {},
        groups: [],
        roles: [analyst],
        impersonate: true,
    })

    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015429-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var R = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/rules.ts');
    var W = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/workspace-api.ts');

    // Pure rule checks
    assertEqual({ name: 'AC1 pure priorityOf(4, 2, 2)', shouldbe: 3, value: R.priorityOf(4, 2, 2) });
    assertEqual({ name: 'AC2 pure priorityOf(5, 3, 3)', shouldbe: 2.67, value: R.priorityOf(5, 3, 3) });

    // Ensure default weights = 1 (rolled back by ATF)
    var setProp = function (name, val) {
        var p = new GlideRecord('sys_properties');
        if (p.get('name', 'x_enno_pivot.' + name) && p.getValue('value') !== val) {
            p.setValue('value', val);
            p.update();
        }
    };
    setProp('priority_weight_value', '1');
    setProp('priority_weight_impact', '1');
    setProp('priority_weight_effort', '1');

    var cap = new GlideRecord('x_enno_pivot_capability');
    cap.newRecord();
    cap.setValue('name', '[ATF STRY0015429] Priority Cap');
    cap.setValue('source', 'store_app');
    cap.setValue('active', true);
    var capId = cap.insert();

    // AC1 on record: value=4, business_impact=2, effort=2 -> priority=3
    var opp = new GlideRecord('x_enno_pivot_opportunity');
    opp.newRecord();
    opp.setValue('capability', capId);
    opp.setValue('type', 'weak_outcome');
    opp.setValue('state', 'open');
    opp.setValue('short_description', '[ATF STRY0015429] Priority Opp');
    opp.setValue('value', 4);
    opp.setValue('business_impact', 2);
    opp.setValue('effort', 2);
    var oppId = opp.insert();
    opp.get(oppId);
    var oppNum = String(opp.getValue('number'));
    assertEqual({ name: 'AC1 record priority is 3', shouldbe: '3', value: String(opp.getValue('priority')) });
    assertEqual({ name: 'AC1 record priority_reason', shouldbe: '(4 + 2) ÷ 2 = 3 – high value, low effort', value: String(opp.getValue('priority_reason')) });

    // AC2 via Workspace API: value=5, business_impact=3, effort=3 -> priority=2.67
    var res = W.runActionWithNote({ action: 'scores', number: oppNum, value: 5, business_impact: 3, effort: 3 });
    assertEqual({ name: 'AC2 Workspace API scores ok=true', shouldbe: true, value: !!res.ok });

    opp.get(oppId);
    assertEqual({ name: 'AC2 record priority is 2.67', shouldbe: '2.67', value: String(opp.getValue('priority')) });
    assertEqual({ name: 'AC2 record priority_reason', shouldbe: '(5 + 3) ÷ 3 = 2.67 – high value', value: String(opp.getValue('priority_reason')) });

    // Verify bootstrap snapshot returns numeric 2.67 for dialog display
    var raw = '';
    W.bootstrap(null, {
        setStatus: function () {},
        setContentType: function () {},
        getStreamWriter: function () { return { writeString: function (s) { raw = s; } }; },
    });
    var snap = JSON.parse(raw).result;
    var snapOpp = null;
    for (var i = 0; i < snap.opportunities.length; i++) {
        if (snap.opportunities[i].number === oppNum) { snapOpp = snap.opportunities[i]; break; }
    }
    assertEqual({ name: 'AC2 snapshot priority is 2.67', shouldbe: 2.67, value: snapOpp ? snapOpp.priority : null });

    stepResult.setOutputMessage('STRY0015429 priority calculation with outcome data tests passed.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
