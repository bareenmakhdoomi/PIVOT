import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

// STRY0015431 – Map outcome status to impact score.
// Verifies AC1 (Below Target = 3, On Target = 1, Improved = 0) and
// AC2 (Not Measured is treated as no outcome data — empty business_impact, not counted).

export const stry0015431OutcomeImpactMapping = Test({
    $id: Now.ID['atf-stry0015431-outcome-impact-mapping'],
    name: 'PIVOT STRY0015431 – Map outcome status to business impact score',
    description: 'Verifies Below Target = 3, On Target = 1, Improved = 0, and Not Measured = no outcome data across pure rules and end-to-end PivotGapRules.run.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015431-outcome-impact-mapping-step'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var R = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/rules.ts');

    // Pure mapping checks (AC1 & AC2)
    assertEqual({ name: 'AC1 pure below_target -> 3', shouldbe: 3, value: R.impactFromStatus('below_target') });
    assertEqual({ name: 'AC1 pure on_target -> 1', shouldbe: 1, value: R.impactFromStatus('on_target') });
    assertEqual({ name: 'AC1 pure improved -> 0', shouldbe: 0, value: R.impactFromStatus('improved') });
    assertEqual({ name: 'AC2 pure not_measured -> null', shouldbe: true, value: R.impactFromStatus('not_measured') === null });

    // Ensure default thresholds and weights (rolled back by ATF)
    var setProp = function (name, val) {
        var p = new GlideRecord('sys_properties');
        if (p.get('name', 'x_enno_pivot.' + name) && p.getValue('value') !== val) {
            p.setValue('value', val);
            p.update();
        }
    };
    setProp('low_score_threshold', '40');
    setProp('priority_weight_value', '1');
    setProp('priority_weight_impact', '1');

    var asm = new GlideRecord('x_enno_pivot_assessment');
    asm.initialize();
    asm.setValue('status', 'complete');
    asm.setValue('trigger', 'run_now');
    var asmId = asm.insert();

    var makeScenario = function (label, statuses) {
        var c = new GlideRecord('x_enno_pivot_capability');
        c.initialize();
        c.setValue('name', '[ATF STRY0015431] ' + label);
        c.setValue('source', 'store_app');
        c.setValue('active', true);
        c.setValue('installed', true);
        c.setValue('licensed', true);
        var capId = c.insert();

        var r = new GlideRecord('x_enno_pivot_result');
        r.initialize();
        r.setValue('assessment', asmId);
        r.setValue('capability', capId);
        r.setValue('score', 25); // triggers low_adoption (default value=3, effort=3)
        r.insert();

        for (var i = 0; i < statuses.length; i++) {
            var s = statuses[i];
            var o = new GlideRecord('x_enno_pivot_business_outcome');
            o.initialize();
            o.setValue('capability', capId);
            o.setValue('objective', 'Outcome ' + s.status);
            o.setValue('kpi', 'KPI ' + s.status);
            o.setValue('direction', 'higher_better');
            o.setValue('measurement_type', 'manual');
            o.setValue('target', 100);
            o.setValue('status', s.status);
            o.setValue('active', s.active !== false);
            o.insert();
        }
        return capId;
    };

    var capBelow = makeScenario('Below Target', [{ status: 'below_target' }]);
    var capOnTarget = makeScenario('On Target', [{ status: 'on_target' }]);
    var capImproved = makeScenario('Improved', [{ status: 'improved' }]);
    var capNotMeasured = makeScenario('Not Measured', [{ status: 'not_measured' }]);
    var capMulti = makeScenario('Multi (Improved + Below Target)', [{ status: 'improved' }, { status: 'below_target' }]);
    var capInactive = makeScenario('Inactive Below Target', [{ status: 'below_target', active: false }]);

    new x_enno_pivot.PivotGapRules().run(asmId);

    var getOpp = function (capId) {
        var op = new GlideRecord('x_enno_pivot_opportunity');
        op.addQuery('capability', capId);
        op.addQuery('type', 'low_adoption');
        op.query();
        return op.next() ? op : null;
    };

    // AC1: Below Target = 3 -> (3 + 3) / 3 = 2
    var opBelow = getOpp(capBelow);
    assertEqual({ name: 'AC1 Below Target opp created', shouldbe: true, value: opBelow !== null });
    assertEqual({ name: 'AC1 Below Target business_impact = 3', shouldbe: '3', value: String(opBelow.getValue('business_impact')) });
    assertEqual({ name: 'AC1 Below Target priority = 2', shouldbe: '2', value: String(opBelow.getValue('priority')) });

    // AC1: On Target = 1 -> (3 + 1) / 3 = 1.33
    var opOn = getOpp(capOnTarget);
    assertEqual({ name: 'AC1 On Target business_impact = 1', shouldbe: '1', value: String(opOn.getValue('business_impact')) });
    assertEqual({ name: 'AC1 On Target priority = 1.33', shouldbe: '1.33', value: String(opOn.getValue('priority')) });

    // AC1: Improved = 0 -> (3 + 0) / 3 = 1 (explicit 0, not "no outcome data")
    var opImp = getOpp(capImproved);
    assertEqual({ name: 'AC1 Improved business_impact = 0', shouldbe: '0', value: String(opImp.getValue('business_impact')) });
    assertEqual({ name: 'AC1 Improved priority = 1', shouldbe: '1', value: String(opImp.getValue('priority')) });
    assertEqual({ name: 'AC1 Improved reason counts 0 explicitly', shouldbe: '(3 + 0) ÷ 3 = 1', value: String(opImp.getValue('priority_reason')) });

    // AC2: Not Measured -> treated as no outcome data (empty business_impact, 3 / 3 = 1)
    var opNm = getOpp(capNotMeasured);
    var nmImpact = opNm.getValue('business_impact');
    assertEqual({ name: 'AC2 Not Measured business_impact is empty', shouldbe: true, value: nmImpact === null || nmImpact === '' });
    assertEqual({ name: 'AC2 Not Measured priority = 1', shouldbe: '1', value: String(opNm.getValue('priority')) });
    assertEqual({ name: 'AC2 Not Measured reason says no outcome data', shouldbe: '3 ÷ 3 = 1 – no outcome data, impact not counted', value: String(opNm.getValue('priority_reason')) });

    // Multiple active outcomes -> highest impact (3) wins
    var opMulti = getOpp(capMulti);
    assertEqual({ name: 'Multiple outcomes take highest impact (3)', shouldbe: '3', value: String(opMulti.getValue('business_impact')) });

    // Inactive outcome -> ignored (empty business_impact)
    var opInact = getOpp(capInactive);
    var inactImpact = opInact.getValue('business_impact');
    assertEqual({ name: 'Inactive outcome ignored -> empty business_impact', shouldbe: true, value: inactImpact === null || inactImpact === '' });

    stepResult.setOutputMessage('STRY0015431 outcome status to impact score mapping tests passed.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
