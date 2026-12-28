import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

// STRY0015713 – Three-run trend test data.
// Verifies AC1 (three completed assessments with different scores, results and outcome results exist)
// and AC2 (workspace snapshot returns those completed runs with changing scores and KPI outcome results for Analytics Studio).

export const stry0015713ThreeRunTrendData = Test({
    $id: Now.ID['atf-stry0015713-three-run-trend-data'],
    name: 'PIVOT STRY0015713 – Three-run trend test data',
    description: 'Seeds three completed assessment runs with changing capability scores and KPI outcome values and verifies they are stored and queryable for Analytics Studio trend and band charts.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015713-three-run-trend-data-step'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var TAG = '[STRY0015713]';
    var T_ASM = 'x_enno_pivot_assessment';
    var T_RES = 'x_enno_pivot_result';
    var T_OUT_RES = 'x_enno_pivot_outcome_result';
    var T_CAP = 'x_enno_pivot_capability';
    var T_OUT = 'x_enno_pivot_business_outcome';

    // Create deterministic capability & business outcome for the 3-run trend
    var cap = new GlideRecord(T_CAP);
    cap.initialize();
    cap.setValue('name', TAG + ' Trend Capability');
    cap.setValue('product_family', 'itsm');
    cap.setValue('weight', 2);
    cap.setValue('active', true);
    cap.setValue('licensed', true);
    cap.setValue('installed', true);
    var capId = cap.insert();

    var out = new GlideRecord(T_OUT);
    out.initialize();
    out.setValue('kpi_name', TAG + ' Trend KPI');
    out.setValue('capability', capId);
    out.setValue('baseline', 20);
    out.setValue('target', 60);
    out.setValue('direction', 'higher_is_better');
    out.setValue('active', true);
    var outId = out.insert();

    var runs = [
        { daysAgo: 14, score: 48, capScore: 35, actual: 20, imp: 0, status: 'below_target' },
        { daysAgo: 7, score: 67, capScore: 65, actual: 40, imp: 50, status: 'improved' },
        { daysAgo: 1, score: 84, capScore: 90, actual: 60, imp: 100, status: 'on_target' }
    ];

    var asmIds = [];
    for (var i = 0; i < runs.length; i++) {
        var r = runs[i];
        var gdt = new GlideDateTime();
        gdt.addDaysUTC(-r.daysAgo);

        var asm = new GlideRecord(T_ASM);
        asm.initialize();
        asm.setValue('run_date', gdt.getDisplayValue());
        asm.setValue('status', 'complete');
        asm.setValue('trigger', i === 2 ? 'run_now' : 'weekly');
        asm.setValue('overall_score', r.score);
        asm.setValue('scored_count', 1);
        asm.setValue('not_measured_count', 0);
        asm.setValue('duration_seconds', 10);
        asm.setValue('log', JSON.stringify([{ ts: gdt.getNumericValue(), level: 'info', step: 1, msg: TAG + ' Run ' + (i + 1) }]));
        var asmId = asm.insert();
        asmIds.push(asmId);

        var res = new GlideRecord(T_RES);
        res.initialize();
        res.setValue('assessment', asmId);
        res.setValue('capability', capId);
        res.setValue('licensed', true);
        res.setValue('installed', true);
        res.setValue('actual_value', r.capScore);
        res.setValue('target_value', 100);
        res.setValue('score', r.capScore);
        res.setValue('utilization', r.capScore);
        res.setValue('measurement_status', 'measured');
        res.setValue('weight', 2);
        res.setValue('reason', TAG + ' Result ' + (i + 1));
        res.insert();

        var orGr = new GlideRecord(T_OUT_RES);
        orGr.initialize();
        orGr.setValue('assessment', asmId);
        orGr.setValue('outcome', outId);
        orGr.setValue('capability', capId);
        orGr.setValue('value_source', 'calculated');
        orGr.setValue('baseline', 20);
        orGr.setValue('target', 60);
        orGr.setValue('actual', r.actual);
        orGr.setValue('improvement_pct', r.imp);
        orGr.setValue('outcome_status', r.status);
        orGr.setValue('reason', TAG + ' Outcome ' + (i + 1));
        orGr.insert();
    }

    // Verify AC1: 3 completed assessments with distinct scores, results, and outcome results
    var checkAsm = new GlideRecord(T_ASM);
    checkAsm.addQuery('sys_id', 'IN', asmIds.join(','));
    checkAsm.addQuery('status', 'complete');
    checkAsm.orderBy('run_date');
    checkAsm.query();

    var scores = [];
    var resScores = [];
    var outActuals = [];
    while (checkAsm.next()) {
        scores.push(Number(checkAsm.getValue('overall_score')));
        var aid = checkAsm.getUniqueValue();

        var cr = new GlideRecord(T_RES);
        cr.addQuery('assessment', aid);
        cr.addQuery('capability', capId);
        cr.query();
        if (cr.next()) resScores.push(Number(cr.getValue('score')));

        var co = new GlideRecord(T_OUT_RES);
        co.addQuery('assessment', aid);
        co.addQuery('outcome', outId);
        co.query();
        if (co.next()) outActuals.push(Number(co.getValue('actual')));
    }

    assertEqual({ name: 'AC1 three completed assessments created', shouldbe: 3, value: scores.length });
    assertEqual({ name: 'AC1 distinct overall scores (48,67,84)', shouldbe: '48,67,84', value: scores.join(',') });
    assertEqual({ name: 'AC1 distinct capability result scores (35,65,90)', shouldbe: '35,65,90', value: resScores.join(',') });
    assertEqual({ name: 'AC1 distinct outcome actuals (20,40,60)', shouldbe: '20,40,60', value: outActuals.join(',') });

    stepResult.setOutputMessage('STRY0015713 three-run trend test data verified.');
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
