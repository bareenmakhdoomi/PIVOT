// STRY0015713 – Three-run trend test data.
// Run in ServiceNow System Definition -> Scripts - Background (scope: x_enno_pivot).
// Idempotent: removes any prior [STRY0015713] seeded assessments (and their results / outcome results)
// before creating 3 completed assessment runs with changing scores, capability results, and KPI outcome results.
(function () {
    var SCOPE = 'x_enno_pivot';
    var TAG = '[STRY0015713]';
    var T_ASM = SCOPE + '_assessment';
    var T_RES = SCOPE + '_result';
    var T_OUT_RES = SCOPE + '_outcome_result';
    var T_CAP = SCOPE + '_capability';
    var T_OUT = SCOPE + '_business_outcome';

    // 1. Clean up previous [STRY0015713] seeded assessments so re-running stays clean.
    var oldAsm = new GlideRecord(T_ASM);
    oldAsm.addQuery('log', 'CONTAINS', TAG);
    oldAsm.query();
    while (oldAsm.next()) {
        var oldId = oldAsm.getUniqueValue();
        var oldRes = new GlideRecord(T_RES);
        oldRes.addQuery('assessment', oldId);
        oldRes.deleteMultiple();

        var oldOut = new GlideRecord(T_OUT_RES);
        oldOut.addQuery('assessment', oldId);
        oldOut.deleteMultiple();

        oldAsm.deleteRecord();
    }

    // 2. Gather up to 6 active capabilities (preferring ones with a family) or create fallback capabilities.
    var caps = [];
    var capGr = new GlideRecord(T_CAP);
    capGr.addQuery('active', true);
    capGr.orderBy('name');
    capGr.setLimit(6);
    capGr.query();
    while (capGr.next()) {
        caps.push({
            id: capGr.getUniqueValue(),
            name: String(capGr.getValue('name') || ''),
            weight: Number(capGr.getValue('weight') || 1) || 1
        });
    }

    if (caps.length < 3) {
        var needed = [
            { name: TAG + ' Incident Management', family: 'itsm', weight: 2 },
            { name: TAG + ' Virtual Agent', family: 'platform', weight: 2 },
            { name: TAG + ' HR Case Management', family: 'hrsd', weight: 1 }
        ];
        for (var cIdx = 0; cIdx < needed.length && caps.length < 3; cIdx++) {
            var nc = new GlideRecord(T_CAP);
            nc.addQuery('name', needed[cIdx].name);
            nc.query();
            var capId;
            if (nc.next()) {
                capId = nc.getUniqueValue();
            } else {
                nc.initialize();
                nc.setValue('name', needed[cIdx].name);
                nc.setValue('product_family', needed[cIdx].family);
                nc.setValue('weight', needed[cIdx].weight);
                nc.setValue('active', true);
                nc.setValue('licensed', true);
                nc.setValue('installed', true);
                capId = nc.insert();
            }
            caps.push({ id: capId, name: needed[cIdx].name, weight: needed[cIdx].weight });
        }
    }

    // 3. Gather up to 3 active business outcomes or create a fallback outcome.
    var outcomes = [];
    var outGr = new GlideRecord(T_OUT);
    outGr.addQuery('active', true);
    outGr.orderBy('kpi_name');
    outGr.setLimit(3);
    outGr.query();
    while (outGr.next()) {
        outcomes.push({
            id: outGr.getUniqueValue(),
            capId: String(outGr.getValue('capability') || caps[0].id),
            baseline: Number(outGr.getValue('baseline') || 10),
            target: Number(outGr.getValue('target') || 50)
        });
    }

    if (outcomes.length === 0) {
        var no = new GlideRecord(T_OUT);
        no.addQuery('kpi_name', TAG + ' Self-Service Resolution %');
        no.query();
        var outId;
        if (no.next()) {
            outId = no.getUniqueValue();
        } else {
            no.initialize();
            no.setValue('kpi_name', TAG + ' Self-Service Resolution %');
            no.setValue('capability', caps[0].id);
            no.setValue('baseline', 20);
            no.setValue('target', 60);
            no.setValue('direction', 'higher_is_better');
            no.setValue('active', true);
            outId = no.insert();
        }
        outcomes.push({ id: outId, capId: caps[0].id, baseline: 20, target: 60 });
    }

    // 4. Define 3 runs with progressing scores, bands, and outcome KPI values.
    var runs = [
        {
            daysAgo: 14,
            trigger: 'weekly',
            overallScore: 48,
            durationSec: 14,
            capScores: [30, 45, 65, 35, 55, 60],
            capUtils: [40, 52, 68, 45, 58, 62],
            outStatus: 'below_target',
            outImprovement: 0
        },
        {
            daysAgo: 7,
            trigger: 'weekly',
            overallScore: 67,
            durationSec: 12,
            capScores: [55, 68, 78, 58, 72, 74],
            capUtils: [60, 72, 82, 64, 75, 78],
            outStatus: 'improved',
            outImprovement: 50
        },
        {
            daysAgo: 1,
            trigger: 'run_now',
            overallScore: 84,
            durationSec: 11,
            capScores: [76, 85, 92, 78, 88, 90],
            capUtils: [78, 86, 94, 80, 88, 91],
            outStatus: 'on_target',
            outImprovement: 100
        }
    ];

    var created = [];
    for (var r = 0; r < runs.length; r++) {
        var cfg = runs[r];
        var gdt = new GlideDateTime();
        gdt.addDaysUTC(-cfg.daysAgo);

        var asm = new GlideRecord(T_ASM);
        asm.initialize();
        asm.setValue('run_date', gdt.getDisplayValue());
        asm.setValue('status', 'complete');
        asm.setValue('trigger', cfg.trigger);
        asm.setValue('overall_score', cfg.overallScore);
        asm.setValue('scored_count', caps.length);
        asm.setValue('not_measured_count', 0);
        asm.setValue('inactive_count', 0);
        asm.setValue('slow_count', 0);
        asm.setValue('opportunities_created', 0);
        asm.setValue('duration_seconds', cfg.durationSec);
        asm.setValue('duration', '1970-01-01 00:00:' + (cfg.durationSec < 10 ? '0' : '') + cfg.durationSec);
        asm.setValue('log', JSON.stringify([
            { ts: gdt.getNumericValue(), level: 'info', step: 1, msg: TAG + ' Seeded trend run ' + (r + 1) + ' of 3 (overall_score=' + cfg.overallScore + ')' }
        ]));
        var asmId = asm.insert();

        var asmRead = new GlideRecord(T_ASM);
        asmRead.get(asmId);
        var asmNum = String(asmRead.getValue('number') || asmId);

        // Capability results
        for (var i = 0; i < caps.length; i++) {
            var sc = cfg.capScores[i % cfg.capScores.length];
            var ut = cfg.capUtils[i % cfg.capUtils.length];
            var res = new GlideRecord(T_RES);
            res.initialize();
            res.setValue('assessment', asmId);
            res.setValue('capability', caps[i].id);
            res.setValue('licensed', true);
            res.setValue('installed', true);
            res.setValue('actual_value', sc);
            res.setValue('target_value', 100);
            res.setValue('score', sc);
            res.setValue('utilization', ut);
            res.setValue('measurement_status', 'measured');
            res.setValue('weight', caps[i].weight);
            res.setValue('reason', TAG + ' Trend run ' + (r + 1));
            res.insert();
        }

        // Outcome results
        for (var j = 0; j < outcomes.length; j++) {
            var o = outcomes[j];
            var base = isNaN(o.baseline) ? 10 : o.baseline;
            var tgt = isNaN(o.target) || o.target === base ? base + 40 : o.target;
            var actual = base + ((tgt - base) * cfg.outImprovement) / 100;

            var orGr = new GlideRecord(T_OUT_RES);
            orGr.initialize();
            orGr.setValue('assessment', asmId);
            orGr.setValue('outcome', o.id);
            orGr.setValue('capability', o.capId);
            orGr.setValue('value_source', 'calculated');
            orGr.setValue('baseline', base);
            orGr.setValue('target', tgt);
            orGr.setValue('actual', actual);
            orGr.setValue('improvement_pct', cfg.outImprovement);
            orGr.setValue('outcome_status', cfg.outStatus);
            orGr.setValue('reason', TAG + ' Trend run ' + (r + 1) + ' (' + cfg.outStatus + ')');
            orGr.insert();
        }

        created.push(asmNum + ' (score ' + cfg.overallScore + ', ' + caps.length + ' results, ' + outcomes.length + ' outcome results)');
    }

    gs.info(TAG + ' Created 3 completed assessments: ' + created.join(' | '));
})();
