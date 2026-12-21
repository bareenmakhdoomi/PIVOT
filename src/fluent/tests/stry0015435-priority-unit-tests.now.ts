import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

// STRY0015435 – Priority unit tests.
// Verifies AC1 (priority 3 for 4/2/2 with outcome, priority 2 for 4/empty/2 without outcome)
// and AC2 (exact Priority reason wording for each test case) across pure rules and opportunity records.

export const stry0015435PriorityUnitTests = Test({
    $id: Now.ID['atf-stry0015435-priority-unit-tests'],
    name: 'PIVOT STRY0015435 – Priority unit tests (with and without outcome data)',
    description: 'Verifies priority and exact Priority reason text for (4, 2, 2) -> 3, (4, no outcome, 2) -> 2, and additional rounding/label cases across pure rules and opportunity records.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015435-priority-unit-tests-step'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var R = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/rules.ts');

    // Pure function checks (AC1 & AC2)
    var pWith = R.priorityOf(4, 2, 2);
    assertEqual({ name: 'AC1 pure (4, 2, 2) priority is 3', shouldbe: 3, value: pWith });
    assertEqual({ name: 'AC2 pure (4, 2, 2) exact reason', shouldbe: '(4 + 2) ÷ 2 = 3 – high value, low effort', value: R.priorityReason(4, 2, 2, pWith) });

    var pWithout = R.priorityOf(4, null, 2);
    assertEqual({ name: 'AC1 pure (4, null, 2) priority is 2', shouldbe: 2, value: pWithout });
    assertEqual({ name: 'AC2 pure (4, null, 2) exact reason', shouldbe: '4 ÷ 2 = 2 – no outcome data, impact not counted', value: R.priorityReason(4, null, 2, pWithout) });

    var pRound = R.priorityOf(5, 3, 3);
    assertEqual({ name: 'pure (5, 3, 3) priority is 2.67', shouldbe: 2.67, value: pRound });
    assertEqual({ name: 'pure (5, 3, 3) exact reason', shouldbe: '(5 + 3) ÷ 3 = 2.67 – high value', value: R.priorityReason(5, 3, 3, pRound) });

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

    // Record-level checks via Business Rule (AC1 & AC2)
    var cap = new GlideRecord('x_enno_pivot_capability');
    cap.newRecord();
    cap.setValue('name', '[ATF STRY0015435] Priority Unit Cap');
    cap.setValue('source', 'store_app');
    cap.setValue('active', true);
    var capId = cap.insert();

    var oppWith = new GlideRecord('x_enno_pivot_opportunity');
    oppWith.newRecord();
    oppWith.setValue('capability', capId);
    oppWith.setValue('type', 'weak_outcome');
    oppWith.setValue('state', 'open');
    oppWith.setValue('short_description', '[ATF STRY0015435] With outcome');
    oppWith.setValue('value', 4);
    oppWith.setValue('business_impact', 2);
    oppWith.setValue('effort', 2);
    var idWith = oppWith.insert();
    oppWith.get(idWith);
    assertEqual({ name: 'AC1 record (4, 2, 2) priority is 3', shouldbe: '3', value: String(oppWith.getValue('priority')) });
    assertEqual({ name: 'AC2 record (4, 2, 2) exact reason', shouldbe: '(4 + 2) ÷ 2 = 3 – high value, low effort', value: String(oppWith.getValue('priority_reason')) });

    var oppWithout = new GlideRecord('x_enno_pivot_opportunity');
    oppWithout.newRecord();
    oppWithout.setValue('capability', capId);
    oppWithout.setValue('type', 'low_adoption');
    oppWithout.setValue('state', 'open');
    oppWithout.setValue('short_description', '[ATF STRY0015435] Without outcome');
    oppWithout.setValue('value', 4);
    oppWithout.setValue('business_impact', '');
    oppWithout.setValue('effort', 2);
    var idWithout = oppWithout.insert();
    oppWithout.get(idWithout);
    assertEqual({ name: 'AC1 record (4, no outcome, 2) priority is 2', shouldbe: '2', value: String(oppWithout.getValue('priority')) });
    assertEqual({ name: 'AC2 record (4, no outcome, 2) exact reason', shouldbe: '4 ÷ 2 = 2 – no outcome data, impact not counted', value: String(oppWithout.getValue('priority_reason')) });

    stepResult.setOutputMessage('STRY0015435 priority unit tests (with and without outcome data) passed.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
