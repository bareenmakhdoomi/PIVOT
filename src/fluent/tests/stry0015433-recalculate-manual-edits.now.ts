import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

// STRY0015433 – Recalculate on manual edits.
// Verifies AC1 (changing effort 2 -> 4 on priority 3 opportunity recalculates priority to 1.5 and updates priority_reason)
// and AC2 (entering effort 0 blocks save with 'Effort must be between 1 and 5').

export const stry0015433RecalculateManualEdits = Test({
    $id: Now.ID['atf-stry0015433-recalculate-manual-edits'],
    name: 'PIVOT STRY0015433 – Recalculate priority on manual edits & block effort 0',
    description: 'Verifies that changing value, business_impact, or effort on an opportunity recalculates priority and priority_reason (e.g. priority 3 with effort 2 -> 4 becomes 1.5), and effort 0 is blocked with "Effort must be between 1 and 5".',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015433-recalculate-manual-edits-step'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var R = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/rules.ts');

    // Pure rule checks
    assertEqual({ name: 'pure: (4 + 2) / 2 = 3', shouldbe: 3, value: R.priorityOf(4, 2, 2) });
    assertEqual({ name: 'pure: (4 + 2) / 4 = 1.5', shouldbe: 1.5, value: R.priorityOf(4, 2, 4) });
    assertEqual({ name: 'pure: effort 0 validation message', shouldbe: 'Effort must be between 1 and 5', value: R.validateScores(4, 2, 0).effort });
    assertEqual({ name: 'pure: effort 6 validation message', shouldbe: 'Effort must be between 1 and 5', value: R.validateScores(4, 2, 6).effort });
    assertEqual({ name: 'pure: value 0 validation message', shouldbe: 'Value must be between 1 and 5', value: R.validateScores(0, 2, 2).value });

    // Ensure default weights (1, 1) (rolled back by ATF)
    var setProp = function (name, val) {
        var p = new GlideRecord('sys_properties');
        if (p.get('name', 'x_enno_pivot.' + name) && p.getValue('value') !== val) {
            p.setValue('value', val);
            p.update();
        }
    };
    setProp('priority_weight_value', '1');
    setProp('priority_weight_impact', '1');

    // Setup capability & assessment
    var cap = new GlideRecord('x_enno_pivot_capability');
    cap.initialize();
    cap.setValue('name', '[ATF STRY0015433] Manual Edit Cap');
    cap.setValue('source', 'store_app');
    cap.setValue('active', true);
    var capId = cap.insert();

    var asm = new GlideRecord('x_enno_pivot_assessment');
    asm.initialize();
    asm.setValue('status', 'complete');
    asm.setValue('trigger', 'run_now');
    var asmId = asm.insert();

    // AC1: Start with priority 3 (value=4, impact=2, effort=2)
    var opp = new GlideRecord('x_enno_pivot_opportunity');
    opp.initialize();
    opp.setValue('capability', capId);
    opp.setValue('assessment', asmId);
    opp.setValue('type', 'low_adoption');
    opp.setValue('state', 'open');
    opp.setValue('short_description', '[ATF STRY0015433] Manual edit test');
    opp.setValue('value', 4);
    opp.setValue('business_impact', 2);
    opp.setValue('effort', 2);
    var oppId = opp.insert();
    opp.get(oppId);
    assertEqual({ name: 'Initial priority is 3', shouldbe: '3', value: String(opp.getValue('priority')) });
    assertEqual({ name: 'Initial priority_reason', shouldbe: '(4 + 2) ÷ 2 = 3 – high value, low effort', value: String(opp.getValue('priority_reason')) });

    // Change effort from 2 to 4 and save
    opp.setValue('effort', 4);
    var updated = opp.update();
    assertEqual({ name: 'AC1 update with effort=4 succeeds', shouldbe: true, value: !!updated });
    opp.get(oppId);
    assertEqual({ name: 'AC1 priority recalculates to 1.5', shouldbe: '1.5', value: String(opp.getValue('priority')) });
    assertEqual({ name: 'AC1 priority_reason updates', shouldbe: '(4 + 2) ÷ 4 = 1.5 – high value, high effort', value: String(opp.getValue('priority_reason')) });

    // Also verify changing value and impact recalculates
    opp.setValue('value', 5);
    opp.setValue('business_impact', 3);
    opp.update();
    opp.get(oppId);
    assertEqual({ name: 'Value/impact edit recalculates priority to 2', shouldbe: '2', value: String(opp.getValue('priority')) });
    assertEqual({ name: 'Value/impact edit updates priority_reason', shouldbe: '(5 + 3) ÷ 4 = 2 – high value, high effort', value: String(opp.getValue('priority_reason')) });

    // AC2: Entering effort 0 blocks save with 'Effort must be between 1 and 5'
    opp.setValue('effort', 0);
    var blocked = opp.update();
    assertEqual({ name: 'AC2 update with effort=0 is blocked', shouldbe: true, value: !blocked });

    var errs = gs.getErrorMessages();
    var hasEffortMsg = false;
    for (var i = 0; i < errs.size(); i++) {
        if (String(errs.get(i)).indexOf('Effort must be between 1 and 5') > -1) {
            hasEffortMsg = true;
            break;
        }
    }
    assertEqual({ name: 'AC2 error message is Effort must be between 1 and 5', shouldbe: true, value: hasEffortMsg });

    // Confirm database record stayed at effort 4, priority 2
    var check = new GlideRecord('x_enno_pivot_opportunity');
    check.get(oppId);
    assertEqual({ name: 'AC2 DB effort remains 4 after blocked save', shouldbe: '4', value: String(check.getValue('effort')) });
    assertEqual({ name: 'AC2 DB priority remains 2 after blocked save', shouldbe: '2', value: String(check.getValue('priority')) });

    stepResult.setOutputMessage('STRY0015433 manual edit recalculation and effort=0 validation tests passed.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
