import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

// STRY0015419 – Suppress Low adoption for low volume.
// Verifies AC1 (no Low adoption opportunity when Low volume expected is ticked) and
// AC2 (assessment log records 'Low adoption skipped: low volume expected' for that capability).

export const stry0015419LowVolumeSuppression = Test({
    $id: Now.ID['atf-stry0015419-low-volume'],
    name: 'PIVOT STRY0015419 – Suppress Low adoption for low volume expected',
    description: 'Verifies that a capability scoring 25 with Low volume expected ticked on its active outcome produces no Low adoption opportunity and logs "Low adoption skipped: low volume expected" in the assessment log.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015419-low-volume-step'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var R = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/rules.ts');

    // Pure rule checks
    var cap25 = { name: 'LV Cap', licensed: true, installed: true, score: 25, utilization: 80, purchased: 10, allocated: 8 };
    var L = { utilization: 60, lowScore: 40, highUsage: 70 };
    var evSkip = R.evaluateGaps(cap25, [{ kpi: 'Specialty KPI', status: 'on_target', active: true, important: false, lowVolume: true, current: 5, target: 5 }], L);
    assertEqual({ name: 'pure: score 25 + lowVolume=true -> 0 gaps', shouldbe: 0, value: evSkip.gaps.length });
    assertEqual({ name: 'pure: note says Low adoption skipped: low volume expected', shouldbe: 'Low adoption skipped: low volume expected', value: evSkip.notes[0] });

    var evInactive = R.evaluateGaps(cap25, [{ kpi: 'Retired KPI', status: 'on_target', active: false, important: false, lowVolume: true, current: 5, target: 5 }], L);
    assertEqual({ name: 'pure: inactive outcome lowVolume=true does NOT suppress', shouldbe: 'low_adoption', value: evInactive.gaps.length ? evInactive.gaps[0].type : '' });

    // Ensure low_score_threshold is 40 (rolled back by ATF)
    var p = new GlideRecord('sys_properties');
    if (p.get('name', 'x_enno_pivot.low_score_threshold') && p.getValue('value') !== '40') {
        p.setValue('value', '40');
        p.update();
    }

    // End-to-end PivotGapRules.run(asmId)
    var asm = new GlideRecord('x_enno_pivot_assessment');
    asm.initialize();
    asm.setValue('status', 'complete');
    asm.setValue('trigger', 'run_now');
    var asmId = asm.insert();

    var makeFixture = function (label, lowVol) {
        var c = new GlideRecord('x_enno_pivot_capability');
        c.initialize();
        c.setValue('name', '[ATF STRY0015419] ' + label);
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
        r.setValue('score', 25);
        r.setValue('utilization', 80);
        r.insert();

        var o = new GlideRecord('x_enno_pivot_business_outcome');
        o.initialize();
        o.setValue('capability', capId);
        o.setValue('objective', 'Low volume specialty workflow');
        o.setValue('kpi', 'Completion rate');
        o.setValue('direction', 'higher_better');
        o.setValue('measurement_type', 'manual');
        o.setValue('target', 80);
        o.setValue('current_value', 85);
        o.setValue('status', 'on_target');
        o.setValue('low_volume_expected', lowVol);
        o.setValue('active', true);
        o.insert();

        return capId;
    };

    var lvCapId = makeFixture('Low Volume Cap', true);
    var normalCapId = makeFixture('Normal Low Cap', false);

    new x_enno_pivot.PivotGapRules().run(asmId);

    var countLowAdoption = function (capId) {
        var op = new GlideRecord('x_enno_pivot_opportunity');
        op.addQuery('capability', capId);
        op.addQuery('type', 'low_adoption');
        op.query();
        return op.getRowCount();
    };

    assertEqual({ name: 'AC1: low_volume_expected=true creates 0 low_adoption opportunities', shouldbe: 0, value: countLowAdoption(lvCapId) });
    assertEqual({ name: 'Control: low_volume_expected=false creates 1 low_adoption opportunity', shouldbe: 1, value: countLowAdoption(normalCapId) });

    // AC2: Verify assessment log contains 'Low adoption skipped: low volume expected' for lvCap
    asm.get(asmId);
    var logEntries = JSON.parse(String(asm.getValue('log') || '[]'));
    var foundLog = false;
    for (var i = 0; i < logEntries.length; i++) {
        var msg = String(logEntries[i].message || '');
        if (msg.indexOf('[ATF STRY0015419] Low Volume Cap') > -1 && msg.indexOf('Low adoption skipped: low volume expected') > -1) {
            foundLog = true;
            break;
        }
    }
    assertEqual({ name: 'AC2: assessment log records Low adoption skipped: low volume expected', shouldbe: true, value: foundLog });

    stepResult.setOutputMessage('STRY0015419 low volume suppression and assessment log tests passed.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
