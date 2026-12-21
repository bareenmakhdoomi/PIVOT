import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

// STRY0015432 – Plain-words priority reason.
// Verifies AC1, AC2, AC3: exact wording on opportunity records, business rule calculation,
// pure rule formatting (including weights and neutral/low/high labels), and identical wording in CSV export.

export const stry0015432PriorityReason = Test({
    $id: Now.ID['atf-stry0015432-priority-reason'],
    name: 'PIVOT STRY0015432 – Plain-words priority reason (dialog, record, CSV export)',
    description: 'Verifies Priority reason wording for (4+3)/2 = 3.5 – high value, low effort, no outcome data (4/2 = 2 – no outcome data, impact not counted), and identical wording in opportunity record and CSV export.',
    active: true,
    failOnServerError: true,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015432-priority-reason-step'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var R = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/rules.ts');
    var AR = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/api-read.ts');

    // Pure function checks (AC1, AC2, and additional combinations)
    assertEqual({
        name: 'AC1 pure priorityReason(4, 3, 2, 3.5)',
        shouldbe: '(4 + 3) ÷ 2 = 3.5 – high value, low effort',
        value: R.priorityReason(4, 3, 2, R.priorityOf(4, 3, 2))
    });
    assertEqual({
        name: 'AC2 pure priorityReason(4, null, 2, 2)',
        shouldbe: '4 ÷ 2 = 2 – no outcome data, impact not counted',
        value: R.priorityReason(4, null, 2, R.priorityOf(4, null, 2))
    });
    assertEqual({
        name: 'low value + high effort labels',
        shouldbe: '(2 + 1) ÷ 4 = 0.75 – low value, high effort',
        value: R.priorityReason(2, 1, 4, R.priorityOf(2, 1, 4))
    });
    assertEqual({
        name: 'neutral value and effort omits adjective suffix',
        shouldbe: '(3 + 2) ÷ 3 = 1.67',
        value: R.priorityReason(3, 2, 3, R.priorityOf(3, 2, 3))
    });
    assertEqual({
        name: 'weighted formula shows weights',
        shouldbe: '(2×4 + 3) ÷ 2 = 5.5 – high value, low effort',
        value: R.priorityReason(4, 3, 2, R.priorityOf(4, 3, 2, 2, 1), 2, 1)
    });

    // Ensure default weights (1, 1) for business rule record test (rolled back by ATF)
    var setProp = function (name, val) {
        var p = new GlideRecord('sys_properties');
        if (p.get('name', 'x_enno_pivot.' + name) && p.getValue('value') !== val) {
            p.setValue('value', val);
            p.update();
        }
    };
    setProp('priority_weight_value', '1');
    setProp('priority_weight_impact', '1');

    // Create capability + assessment for opportunity records
    var cap = new GlideRecord('x_enno_pivot_capability');
    cap.initialize();
    cap.setValue('name', '[ATF STRY0015432] Priority Reason Cap');
    cap.setValue('source', 'store_app');
    cap.setValue('active', true);
    var capId = cap.insert();

    var asm = new GlideRecord('x_enno_pivot_assessment');
    asm.initialize();
    asm.setValue('status', 'complete');
    asm.setValue('trigger', 'run_now');
    var asmId = asm.insert();

    // AC1 on record: value 4, impact 3, effort 2
    var opp1 = new GlideRecord('x_enno_pivot_opportunity');
    opp1.initialize();
    opp1.setValue('capability', capId);
    opp1.setValue('assessment', asmId);
    opp1.setValue('type', 'weak_outcome');
    opp1.setValue('state', 'open');
    opp1.setValue('short_description', '[ATF STRY0015432] With outcome');
    opp1.setValue('value', 4);
    opp1.setValue('business_impact', 3);
    opp1.setValue('effort', 2);
    var opp1Id = opp1.insert();
    opp1.get(opp1Id);
    var opp1Number = String(opp1.getValue('number'));
    var expected1 = '(4 + 3) ÷ 2 = 3.5 – high value, low effort';
    assertEqual({ name: 'AC1 record priority', shouldbe: '3.5', value: String(opp1.getValue('priority')) });
    assertEqual({ name: 'AC1 record priority_reason', shouldbe: expected1, value: String(opp1.getValue('priority_reason')) });

    // AC2 on record: value 4, no outcome data (empty business_impact), effort 2
    var opp2 = new GlideRecord('x_enno_pivot_opportunity');
    opp2.initialize();
    opp2.setValue('capability', capId);
    opp2.setValue('assessment', asmId);
    opp2.setValue('type', 'idle_licences');
    opp2.setValue('state', 'open');
    opp2.setValue('short_description', '[ATF STRY0015432] No outcome');
    opp2.setValue('value', 4);
    opp2.setValue('business_impact', '');
    opp2.setValue('effort', 2);
    var opp2Id = opp2.insert();
    opp2.get(opp2Id);
    var opp2Number = String(opp2.getValue('number'));
    var expected2 = '4 ÷ 2 = 2 – no outcome data, impact not counted';
    assertEqual({ name: 'AC2 record priority', shouldbe: '2', value: String(opp2.getValue('priority')) });
    assertEqual({ name: 'AC2 record priority_reason', shouldbe: expected2, value: String(opp2.getValue('priority_reason')) });

    // AC3: CSV export ('opportunities' and 'roadmap') contains the exact same Reason wording
    var csvRows = AR.exportRows('opportunities');
    var header = csvRows[0];
    var numIdx = header.indexOf('Number');
    var reasonIdx = header.indexOf('Reason');
    assertEqual({ name: 'Opportunities CSV has Reason column', shouldbe: true, value: reasonIdx > -1 });

    var csvReason1 = '', csvReason2 = '';
    for (var i = 1; i < csvRows.length; i++) {
        if (csvRows[i][numIdx] === opp1Number) csvReason1 = csvRows[i][reasonIdx];
        if (csvRows[i][numIdx] === opp2Number) csvReason2 = csvRows[i][reasonIdx];
    }
    assertEqual({ name: 'AC3 Opportunities CSV matches dialog for opp1', shouldbe: expected1, value: csvReason1 });
    assertEqual({ name: 'AC3 Opportunities CSV matches dialog for opp2', shouldbe: expected2, value: csvReason2 });

    // S240: the roadmap export lists roadmap items, which only an assessment builds – build it for the test run first.
    require('x_enno_pivot/pivot/0.0.1/src/server/pivot/roadmap.ts').generate(asmId);
    var rmRows = AR.exportRows('roadmap');
    var rmHeader = rmRows[0];
    var rmNumIdx = rmHeader.indexOf('Number');
    var rmReasonIdx = rmHeader.indexOf('Reason');
    var rmReason1 = '', rmReason2 = '';
    for (var j = 1; j < rmRows.length; j++) {
        if (rmRows[j][rmNumIdx] === opp1Number) rmReason1 = rmRows[j][rmReasonIdx];
        if (rmRows[j][rmNumIdx] === opp2Number) rmReason2 = rmRows[j][rmReasonIdx];
    }
    assertEqual({ name: 'AC3 Roadmap CSV matches dialog for opp1', shouldbe: expected1, value: rmReason1 });
    assertEqual({ name: 'AC3 Roadmap CSV matches dialog for opp2', shouldbe: expected2, value: rmReason2 });

    stepResult.setOutputMessage('STRY0015432 plain-words priority reason tests passed (pure, record, CSV export).');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
