import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'
import { viewer } from '../roles/roles.now'

// Sprint 6 (epic "AI Features (Now Assist & Virtual Agent)") – Bareen's stories:
// STRY0015590–5594 (PIV-055 Explain this finding) and STRY0015608, 5609, 5613–5615 (PIV-059 Ask PIVOT).
// The AI answer itself depends on the Now Assist provider, so the checks accept either a checked AI answer or the
// agreed fallback message; every rule PIVOT itself enforces (facts, word limit, numbers, roles, intents) is asserted.

export const sprint6ExplainFinding = Test({
    $id: Now.ID['atf-s6-bareen-explain'],
    name: 'PIVOT Sprint 6 – Explain this finding (STRY0015590–5594)',
    description: 'Facts tool for an opportunity, the three-part explanation under 120 words with numbers from the record (or "Explanation not available right now"), the Now Assist panel asking which opportunity, the AI note label, and nothing written when the explanation is only shown.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-s6-bareen-explain-step'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var AI = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/ai.ts');
    var p = new GlideRecord('sys_properties');
    if (p.get('name', 'x_enno_pivot.ai_enabled') && p.getValue('value') !== 'true') { p.setValue('value', 'true'); p.update(); } // rolled back by ATF

    var o = new GlideRecord('x_enno_pivot_opportunity');
    o.addQuery('state', 'IN', 'open,accepted,in_progress');
    o.addNotNullQuery('capability');
    o.addNotNullQuery('assessment');
    o.orderByDesc('priority');
    o.setLimit(1);
    o.query();
    assertEqual({ name: 'an active opportunity with a capability and a run exists', shouldbe: true, value: o.next() });
    if (!o.isValidRecord()) return false;
    var num = o.getValue('number');

    // STRY0015590 AC1 – the facts tool
    var f = AI.findingFacts(num);
    assertEqual({ name: '5590 facts returned for ' + num, shouldbe: true, value: !!f });
    assertEqual({ name: '5590 capability', shouldbe: o.capability.name + '', value: f.capability });
    assertEqual({ name: '5590 finding type present', shouldbe: true, value: !!f.findingType });
    assertEqual({ name: '5590 counts object present', shouldbe: true, value: !!f.counts && 'licencesPurchased' in f.counts && 'usageActual' in f.counts });
    assertEqual({ name: '5590 priority = record priority', shouldbe: parseFloat(o.getValue('priority') || '0'), value: f.priority === null ? 0 : f.priority });
    assertEqual({ name: '5590 horizon is Now, Next or Later', shouldbe: true, value: ['Now', 'Next', 'Later'].indexOf(f.horizon) > -1 });
    assertEqual({ name: '5590 run named', shouldbe: o.assessment.number + '', value: f.run });
    assertEqual({ name: '5590 value, impact, effort, owner and source table keys', shouldbe: true, value: 'value' in f && 'impact' in f && 'effort' in f && 'owner' in f && 'sourceTable' in f && 'product' in f });
    // STRY0015590 AC2 – unknown opportunity: nothing returned
    assertEqual({ name: '5590 unknown opportunity returns nothing', shouldbe: null, value: AI.findingFacts('PVO9999999') });

    // STRY0015591 / 5592 – three parts under 120 words, numbers from the record, or the agreed failure message
    var before = String(o.getValue('activity_log') || '');
    var r = AI.explain(num, 'test');
    if (r.ok) {
        assertEqual({ name: '5591 What, Why it matters, Suggested next step', shouldbe: true, value: !!(r.what && r.why && r.next) && r.text.indexOf('What: ') === 0 && r.text.indexOf('Why it matters: ') > -1 && r.text.indexOf('Suggested next step: ') > -1 });
        var words = (r.what + ' ' + r.why + ' ' + r.next).split(/\\s+/).length;
        assertEqual({ name: '5591 under 120 words (' + words + ')', shouldbe: true, value: words < 120 });
        if (r.source === 'now_assist') assertEqual({ name: '5591 AC2 every number is in the record', shouldbe: true, value: AI.numbersMatch(r.what + ' ' + r.why + ' ' + r.next, r.facts, [30]).ok });
        if (f.stale) assertEqual({ name: '5591 AC3 old data is mentioned', shouldbe: true, value: /out of date|old|stale/i.test(r.why) });
        assertEqual({ name: '5592 labelled AI block', shouldbe: true, value: !!r.label && !!r.footer });
    } else {
        assertEqual({ name: '5592 AC2 failure message', shouldbe: true, value: r.error === 'Explanation not available right now' || r.error === 'AI is not set up on this instance' });
    }
    // STRY0015594 AC2 – showing an explanation writes nothing to the record
    var after = new GlideRecord('x_enno_pivot_opportunity'); after.get(o.getUniqueValue());
    assertEqual({ name: '5594 AC2 activity unchanged after Explain', shouldbe: before, value: String(after.getValue('activity_log') || '') });
    // STRY0015594 AC1 – the note keeps the AI label
    var note = AI.noteText('Now Assist · PIVOT', 'What: x');
    assertEqual({ name: '5594 note starts with the AI label', shouldbe: 0, value: note.indexOf('[Now Assist · PIVOT]') });

    // STRY0015593 – Now Assist panel
    var none = AI.explainForPanel('incident', '', 'explain this finding');
    assertEqual({ name: '5593 AC2 not on a PIVOT record: asks which opportunity', shouldbe: 'Which opportunity do you mean? Open it, or give its number (PVO…).', value: none.error });
    var onRec = AI.explainForPanel('x_enno_pivot_opportunity', o.getUniqueValue(), 'explain this finding');
    assertEqual({ name: '5593 AC1 on the opportunity: the same skill runs', shouldbe: true, value: onRec.ok ? onRec.text.indexOf('What: ') === 0 : (onRec.error === 'Explanation not available right now' || onRec.error === 'AI is not set up on this instance') });

    stepResult.setOutputMessage('Explain this finding: facts, format, panel and note rules pass (' + (r.ok ? 'answer source ' + r.source : 'AI not available: ' + r.error) + ').');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})

export const sprint6AskPivot = Test({
    $id: Now.ID['atf-s6-bareen-ask'],
    name: 'PIVOT Sprint 6 – Ask PIVOT answers (STRY0015608, 5609, 5614, 5615)',
    description: 'Ask PIVOT starts for score questions and not for others, answers "how are we doing?" with the score, change, run and date, says when PIVOT does not have the information, offers six suggested questions, and is switched off with the AI setting.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-s6-bareen-ask-step'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var AI = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/ai.ts');
    var p = new GlideRecord('sys_properties');
    p.get('name', 'x_enno_pivot.ai_enabled');
    var setAi = function (v) { if (p.isValidRecord() && p.getValue('value') !== v) { p.setValue('value', v); p.update(); } };
    setAi('true');

    // STRY0015608 – the topic starts for PIVOT questions only
    assertEqual({ name: '5608 AC1 "what is our platform value score?" → Ask PIVOT (score)', shouldbe: 'score', value: AI.classify('what is our platform value score?', false).intent });
    assertEqual({ name: '5608 AC2 "reset my password" → not Ask PIVOT', shouldbe: 'unknown', value: AI.classify('reset my password', false).intent });

    // STRY0015609 – score and change, run and date
    var a = new GlideRecord('x_enno_pivot_assessment'); a.addQuery('status', 'IN', 'complete,complete_with_warnings'); a.orderByDesc('run_date'); a.setLimit(1); a.query();
    var r = AI.ask('how are we doing?', 'test');
    if (a.next()) {
        var ans = String(r.answer || '');
        assertEqual({ name: '5609 answer names the run ' + a.getValue('number'), shouldbe: true, value: ans.indexOf(a.getValue('number')) > -1 });
        var score = a.getValue('overall_score');
        assertEqual({ name: '5609 answer gives the score ' + score, shouldbe: true, value: score === '' || ans.indexOf(String(Math.round(parseFloat(score) * 10) / 10)) > -1 });
        assertEqual({ name: '5609 answer gives the change (up, down, unchanged or no earlier run)', shouldbe: true, value: /\\b(up|down|unchanged)\\b|no earlier run/.test(ans) });
        assertEqual({ name: '5609 answer gives the date', shouldbe: true, value: /\\(\\d{1,2} [A-Z][a-z]{2} \\d{4}\\)|\\d{4}-\\d{2}-\\d{2}/.test(ans) });
    }
    // STRY0015614 – a question PIVOT cannot answer
    var u = AI.ask('what will licences cost next year?', 'test');
    assertEqual({ name: '5614 says PIVOT does not have that information', shouldbe: 0, value: String(u.answer || '').indexOf('PIVOT does not have that information.') });
    assertEqual({ name: '5614 suggests what it can answer', shouldbe: true, value: String(u.answer || '').indexOf('I can answer:') > -1 });
    // STRY0015615 – six suggested questions; AI switched off
    assertEqual({ name: '5615 six suggested questions', shouldbe: 6, value: AI.SUGGESTED.length });
    setAi('false');
    var off = AI.ask('how are we doing?', 'test');
    assertEqual({ name: '5615 AC3 AI off message', shouldbe: 'AI features are switched off in Settings.', value: off.answer });
    setAi('true');
    stepResult.setOutputMessage('Ask PIVOT: intents, score answer, unknown question, suggestions and AI off pass.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})

export const sprint6AskPivotRoles = Test({
    $id: Now.ID['atf-s6-bareen-ask-roles'],
    name: 'PIVOT STRY0015613 – Ask PIVOT answers respect roles',
    description: 'A user without a PIVOT role is told they have no access and gets no data; a viewer gets the same opportunities they can read in the workspace.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-s6-bareen-ask-roles-setup'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var p = new GlideRecord('sys_properties');
    if (p.get('name', 'x_enno_pivot.ai_enabled') && p.getValue('value') !== 'true') { p.setValue('value', 'true'); p.update(); }
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
    atf.server.createUser({
        $id: Now.ID['atf-s6-bareen-norole-user'],
        firstName: 'ATF',
        lastName: 'S6 No Role',
        fieldValues: {},
        groups: [],
        roles: [],
        impersonate: true,
    })
    atf.server.runServerSideScript({
        $id: Now.ID['atf-s6-bareen-norole-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var AI = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/ai.ts');
    var r = AI.ask('which licences are we not using?', 'test');
    assertEqual({ name: '5613 AC1 no access message', shouldbe: 'You do not have access to PIVOT. Ask your PIVOT admin for a PIVOT role.', value: r.answer });
    assertEqual({ name: '5613 AC1 no data', shouldbe: 0, value: (r.items || []).length });
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
    atf.server.createUser({
        $id: Now.ID['atf-s6-bareen-viewer-user'],
        firstName: 'ATF',
        lastName: 'S6 Viewer',
        fieldValues: {},
        groups: [],
        roles: [viewer],
        impersonate: true,
    })
    atf.server.runServerSideScript({
        $id: Now.ID['atf-s6-bareen-viewer-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var AI = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/ai.ts');
    var r = AI.ask('what should we do first?', 'test');
    assertEqual({ name: '5613 AC2 viewer gets an answer', shouldbe: true, value: !r.noAccess && !!r.answer });
    var readable = {}, sec = new GlideRecordSecure('x_enno_pivot_opportunity'); sec.query();
    while (sec.next()) readable[sec.getValue('number')] = true;
    var items = r.items || [], extra = [];
    for (var i = 0; i < items.length; i++) { var n = items[i].ref || items[i].number || ''; if (n && /^PVO/.test(n) && !readable[n]) extra.push(n); }
    assertEqual({ name: '5613 AC2 only records the viewer can read', shouldbe: '', value: extra.join(', ') });
    stepResult.setOutputMessage('No-role user gets no data; viewer sees only readable opportunities (' + items.length + ' listed).');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
