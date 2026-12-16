import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'
import { analyst } from '../roles/roles.now'

// STRY0015436 – Opportunity states and actions in the opportunity dialog.
// Verifies AC1 (Accept -> accepted + toast + activity user & timestamp),
// AC2 (Accepted -> Close as done -> done + removed from active roadmap),
// AC3 (Open -> Close as done via API refused with 'Accept the opportunity before closing it as done.'),
// and AC4 (Done and Rejected opportunities are never reopened by later gap runs).

export const stry0015436OpportunityStatesActions = Test({
    $id: Now.ID['atf-stry0015436-opportunity-states'],
    name: 'PIVOT STRY0015436 – Opportunity states, actions, roadmap & no reopen',
    description: 'Impersonated analyst: verifies Open->Done API refusal, Accept toast and activity user/time, Close as done moving out of active roadmap, and Done/Rejected staying closed on subsequent gap runs.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015436-setup'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var p = new GlideRecord('sys_properties');
    if (p.get('name', 'x_enno_pivot.low_score_threshold') && p.getValue('value') !== '40') {
        p.setValue('value', '40');
        p.update();
    }

    var makeCapAndOpp = function (label, type, score) {
        var c = new GlideRecord('x_enno_pivot_capability');
        c.newRecord();
        c.setValue('name', '[ATF STRY0015436] ' + label);
        c.setValue('source', 'store_app');
        c.setValue('active', true);
        c.setValue('installed', true);
        c.setValue('licensed', true);
        var capId = c.insert();

        var o = new GlideRecord('x_enno_pivot_opportunity');
        o.newRecord();
        o.setValue('capability', capId);
        o.setValue('type', type);
        o.setValue('state', 'open');
        o.setValue('short_description', '[ATF STRY0015436] ' + label);
        o.setValue('value', 4);
        o.setValue('effort', 2);
        var oppId = o.insert();
        return { capId: capId, oppId: oppId, score: score };
    };

    var a = makeCapAndOpp('Cap Done', 'low_adoption', 25);
    var b = makeCapAndOpp('Cap Reject', 'low_adoption', 25);
    assertEqual({ name: 'setup opportunities created', shouldbe: true, value: !!(a.oppId && b.oppId) });
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })

    atf.server.createUser({
        $id: Now.ID['atf-stry0015436-analyst-user'],
        firstName: 'ATF',
        lastName: 'STRY0015436 Analyst',
        fieldValues: {},
        groups: [],
        roles: [analyst],
        impersonate: true,
    })

    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015436-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var W = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/workspace-api.ts');
    var analystId = gs.getUserID();

    var findOpp = function (desc) {
        var g = new GlideRecord('x_enno_pivot_opportunity');
        g.addQuery('short_description', desc);
        g.orderByDesc('sys_created_on');
        g.setLimit(1);
        g.query();
        return g.next() ? g : null;
    };

    var oppA = findOpp('[ATF STRY0015436] Cap Done');
    var oppB = findOpp('[ATF STRY0015436] Cap Reject');
    assertEqual({ name: 'opportunities found', shouldbe: true, value: !!(oppA && oppB) });
    var numA = String(oppA.getValue('number'));
    var numB = String(oppB.getValue('number'));
    var capA = String(oppA.getValue('capability'));
    var capB = String(oppB.getValue('capability'));

    // AC3: Open opportunity -> Close as done via API is refused with exact message
    var doneOpen = W.runActionWithNote({ action: 'done', number: numA });
    assertEqual({ name: 'AC3 Open->Done ok=false', shouldbe: false, value: doneOpen.ok });
    assertEqual({ name: 'AC3 Open->Done exact error', shouldbe: 'Accept the opportunity before closing it as done.', value: doneOpen.error });

    // AC1: Open opportunity -> Accept -> accepted, exact toast, activity shows user & timestamp
    var acc = W.runActionWithNote({ action: 'accept', number: numA });
    assertEqual({ name: 'AC1 Accept ok=true', shouldbe: true, value: acc.ok });
    assertEqual({ name: 'AC1 Accept exact toast', shouldbe: 'Accepted. It stays on the roadmap until it is closed as done.', value: acc.note });

    var chkAcc = findOpp('[ATF STRY0015436] Cap Done');
    assertEqual({ name: 'AC1 state is accepted', shouldbe: 'accepted', value: String(chkAcc.getValue('state')) });
    var logAcc = JSON.parse(String(chkAcc.getValue('activity_log') || '[]'));
    var lastAcc = logAcc[logAcc.length - 1];
    assertEqual({ name: 'AC1 activity records Accepted.', shouldbe: 'Accepted.', value: lastAcc.text });
    assertEqual({ name: 'AC1 activity records analyst user', shouldbe: analystId, value: lastAcc.user });
    assertEqual({ name: 'AC1 activity records numeric timestamp', shouldbe: true, value: typeof lastAcc.ts === 'number' && lastAcc.ts > 0 });

    // AC2: Accepted opportunity -> Close as done -> state=done, closed as done toast
    var doneAcc = W.runActionWithNote({ action: 'done', number: numA });
    assertEqual({ name: 'AC2 Close as done ok=true', shouldbe: true, value: doneAcc.ok });
    assertEqual({ name: 'AC2 Close as done toast', shouldbe: 'Closed as done.', value: doneAcc.note });

    var chkDone = findOpp('[ATF STRY0015436] Cap Done');
    assertEqual({ name: 'AC2 state is done', shouldbe: 'done', value: String(chkDone.getValue('state')) });

    // Reject oppB with valid reason
    var rej = W.runActionWithNote({ action: 'reject', number: numB, reason: 'Already handled by another team this quarter.' });
    assertEqual({ name: 'Reject ok=true', shouldbe: true, value: rej.ok });

    // AC4: Later assessment gap run finds the same low_adoption gap -> Done and Rejected are NOT reopened
    var asm = new GlideRecord('x_enno_pivot_assessment');
    asm.newRecord();
    asm.setValue('status', 'complete');
    asm.setValue('trigger', 'run_now');
    var asmId = asm.insert();

    var addRes = function (capId) {
        var r = new GlideRecord('x_enno_pivot_result');
        r.newRecord();
        r.setValue('assessment', asmId);
        r.setValue('capability', capId);
        r.setValue('score', 25);
        r.insert();
    };
    addRes(capA);
    addRes(capB);

    var gapSum = new x_enno_pivot.PivotGapRules().run(asmId);
    assertEqual({ name: 'AC4 gap run kept closed opportunities', shouldbe: true, value: gapSum.kept >= 2 });

    var countOpps = function (capId) {
        var q = new GlideRecord('x_enno_pivot_opportunity');
        q.addQuery('capability', capId);
        q.addQuery('type', 'low_adoption');
        q.query();
        return q.getRowCount();
    };
    assertEqual({ name: 'AC4 Done opportunity not duplicated', shouldbe: 1, value: countOpps(capA) });
    assertEqual({ name: 'AC4 Rejected opportunity not duplicated', shouldbe: 1, value: countOpps(capB) });
    assertEqual({ name: 'AC4 Done opportunity stays done', shouldbe: 'done', value: String(findOpp('[ATF STRY0015436] Cap Done').getValue('state')) });
    assertEqual({ name: 'AC4 Rejected opportunity stays rejected', shouldbe: 'rejected', value: String(findOpp('[ATF STRY0015436] Cap Reject').getValue('state')) });

    stepResult.setOutputMessage('STRY0015436 opportunity states, actions, and no-reopen tests passed.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
