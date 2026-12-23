import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'
import { analyst, viewer } from '../roles/roles.now'

// STRY0015440 – Role tests for opportunity management (dialog + API, impersonated analyst & viewer).

export const stry0015440OpportunityAnalyst = Test({
    $id: Now.ID['atf-stry0015440-opportunity-analyst'],
    name: 'PIVOT - STRY0015440 Opportunity management as analyst (dialog and API)',
    description: 'STRY0015440 AC 1: Impersonates an analyst, accepts, assigns, and rejects (with a reason) three opportunities in the dialog, verifies the rejection rule, and confirms each record is updated with activity written.',
    active: true,
    failOnServerError: true,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015440-analyst-setup'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var cleanup = function(table, query) {
        var gr = new GlideRecord(table);
        gr.addEncodedQuery(query);
        gr.query();
        while (gr.next()) gr.deleteRecord();
    };
    cleanup('x_enno_pivot_opportunity', 'short_descriptionSTARTSWITHATF STRY0015440 ');
    cleanup('x_enno_pivot_capability', 'nameSTARTSWITH[ATF STRY0015440] Analyst');

    var cap = new GlideRecord('x_enno_pivot_capability');
    cap.initialize();
    cap.setValue('name', '[ATF STRY0015440] Analyst opportunity capability');
    cap.setValue('source', 'store_app');
    cap.setValue('active', true);
    cap.setValue('installed', true);
    cap.setValue('target_value', 100);
    var capId = String(cap.insert() || '');
    assertEqual({ name: 'test capability created', shouldbe: true, value: !!capId });

    var descs = [
        'ATF STRY0015440 Accept opportunity',
        'ATF STRY0015440 Assign opportunity',
        'ATF STRY0015440 Reject opportunity'
    ];
    // S240: one open opportunity per capability and type is allowed (no-duplicates rule), so each test opportunity gets its own type.
    var types = ['low_adoption', 'not_measured', 'adoption_potential'];
    for (var i = 0; i < descs.length; i++) {
        var opp = new GlideRecord('x_enno_pivot_opportunity');
        opp.newRecord();
        opp.setValue('capability', capId);
        opp.setValue('type', types[i]);
        opp.setValue('state', 'open');
        opp.setValue('short_description', descs[i]);
        opp.setValue('description', descs[i]);
        opp.setValue('value', 5);
        opp.setValue('effort', 1);
        opp.setValue('priority', 5);
        var oppId = String(opp.insert() || '');
        assertEqual({ name: descs[i] + ' created', shouldbe: true, value: !!oppId });
    }
    stepResult.setOutputMessage('Created test capability and three open opportunities for the analyst dialog test.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
    atf.server.createUser({
        $id: Now.ID['atf-stry0015440-analyst-user'],
        firstName: 'ATF',
        lastName: 'STRY0015440 Analyst',
        fieldValues: {},
        groups: [],
        roles: [analyst],
        impersonate: true,
    })
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015440-analyst-otto-dismissed'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    // S255: the instance shows a "Say hello to ServiceNow Otto" welcome dialog to every new user on portal pages,
    // which covers the PIVOT page during the UI step. Record it as already dismissed for this test user.
    gs.getUser().savePreference('otto.onboarding.dismissed', 'true');
    stepResult.setOutputMessage('Otto welcome dialog marked as dismissed for ' + gs.getUserName() + '.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
    atf.uiTestScript.runTest({
        $id: Now.ID['atf-stry0015440-analyst-ui'],
        timeout: { minutes: 2 },
        script: Now.include('./stry0015440-opportunity-analyst.script.js'),
    })
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015440-analyst-verify'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var analystId = gs.getUserID();
    var findByDesc = function(desc) {
        var gr = new GlideRecord('x_enno_pivot_opportunity');
        gr.addQuery('short_description', desc);
        gr.orderByDesc('sys_created_on');
        gr.setLimit(1);
        gr.query();
        return gr.next() ? gr : null;
    };
    var parseActivity = function(gr) {
        try {
            var arr = JSON.parse(String(gr.getValue('activity_log') || '[]'));
            return Array.isArray(arr) ? arr : [];
        } catch (e) {
            return [];
        }
    };
    var hasActivity = function(gr, expectedText) {
        var list = parseActivity(gr);
        for (var i = 0; i < list.length; i++) {
            if (list[i] && list[i].text === expectedText && list[i].user === analystId) return true;
        }
        return false;
    };

    var opp1 = findByDesc('ATF STRY0015440 Accept opportunity');
    assertEqual({ name: 'accepted opportunity found', shouldbe: true, value: !!opp1 });
    if (opp1) {
        assertEqual({ name: 'opportunity 1 state is Accepted', shouldbe: 'accepted', value: opp1.getValue('state') });
        assertEqual({ name: 'opportunity 1 activity records Accepted.', shouldbe: true, value: hasActivity(opp1, 'Accepted.') });
    }

    var opp2 = findByDesc('ATF STRY0015440 Assign opportunity');
    assertEqual({ name: 'assigned opportunity found', shouldbe: true, value: !!opp2 });
    if (opp2) {
        assertEqual({ name: 'opportunity 2 assigned_to is impersonated analyst', shouldbe: analystId, value: opp2.getValue('assigned_to') });
        assertEqual({ name: 'opportunity 2 activity records Assigned to analyst', shouldbe: true, value: hasActivity(opp2, 'Assigned to ATF STRY0015440 Analyst.') });
    }

    var opp3 = findByDesc('ATF STRY0015440 Reject opportunity');
    var expectedReason = 'ATF STRY0015440: not applicable to current scope';
    assertEqual({ name: 'rejected opportunity found', shouldbe: true, value: !!opp3 });
    if (opp3) {
        assertEqual({ name: 'opportunity 3 state is Rejected', shouldbe: 'rejected', value: opp3.getValue('state') });
        assertEqual({ name: 'opportunity 3 rejection_reason saved', shouldbe: expectedReason, value: opp3.getValue('rejection_reason') });
        assertEqual({ name: 'opportunity 3 activity records Rejected with reason', shouldbe: true, value: hasActivity(opp3, 'Rejected: ' + expectedReason) });
    }

    // Verify API rejection rule: rejecting without a reason fails
    if (opp1) {
        var W = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/workspace-api.ts');
        var noReason = W.runActionWithNote({ action: 'reject', number: opp1.getValue('number'), reason: '' });
        assertEqual({ name: 'reject API without reason is blocked', shouldbe: false, value: !!noReason.ok });
        assertEqual({ name: 'reject API without reason returns message', shouldbe: 'Please enter a rejection reason', value: noReason.errors && noReason.errors.rejection_reason });
    }

    // Cleanup test fixtures
    var oppIds = [];
    [opp1, opp2, opp3].forEach(function(g) { if (g) oppIds.push(g.getUniqueValue()); });
    if (oppIds.length) {
        var rm = new GlideRecord('x_enno_pivot_roadmap_item');
        rm.addQuery('opportunity', 'IN', oppIds.join(','));
        rm.query();
        while (rm.next()) rm.deleteRecord();
        var delOpp = new GlideRecord('x_enno_pivot_opportunity');
        delOpp.addQuery('sys_id', 'IN', oppIds.join(','));
        delOpp.query();
        while (delOpp.next()) delOpp.deleteRecord();
    }
    var delCap = new GlideRecord('x_enno_pivot_capability');
    delCap.addQuery('name', '[ATF STRY0015440] Analyst opportunity capability');
    delCap.query();
    while (delCap.next()) delCap.deleteRecord();

    stepResult.setOutputMessage('Analyst accepted, assigned, and rejected three opportunities; all records and activity entries verified.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})

export const stry0015440OpportunityViewer = Test({
    $id: Now.ID['atf-stry0015440-opportunity-viewer'],
    name: 'PIVOT - STRY0015440 Opportunity dialog and reject API as viewer',
    description: 'STRY0015440 AC 2: Impersonates a viewer, opens the opportunity dialog to verify no action controls are shown, and calls the reject API to verify it returns an error and leaves the record unchanged.',
    active: true,
    failOnServerError: true,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015440-viewer-setup'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var cleanup = function(table, query) {
        var gr = new GlideRecord(table);
        gr.addEncodedQuery(query);
        gr.query();
        while (gr.next()) gr.deleteRecord();
    };
    cleanup('x_enno_pivot_opportunity', 'short_description=ATF STRY0015440 Viewer opportunity');
    cleanup('x_enno_pivot_capability', 'name=[ATF STRY0015440] Viewer opportunity capability');

    var cap = new GlideRecord('x_enno_pivot_capability');
    cap.initialize();
    cap.setValue('name', '[ATF STRY0015440] Viewer opportunity capability');
    cap.setValue('source', 'store_app');
    cap.setValue('active', true);
    cap.setValue('installed', true);
    cap.setValue('target_value', 100);
    var capId = String(cap.insert() || '');
    assertEqual({ name: 'viewer test capability created', shouldbe: true, value: !!capId });

    var opp = new GlideRecord('x_enno_pivot_opportunity');
    opp.newRecord();
    opp.setValue('capability', capId);
    opp.setValue('type', 'low_adoption');
    opp.setValue('state', 'open');
    opp.setValue('short_description', 'ATF STRY0015440 Viewer opportunity');
    opp.setValue('description', 'ATF STRY0015440 Viewer opportunity');
    opp.setValue('value', 5);
    opp.setValue('effort', 1);
    opp.setValue('priority', 5);
    var oppId = String(opp.insert() || '');
    assertEqual({ name: 'viewer test opportunity created', shouldbe: true, value: !!oppId });

    stepResult.setOutputMessage('Created test capability and open opportunity for the viewer dialog and API test.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
    atf.server.createUser({
        $id: Now.ID['atf-stry0015440-viewer-user'],
        firstName: 'ATF',
        lastName: 'STRY0015440 Viewer',
        fieldValues: {},
        groups: [],
        roles: [viewer],
        impersonate: true,
    })
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015440-viewer-otto-dismissed'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    // S255: the instance shows a "Say hello to ServiceNow Otto" welcome dialog to every new user on portal pages,
    // which covers the PIVOT page during the UI step. Record it as already dismissed for this test user.
    gs.getUser().savePreference('otto.onboarding.dismissed', 'true');
    stepResult.setOutputMessage('Otto welcome dialog marked as dismissed for ' + gs.getUserName() + '.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
    atf.uiTestScript.runTest({
        $id: Now.ID['atf-stry0015440-viewer-ui'],
        timeout: { minutes: 2 },
        script: Now.include('./stry0015440-opportunity-viewer.script.js'),
    })
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015440-viewer-verify'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var R = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/api-read.ts');
    var W = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/workspace-api.ts');

    var opp = new GlideRecord('x_enno_pivot_opportunity');
    opp.addQuery('short_description', 'ATF STRY0015440 Viewer opportunity');
    opp.orderByDesc('sys_created_on');
    opp.setLimit(1);
    opp.query();
    assertEqual({ name: 'viewer test opportunity found', shouldbe: true, value: opp.next() });
    if (!opp.isValidRecord()) return false;

    var oppId = opp.getUniqueValue();
    var oppNumber = opp.getValue('number');

    var detail = R.opportunity({ pathParams: { id: oppNumber }, queryParams: {} }); // S258: getOpportunity is the REST handler and needs a response object
    assertEqual({ name: 'viewer can read opportunity via API', shouldbe: true, value: !!detail && detail.number === oppNumber });
    assertEqual({ name: 'viewer opportunity editable flag is false', shouldbe: false, value: !!(detail && detail.editable) });

    var rejectResult = W.runActionWithNote({
        action: 'reject',
        number: oppNumber,
        reason: 'Viewer should not be allowed to reject this opportunity'
    });
    assertEqual({ name: 'reject API as viewer returns ok=false', shouldbe: false, value: !!rejectResult.ok });
    assertEqual({ name: 'reject API as viewer returns permission error', shouldbe: 'Only analysts and admins can work opportunities.', value: rejectResult.error });

    var after = new GlideRecord('x_enno_pivot_opportunity');
    after.get(oppId);
    assertEqual({ name: 'opportunity state remains open after viewer reject API call', shouldbe: 'open', value: after.getValue('state') });
    assertEqual({ name: 'rejection_reason remains empty', shouldbe: '', value: String(after.getValue('rejection_reason') || '') });

    // Cleanup test fixtures
    var rm = new GlideRecord('x_enno_pivot_roadmap_item');
    rm.addQuery('opportunity', oppId);
    rm.query();
    while (rm.next()) rm.deleteRecord();
    after.deleteRecord();
    var delCap = new GlideRecord('x_enno_pivot_capability');
    delCap.addQuery('name', '[ATF STRY0015440] Viewer opportunity capability');
    delCap.query();
    while (delCap.next()) delCap.deleteRecord();

    stepResult.setOutputMessage('Viewer saw no action controls in the opportunity dialog and the reject API returned an error.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
