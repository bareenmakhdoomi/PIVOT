import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'
import { analyst } from '../roles/roles.now'

// STRY0015441 – Notes and activity on the opportunity.
// Verifies AC1 (analyst adds a note -> saved in activity_log with user and timestamp, returned by snapshot)
// and AC2 (empty note -> returns 'Write a note first.' and saves nothing).

export const stry0015441NotesActivity = Test({
    $id: Now.ID['atf-stry0015441-notes-activity'],
    name: 'PIVOT STRY0015441 – Opportunity notes and activity history',
    description: 'Impersonated analyst: adding a note saves it to activity_log with user and timestamp; submitting an empty/whitespace note returns "Write a note first." and saves nothing.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015441-setup'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var cap = new GlideRecord('x_enno_pivot_capability');
    cap.newRecord();
    cap.setValue('name', '[ATF STRY0015441] Notes Cap');
    cap.setValue('source', 'manual');
    cap.setValue('active', true);
    var capId = cap.insert();

    var opp = new GlideRecord('x_enno_pivot_opportunity');
    opp.newRecord();
    opp.setValue('capability', capId);
    opp.setValue('type', 'low_adoption');
    opp.setValue('state', 'open');
    opp.setValue('short_description', '[ATF STRY0015441] Notes Opportunity');
    opp.setValue('value', 3);
    opp.setValue('effort', 3);
    opp.setValue('activity_log', JSON.stringify([{ ts: 1700000000000, user: 'system', text: 'Created by assessment.', note: true }]));
    var oppId = opp.insert();
    opp.get(oppId);

    outputs.opp_id = oppId;
    outputs.opp_number = String(opp.getValue('number'));
    assertEqual({ name: 'setup opportunity created', shouldbe: true, value: !!oppId });
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })

    atf.server.createUser({
        $id: Now.ID['atf-stry0015441-analyst-user'],
        firstName: 'ATF',
        lastName: 'STRY0015441 Analyst',
        fieldValues: {},
        groups: [],
        roles: [analyst],
        impersonate: true,
    })

    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015441-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var W = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/workspace-api.ts');
    var analystId = gs.getUserID();

    var opp = new GlideRecord('x_enno_pivot_opportunity');
    opp.addQuery('short_description', '[ATF STRY0015441] Notes Opportunity');
    opp.orderByDesc('sys_created_on');
    opp.setLimit(1);
    opp.query();
    assertEqual({ name: 'opportunity found', shouldbe: true, value: opp.next() });
    var oppId = opp.getUniqueValue();
    var oppNumber = String(opp.getValue('number'));

    // AC2: Empty / whitespace note returns "Write a note first." and saves nothing
    var emptyRes = W.runActionWithNote({ action: 'note', number: oppNumber, text: '' });
    assertEqual({ name: 'AC2 empty note ok=false', shouldbe: false, value: emptyRes.ok });
    assertEqual({ name: 'AC2 empty note error message', shouldbe: 'Write a note first.', value: emptyRes.error });

    var wsRes = W.runActionWithNote({ action: 'note', number: oppNumber, text: '   ' });
    assertEqual({ name: 'AC2 whitespace note ok=false', shouldbe: false, value: wsRes.ok });
    assertEqual({ name: 'AC2 whitespace note error message', shouldbe: 'Write a note first.', value: wsRes.error });

    var chkEmpty = new GlideRecord('x_enno_pivot_opportunity');
    chkEmpty.get(oppId);
    var logBefore = JSON.parse(String(chkEmpty.getValue('activity_log') || '[]'));
    assertEqual({ name: 'AC2 nothing saved on empty note', shouldbe: 1, value: logBefore.length });

    // AC1: Valid note saves to activity_log with user and timestamp
    var noteText = 'Reviewed with service owner; proceeding next sprint.';
    var addRes = W.runActionWithNote({ action: 'note', number: oppNumber, text: '  ' + noteText + '  ' });
    assertEqual({ name: 'AC1 add note ok=true', shouldbe: true, value: addRes.ok });

    var chkAfter = new GlideRecord('x_enno_pivot_opportunity');
    chkAfter.get(oppId);
    var logAfter = JSON.parse(String(chkAfter.getValue('activity_log') || '[]'));
    assertEqual({ name: 'AC1 activity_log has 2 entries', shouldbe: 2, value: logAfter.length });
    var latest = logAfter[logAfter.length - 1];
    assertEqual({ name: 'AC1 latest entry text matches', shouldbe: noteText, value: latest.text });
    assertEqual({ name: 'AC1 latest entry user is analyst', shouldbe: analystId, value: latest.user });
    assertEqual({ name: 'AC1 latest entry has numeric timestamp', shouldbe: true, value: typeof latest.ts === 'number' && latest.ts > 0 });
    assertEqual({ name: 'AC1 latest entry marked note=true', shouldbe: true, value: latest.note === true });

    // Verify bootstrap snapshot returns the activity array and analyst in users map for dialog display
    var rawJson = '';
    W.bootstrap(null, {
        setStatus: function () {},
        setContentType: function () {},
        getStreamWriter: function () { return { writeString: function (s) { rawJson = s; } }; },
    });
    var snap = JSON.parse(rawJson).result;
    var snapOpp = null;
    for (var i = 0; i < snap.opportunities.length; i++) {
        if (snap.opportunities[i].number === oppNumber) { snapOpp = snap.opportunities[i]; break; }
    }
    assertEqual({ name: 'AC1 snapshot includes opportunity', shouldbe: true, value: snapOpp !== null });
    assertEqual({ name: 'AC1 snapshot activity includes latest note at end (dialog reverses to top)', shouldbe: noteText, value: snapOpp.activity[snapOpp.activity.length - 1].text });
    assertEqual({ name: 'AC1 snapshot users includes analyst name', shouldbe: true, value: !!(snap.users && snap.users[analystId] && snap.users[analystId].name) });

    stepResult.setOutputMessage('STRY0015441 opportunity notes and activity history tests passed.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
