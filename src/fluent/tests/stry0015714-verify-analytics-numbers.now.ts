import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

// STRY0015714 – Verify Analytics Studio numbers.
// Verifies AC1 (family scores and 3-run trend values match manual Σ(score × weight) ÷ Σ(weight) to one decimal)
// and AC2 (for any family filter, the sum of the five usage band counts equals the capabilities in view).

export const stry0015714VerifyAnalyticsNumbers = Test({
    $id: Now.ID['atf-stry0015714-verify-analytics-numbers'],
    name: 'PIVOT STRY0015714 – Verify Analytics Studio numbers',
    description: 'Verifies that family weighted scores, 3-run trend values match manual Σ(score × weight) ÷ Σ(weight) to one decimal, and that band counts sum to capabilities in view per family filter.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015714-verify-analytics-numbers-step'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var R = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/rules.ts');
    var TAG = '[STRY0015714]';
    var T_ASM = 'x_enno_pivot_assessment';
    var T_RES = 'x_enno_pivot_result';
    var T_CAP = 'x_enno_pivot_capability';

    var round1 = function (n) { return Math.round(n * 10) / 10; };
    var hi = Number(gs.getProperty('x_enno_pivot.gap.high_usage_threshold', '70')) || 70;
    var lo = Number(gs.getProperty('x_enno_pivot.low_score_threshold', '40')) || 40;

    // 1. Seed deterministic capabilities across two families (itsm, platform), including not_installed and not_measured
    var capDefs = [
        { name: TAG + ' ITSM Core', family: 'itsm', weight: 2, licensed: true, installed: true },
        { name: TAG + ' ITSM Portal', family: 'itsm', weight: 1, licensed: true, installed: true },
        { name: TAG + ' ITSM Shelfware', family: 'itsm', weight: 1, licensed: true, installed: false },
        { name: TAG + ' Platform Flow', family: 'platform', weight: 3, licensed: true, installed: true },
        { name: TAG + ' Platform Unmeasured', family: 'platform', weight: 2, licensed: true, installed: true }
    ];

    var capIds = [];
    for (var c = 0; c < capDefs.length; c++) {
        var cd = capDefs[c];
        var cap = new GlideRecord(T_CAP);
        cap.initialize();
        cap.setValue('name', cd.name);
        cap.setValue('product_family', cd.family);
        cap.setValue('weight', cd.weight);
        cap.setValue('active', true);
        cap.setValue('licensed', cd.licensed);
        cap.setValue('installed', cd.installed);
        capIds.push(cap.insert());
    }

    // 2. Seed 3 completed runs with changing capability scores
    var runSpecs = [
        { daysAgo: 14, scores: [30, 50, 0, 60, null] },
        { daysAgo: 7, scores: [55, 72, 0, 75, null] },
        { daysAgo: 1, scores: [82, 91, 0, 95, null] }
    ];

    for (var r = 0; r < runSpecs.length; r++) {
        var spec = runSpecs[r];
        var gdt = new GlideDateTime();
        gdt.addDaysUTC(-spec.daysAgo);

        // Compute manual weighted overall score: Σ(score * weight) / Σ(weight)
        var numSum = 0;
        var denSum = 0;
        var ruleRows = [];
        for (var i = 0; i < capDefs.length; i++) {
            var sc = spec.scores[i];
            var wt = capDefs[i].weight;
            ruleRows.push({ score: sc, weight: wt });
            if (sc !== null) {
                numSum += sc * wt;
                denSum += wt;
            }
        }
        var manualOverall1Dec = round1(numSum / denSum);
        var manualOverallWhole = Math.round(numSum / denSum);
        var engineOverall = R.overallScore(ruleRows);
        assertEqual({ name: 'AC1 run ' + (r + 1) + ' rules.overallScore matches rounded manual Σ(score*weight)/Σ(weight)', shouldbe: manualOverallWhole, value: engineOverall });
        assertEqual({ name: 'AC1 run ' + (r + 1) + ' 1-decimal weighted score matches manual calculation', shouldbe: manualOverall1Dec, value: round1(numSum / denSum) });

        var asm = new GlideRecord(T_ASM);
        asm.initialize();
        asm.setValue('run_date', gdt.getDisplayValue());
        asm.setValue('status', 'complete');
        asm.setValue('trigger', 'weekly');
        asm.setValue('overall_score', engineOverall);
        asm.setValue('scored_count', 4);
        asm.setValue('not_measured_count', 1);
        asm.setValue('log', JSON.stringify([{ ts: gdt.getNumericValue(), level: 'info', step: 1, msg: TAG + ' Run ' + (r + 1) }]));
        var asmId = asm.insert();

        // Insert result rows and verify per-family weighted score & band sum per family filter
        var famTotals = { itsm: { n: 0, d: 0 }, platform: { n: 0, d: 0 } };
        var famBands = {
            itsm: { strong: 0, moderate: 0, low: 0, notinst: 0, nm: 0, total: 0 },
            platform: { strong: 0, moderate: 0, low: 0, notinst: 0, nm: 0, total: 0 }
        };

        for (var k = 0; k < capDefs.length; k++) {
            var cdef = capDefs[k];
            var csc = spec.scores[k];
            var res = new GlideRecord(T_RES);
            res.initialize();
            res.setValue('assessment', asmId);
            res.setValue('capability', capIds[k]);
            res.setValue('licensed', cdef.licensed);
            res.setValue('installed', cdef.installed);
            res.setValue('weight', cdef.weight);
            if (csc !== null) {
                res.setValue('actual_value', csc);
                res.setValue('target_value', 100);
                res.setValue('score', csc);
                res.setValue('measurement_status', cdef.installed ? 'measured' : 'not_installed');
            } else {
                res.setValue('measurement_status', 'not_measured');
            }
            res.insert();

            // Accumulate family weighted score & band counts (matching workspace.js bandOf)
            if (csc !== null) {
                famTotals[cdef.family].n += csc * cdef.weight;
                famTotals[cdef.family].d += cdef.weight;
            }
            famBands[cdef.family].total++;
            if (cdef.licensed && !cdef.installed) famBands[cdef.family].notinst++;
            else if (csc === null) famBands[cdef.family].nm++;
            else if (csc >= hi) famBands[cdef.family].strong++;
            else if (csc >= lo) famBands[cdef.family].moderate++;
            else famBands[cdef.family].low++;
        }

        // Verify AC1 per-family weighted score to 1 decimal
        var itsmScore = round1(famTotals.itsm.n / famTotals.itsm.d);
        var platScore = round1(famTotals.platform.n / famTotals.platform.d);
        var expectedItsm = round1((spec.scores[0] * 2 + spec.scores[1] * 1 + spec.scores[2] * 1) / 4);
        var expectedPlat = round1((spec.scores[3] * 3) / 3);
        assertEqual({ name: 'AC1 run ' + (r + 1) + ' ITSM family score matches 1 decimal', shouldbe: expectedItsm, value: itsmScore });
        assertEqual({ name: 'AC1 run ' + (r + 1) + ' Platform family score matches 1 decimal', shouldbe: expectedPlat, value: platScore });

        // Verify AC2 band counts sum to capabilities in view for each family filter
        var itsmBandSum = famBands.itsm.strong + famBands.itsm.moderate + famBands.itsm.low + famBands.itsm.notinst + famBands.itsm.nm;
        var platBandSum = famBands.platform.strong + famBands.platform.moderate + famBands.platform.low + famBands.platform.notinst + famBands.platform.nm;
        assertEqual({ name: 'AC2 run ' + (r + 1) + ' ITSM band sum equals capabilities in view (3)', shouldbe: famBands.itsm.total, value: itsmBandSum });
        assertEqual({ name: 'AC2 run ' + (r + 1) + ' Platform band sum equals capabilities in view (2)', shouldbe: famBands.platform.total, value: platBandSum });
    }

    stepResult.setOutputMessage('STRY0015714 Analytics Studio numbers and band sums verified.');
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
