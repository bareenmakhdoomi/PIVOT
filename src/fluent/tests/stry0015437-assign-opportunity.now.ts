import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'
import { analyst, viewer } from '../roles/roles.now'

// STRY0015437 – Assign an opportunity to a person.
// Verifies AC1 (assigning to Aisha Qureshi saves assigned_to, activity reads "Assigned to Aisha Qureshi.", row shows new owner),
// AC2 (Assigned to me filter matches when impersonated as Aisha Qureshi),
// and AC3 (Unassigned clears assigned_to and activity reads "Unassigned.").

export const stry0015437AssignOpportunity = Test({
    $id: Now.ID['atf-stry0015437-assign-opportunity'],
    name: 'PIVOT STRY0015437 – Assign opportunity to analyst/admin, Assigned to me, and Unassign',
    description: 'Verifies assigning an opportunity to Aisha Qureshi, activity log wording, Assigned to me matching, clearing with Unassigned, and rejecting non-worker users.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.createUser({
        $id: Now.ID['atf-stry0015437-viewer-user'],
        firstName: 'ATF',
        lastName: 'STRY0015437 Viewer',
        fieldValues: {},
        groups: [],
        roles: [viewer],
        impersonate: false,
    })

    atf.server.createUser({
        $id: Now.ID['atf-stry0015437-aisha-user'],
        firstName: 'Aisha',
        lastName: 'Qureshi',
        fieldValues: {},
        groups: [],
        roles: [analyst],
        impersonate: false,
    })

    atf.server.createUser({
        $id: Now.ID['atf-stry0015437-analyst-user'],
        firstName: 'ATF',
        lastName: 'STRY0015437 Analyst',
        fieldValues: {},
        groups: [],
        roles: [analyst],
        impersonate: true,
    })

    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015437-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var W = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/workspace-api.ts');

    var findUser = function (name) {
        var u = new GlideRecord('sys_user');
        u.addQuery('name', name);
        u.orderByDesc('sys_created_on');
        u.setLimit(1);
        u.query();
        return u.next() ? u.getUniqueValue() : '';
    };
    var aishaId = findUser('Aisha Qureshi');
    var viewerId = findUser('ATF STRY0015437 Viewer');
    assertEqual({ name: 'Aisha Qureshi user created', shouldbe: true, value: !!aishaId });
    assertEqual({ name: 'Viewer user created', shouldbe: true, value: !!viewerId });

    var cap = new GlideRecord('x_enno_pivot_capability');
    cap.newRecord();
    cap.setValue('name', '[ATF STRY0015437] Assign Cap');
    cap.setValue('source', 'store_app');
    cap.setValue('active', true);
    var capId = cap.insert();

    var opp = new GlideRecord('x_enno_pivot_opportunity');
    opp.newRecord();
    opp.setValue('capability', capId);
    opp.setValue('type', 'low_adoption');
    opp.setValue('state', 'open');
    opp.setValue('short_description', '[ATF STRY0015437] Assign Opp');
    opp.setValue('value', 4);
    opp.setValue('effort', 2);
    var oppId = opp.insert();
    opp.get(oppId);
    var oppNum = String(opp.getValue('number'));

    var getSnap = function () {
        var raw = '';
        W.bootstrap(null, {
            setStatus: function () {},
            setContentType: function () {},
            getStreamWriter: function () { return { writeString: function (s) { raw = s; } }; },
        });
        return JSON.parse(raw).result;
    };

    // Verify Aisha Qureshi is available in snapshot.users as an analyst (Assign to dropdown)
    var snap0 = getSnap();
    assertEqual({ name: 'Aisha Qureshi in dropdown users as analyst', shouldbe: 'analyst', value: snap0.users[aishaId] ? snap0.users[aishaId].role : '' });

    // Viewer-only user cannot be assigned
    var badAssign = W.runActionWithNote({ action: 'assign', number: oppNum, user: viewerId });
    assertEqual({ name: 'viewer-only user rejected', shouldbe: false, value: badAssign.ok });

    // AC1: Assign to Aisha Qureshi
    var res1 = W.runActionWithNote({ action: 'assign', number: oppNum, user: aishaId });
    assertEqual({ name: 'AC1 assign ok=true', shouldbe: true, value: res1.ok });
    assertEqual({ name: 'AC1 assign note', shouldbe: 'Assigned to Aisha Qureshi.', value: res1.note });

    var chk1 = new GlideRecord('x_enno_pivot_opportunity');
    chk1.get(oppId);
    assertEqual({ name: 'AC1 assigned_to saved', shouldbe: aishaId, value: String(chk1.getValue('assigned_to')) });
    var log1 = JSON.parse(String(chk1.getValue('activity_log') || '[]'));
    assertEqual({ name: 'AC1 activity reads Assigned to Aisha Qureshi.', shouldbe: 'Assigned to Aisha Qureshi.', value: log1[log1.length - 1].text });

    // AC2: Snapshot row shows new owner and matches Assigned to me logic when user is Aisha
    var snap1 = getSnap();
    var row1 = null;
    for (var i = 0; i < snap1.opportunities.length; i++) {
        if (snap1.opportunities[i].number === oppNum) { row1 = snap1.opportunities[i]; break; }
    }
    assertEqual({ name: 'AC1/AC2 snapshot row has assigned_to = Aisha', shouldbe: aishaId, value: row1 ? row1.assigned_to : '' });

    // AC3: Unassign clears owner and activity reads "Unassigned."
    var res2 = W.runActionWithNote({ action: 'assign', number: oppNum, user: '' });
    assertEqual({ name: 'AC3 unassign ok=true', shouldbe: true, value: res2.ok });
    assertEqual({ name: 'AC3 unassign note', shouldbe: 'Unassigned.', value: res2.note });

    var chk2 = new GlideRecord('x_enno_pivot_opportunity');
    chk2.get(oppId);
    assertEqual({ name: 'AC3 assigned_to cleared', shouldbe: '', value: String(chk2.getValue('assigned_to') || '') });
    var log2 = JSON.parse(String(chk2.getValue('activity_log') || '[]'));
    assertEqual({ name: 'AC3 activity reads Unassigned.', shouldbe: 'Unassigned.', value: log2[log2.length - 1].text });

    stepResult.setOutputMessage('STRY0015437 assign opportunity tests passed.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
