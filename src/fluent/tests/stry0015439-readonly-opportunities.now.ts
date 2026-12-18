import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'
import { viewer, business_owner } from '../roles/roles.now'

// STRY0015439 – Read-only opportunities for viewers and business owners.
// Verifies that users with only x_enno_pivot.viewer or x_enno_pivot.business_owner can read opportunities,
// cannot write via GlideRecordSecure, and every opportunity action through the API is refused with nothing changed.

export const stry0015439ReadOnlyOpportunities = Test({
    $id: Now.ID['atf-stry0015439-readonly-opportunities'],
    name: 'PIVOT STRY0015439 – Read-only opportunities for viewers and business owners',
    description: 'Impersonated viewer and business_owner: can read opportunities, cannot write, and all opportunity API actions (accept, reject, done, start, assign, note, scores) are refused without modifying the record.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015439-setup'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var cap = new GlideRecord('x_enno_pivot_capability');
    cap.newRecord();
    cap.setValue('name', '[ATF STRY0015439] ReadOnly Cap');
    cap.setValue('source', 'store_app');
    cap.setValue('active', true);
    var capId = cap.insert();

    var opp = new GlideRecord('x_enno_pivot_opportunity');
    opp.newRecord();
    opp.setValue('capability', capId);
    opp.setValue('type', 'low_adoption');
    opp.setValue('state', 'open');
    opp.setValue('short_description', '[ATF STRY0015439] ReadOnly Opp');
    opp.setValue('value', 4);
    opp.setValue('effort', 2);
    opp.setValue('activity_log', JSON.stringify([{ ts: 1700000000000, user: 'system', text: 'Created.', note: true }]));
    var oppId = opp.insert();
    assertEqual({ name: 'setup opportunity created', shouldbe: true, value: !!oppId });
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })

    atf.server.createUser({
        $id: Now.ID['atf-stry0015439-viewer-user'],
        firstName: 'ATF',
        lastName: 'STRY0015439 Viewer',
        fieldValues: {},
        groups: [],
        roles: [viewer],
        impersonate: true,
    })

    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015439-viewer-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var W = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/workspace-api.ts');

    var sec = new GlideRecordSecure('x_enno_pivot_opportunity');
    sec.addQuery('short_description', '[ATF STRY0015439] ReadOnly Opp');
    sec.orderByDesc('sys_created_on');
    sec.setLimit(1);
    sec.query();
    assertEqual({ name: 'viewer: can read opportunity', shouldbe: true, value: sec.next() });
    assertEqual({ name: 'viewer: cannot write opportunity (ACL)', shouldbe: false, value: sec.canWrite() });

    var oppId = sec.getUniqueValue();
    var oppNum = String(sec.getValue('number'));

    var actions = [
        { action: 'accept', number: oppNum },
        { action: 'reject', number: oppNum, reason: 'Trying to reject without analyst role.' },
        { action: 'done', number: oppNum },
        { action: 'start', number: oppNum },
        { action: 'assign', number: oppNum, user: gs.getUserID() },
        { action: 'note', number: oppNum, text: 'Unauthorized note attempt.' },
        { action: 'scores', number: oppNum, value: 1, business_impact: 1, effort: 5 },
    ];
    for (var i = 0; i < actions.length; i++) {
        var r = W.runActionWithNote(actions[i]);
        assertEqual({ name: 'viewer: ' + actions[i].action + ' refused', shouldbe: false, value: !!r.ok });
        assertEqual({ name: 'viewer: ' + actions[i].action + ' exact message', shouldbe: 'Only analysts and admins can work opportunities.', value: r.error });
    }

    var chk = new GlideRecord('x_enno_pivot_opportunity');
    chk.get(oppId);
    assertEqual({ name: 'viewer: state unchanged', shouldbe: 'open', value: String(chk.getValue('state')) });
    assertEqual({ name: 'viewer: value unchanged', shouldbe: '4', value: String(chk.getValue('value')) });
    assertEqual({ name: 'viewer: effort unchanged', shouldbe: '2', value: String(chk.getValue('effort')) });
    assertEqual({ name: 'viewer: assigned_to unchanged', shouldbe: '', value: String(chk.getValue('assigned_to') || '') });
    var log = JSON.parse(String(chk.getValue('activity_log') || '[]'));
    assertEqual({ name: 'viewer: activity_log unchanged', shouldbe: 1, value: log.length });

    stepResult.setOutputMessage('viewer read-only opportunity checks passed.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })

    atf.server.createUser({
        $id: Now.ID['atf-stry0015439-owner-user'],
        firstName: 'ATF',
        lastName: 'STRY0015439 Owner',
        fieldValues: {},
        groups: [],
        roles: [business_owner],
        impersonate: true,
    })

    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015439-owner-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var W = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/workspace-api.ts');

    var sec = new GlideRecordSecure('x_enno_pivot_opportunity');
    sec.addQuery('short_description', '[ATF STRY0015439] ReadOnly Opp');
    sec.orderByDesc('sys_created_on');
    sec.setLimit(1);
    sec.query();
    assertEqual({ name: 'business_owner: can read opportunity', shouldbe: true, value: sec.next() });
    assertEqual({ name: 'business_owner: cannot write opportunity (ACL)', shouldbe: false, value: sec.canWrite() });

    var oppId = sec.getUniqueValue();
    var oppNum = String(sec.getValue('number'));

    var actions = [
        { action: 'accept', number: oppNum },
        { action: 'reject', number: oppNum, reason: 'Trying to reject without analyst role.' },
        { action: 'done', number: oppNum },
        { action: 'start', number: oppNum },
        { action: 'assign', number: oppNum, user: gs.getUserID() },
        { action: 'note', number: oppNum, text: 'Unauthorized note attempt.' },
        { action: 'scores', number: oppNum, value: 1, business_impact: 1, effort: 5 },
    ];
    for (var i = 0; i < actions.length; i++) {
        var r = W.runActionWithNote(actions[i]);
        assertEqual({ name: 'business_owner: ' + actions[i].action + ' refused', shouldbe: false, value: !!r.ok });
        assertEqual({ name: 'business_owner: ' + actions[i].action + ' exact message', shouldbe: 'Only analysts and admins can work opportunities.', value: r.error });
    }

    var chk = new GlideRecord('x_enno_pivot_opportunity');
    chk.get(oppId);
    assertEqual({ name: 'business_owner: state unchanged', shouldbe: 'open', value: String(chk.getValue('state')) });
    assertEqual({ name: 'business_owner: value unchanged', shouldbe: '4', value: String(chk.getValue('value')) });
    assertEqual({ name: 'business_owner: effort unchanged', shouldbe: '2', value: String(chk.getValue('effort')) });
    assertEqual({ name: 'business_owner: assigned_to unchanged', shouldbe: '', value: String(chk.getValue('assigned_to') || '') });
    var log = JSON.parse(String(chk.getValue('activity_log') || '[]'));
    assertEqual({ name: 'business_owner: activity_log unchanged', shouldbe: 1, value: log.length });

    stepResult.setOutputMessage('business_owner read-only opportunity checks passed.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
