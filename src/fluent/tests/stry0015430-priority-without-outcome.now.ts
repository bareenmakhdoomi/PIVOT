import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

// STRY0015430 – Priority without outcome data.
// Verifies AC1 (value=4, effort=2, no outcome data -> priority=2 = value ÷ effort) and
// AC2 (Business impact field on the opportunity is empty / null, never 0).

export const stry0015430PriorityWithoutOutcome = Test({
    $id: Now.ID['atf-stry0015430-priority-without-outcome'],
    name: 'PIVOT STRY0015430 – Priority without outcome data (empty business_impact)',
    description: 'Verifies that when an opportunity has no linked outcome result (or Not Measured outcome), business_impact remains empty (not 0) and priority equals value ÷ effort.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015430-priority-without-outcome-step'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var R = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/rules.ts');
    var AR = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/api-read.ts');

    // Pure function checks (AC1)
    assertEqual({ name: 'AC1 pure priorityOf(4, null, 2)', shouldbe: 2, value: R.priorityOf(4, null, 2) });
    assertEqual({ name: 'AC1 pure priorityOf(4, undefined, 2)', shouldbe: 2, value: R.priorityOf(4, undefined, 2) });
    assertEqual({ name: 'AC1 pure impactFromStatus(not_measured) is null', shouldbe: true, value: R.impactFromStatus('not_measured') === null });
    assertEqual({ name: 'AC1 pure priorityReason(4, null, 2, 2)', shouldbe: '4 ÷ 2 = 2 – no outcome data, impact not counted', value: R.priorityReason(4, null, 2, 2) });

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
    setProp('low_score_threshold', '40');

    // 1. Direct record creation with value=4, effort=2, business_impact='' (AC1 & AC2)
    var cap = new GlideRecord('x_enno_pivot_capability');
    cap.initialize();
    cap.setValue('name', '[ATF STRY0015430] No Outcome Cap');
    cap.setValue('source', 'store_app');
    cap.setValue('active', true);
    cap.setValue('installed', true);
    cap.setValue('licensed', true);
    var capId = cap.insert();

    var asm = new GlideRecord('x_enno_pivot_assessment');
    asm.initialize();
    asm.setValue('status', 'complete');
    asm.setValue('trigger', 'run_now');
    var asmId = asm.insert();

    var opp = new GlideRecord('x_enno_pivot_opportunity');
    opp.initialize();
    opp.setValue('capability', capId);
    opp.setValue('assessment', asmId);
    opp.setValue('type', 'low_adoption');
    opp.setValue('state', 'open');
    opp.setValue('short_description', '[ATF STRY0015430] Direct insert no outcome');
    opp.setValue('value', 4);
    opp.setValue('business_impact', '');
    opp.setValue('effort', 2);
    var oppId = opp.insert();
    opp.get(oppId);

    var rawImpact = opp.getValue('business_impact');
    assertEqual({ name: 'AC1 record priority is 2 (4 / 2)', shouldbe: '2', value: String(opp.getValue('priority')) });
    assertEqual({ name: 'AC2 record business_impact is empty (not 0)', shouldbe: true, value: rawImpact === null || rawImpact === '' });
    assertEqual({ name: 'AC2 record priority_reason notes impact not counted', shouldbe: '4 ÷ 2 = 2 – no outcome data, impact not counted', value: String(opp.getValue('priority_reason')) });

    // 2. Clearing business_impact on update recalculates priority without 0
    opp.setValue('business_impact', 3);
    opp.update();
    opp.get(oppId);
    assertEqual({ name: 'With impact 3: priority is 3.5', shouldbe: '3.5', value: String(opp.getValue('priority')) });

    opp.setValue('business_impact', '');
    opp.update();
    opp.get(oppId);
    var clearedImpact = opp.getValue('business_impact');
    assertEqual({ name: 'After clearing impact: priority returns to 2', shouldbe: '2', value: String(opp.getValue('priority')) });
    assertEqual({ name: 'After clearing impact: business_impact is empty (not 0)', shouldbe: true, value: clearedImpact === null || clearedImpact === '' });

    // 3. Gap run for capability with a Not Measured outcome leaves business_impact empty
    var cap2 = new GlideRecord('x_enno_pivot_capability');
    cap2.initialize();
    cap2.setValue('name', '[ATF STRY0015430] Not Measured Outcome Cap');
    cap2.setValue('source', 'store_app');
    cap2.setValue('active', true);
    cap2.setValue('installed', true);
    cap2.setValue('licensed', true);
    var cap2Id = cap2.insert();

    var res2 = new GlideRecord('x_enno_pivot_result');
    res2.initialize();
    res2.setValue('assessment', asmId);
    res2.setValue('capability', cap2Id);
    res2.setValue('score', 25);
    res2.insert();

    var out2 = new GlideRecord('x_enno_pivot_business_outcome');
    out2.initialize();
    out2.setValue('capability', cap2Id);
    out2.setValue('objective', 'Pending KPI setup');
    out2.setValue('kpi', 'Resolution time');
    out2.setValue('direction', 'lower_better');
    out2.setValue('measurement_type', 'manual');
    out2.setValue('target', 10);
    out2.setValue('status', 'not_measured');
    out2.setValue('active', true);
    out2.insert();

    new x_enno_pivot.PivotGapRules().run(asmId);

    var op2 = new GlideRecord('x_enno_pivot_opportunity');
    op2.addQuery('capability', cap2Id);
    op2.addQuery('type', 'low_adoption');
    op2.query();
    assertEqual({ name: 'Gap run creates low_adoption opportunity for cap2', shouldbe: true, value: op2.next() });
    var op2Impact = op2.getValue('business_impact');
    assertEqual({ name: 'Gap run with not_measured outcome leaves business_impact empty (not 0)', shouldbe: true, value: op2Impact === null || op2Impact === '' });
    assertEqual({ name: 'Gap run with not_measured outcome calculates value ÷ effort (3 ÷ 3 = 1)', shouldbe: '1', value: String(op2.getValue('priority')) });

    // 4. API exportRows('opportunities') returns null (not 0) for business_impact
    var oppNumber = String(opp.getValue('number'));
    var csvRows = AR.exportRows('opportunities');
    var hdr = csvRows[0];
    var numIdx = hdr.indexOf('Number');
    var impIdx = hdr.indexOf('Business impact');
    var exportedImpact = 'not_found';
    for (var i = 1; i < csvRows.length; i++) {
        if (csvRows[i][numIdx] === oppNumber) {
            exportedImpact = csvRows[i][impIdx];
            break;
        }
    }
    assertEqual({ name: 'AC2 API oppRow business_impact is null (not 0)', shouldbe: true, value: exportedImpact === null });

    stepResult.setOutputMessage('STRY0015430 priority without outcome data tests passed.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
