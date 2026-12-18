import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'
import { analyst } from '../roles/roles.now'

// STRY0015438 – Mandatory rejection reason.
// Verifies validation (< 10 chars & empty), Workspace API reject toast/state/reason,
// and Data Policy / Business Rule blocking empty rejection_reason on direct GlideRecord updates.

export const stry0015438MandatoryRejectionReason = Test({
    $id: Now.ID['atf-stry0015438-mandatory-rejection'],
    name: 'PIVOT STRY0015438 – Mandatory rejection reason (10+ chars, API, Data Policy)',
    description: 'Impersonated analyst: verifies empty and <10-char rejection reasons are refused, valid reason sets Rejected with exact toast, and Data Policy/BR blocks empty rejection_reason on direct record updates.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.createUser({
        $id: Now.ID['atf-stry0015438-analyst-user'],
        firstName: 'ATF',
        lastName: 'STRY0015438 Analyst',
        fieldValues: {},
        groups: [],
        roles: [analyst],
        impersonate: true,
    })

    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015438-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var R = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/rules.ts');
    var W = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/workspace-api.ts');

    // Pure validation checks
    assertEqual({ name: 'pure: empty rejected', shouldbe: 'Please enter a rejection reason', value: R.validateRejection('').rejection_reason });
    assertEqual({ name: 'pure: 9 chars rejected', shouldbe: 'Enter a reason of at least 10 characters.', value: R.validateRejection('Too short').rejection_reason });
    assertEqual({ name: 'pure: 10 chars accepted', shouldbe: true, value: !R.validateRejection('1234567890').rejection_reason });

    // AC4: Verify Data Policy exists and is active on x_enno_pivot_opportunity
    var dp = new GlideRecord('sys_data_policy2');
    dp.addQuery('model_table', 'x_enno_pivot_opportunity');
    dp.addQuery('short_description', 'PIVOT – Rejected opportunity needs a rejection reason');
    dp.addQuery('active', true);
    dp.query();
    assertEqual({ name: 'AC4: Data Policy active for rejected opportunity', shouldbe: true, value: dp.next() });

    // Setup capability & opportunity
    var cap = new GlideRecord('x_enno_pivot_capability');
    cap.newRecord();
    cap.setValue('name', '[ATF STRY0015438] Reject Cap');
    cap.setValue('source', 'store_app');
    cap.setValue('active', true);
    var capId = cap.insert();

    var opp = new GlideRecord('x_enno_pivot_opportunity');
    opp.newRecord();
    opp.setValue('capability', capId);
    opp.setValue('type', 'low_adoption');
    opp.setValue('state', 'open');
    opp.setValue('short_description', '[ATF STRY0015438] Reject Opp');
    opp.setValue('value', 4);
    opp.setValue('effort', 2);
    var oppId = opp.insert();
    opp.get(oppId);
    var oppNum = String(opp.getValue('number'));

    // AC2 (API): Empty & short (<10 chars) reasons are refused
    var emptyRes = W.runActionWithNote({ action: 'reject', number: oppNum, reason: '' });
    assertEqual({ name: 'AC2 API: empty reason refused', shouldbe: false, value: !!emptyRes.ok });

    var shortRes = W.runActionWithNote({ action: 'reject', number: oppNum, reason: 'Too short' });
    assertEqual({ name: 'AC2 API: <10 chars refused', shouldbe: false, value: !!shortRes.ok });
    assertEqual({ name: 'AC2 API: <10 chars message', shouldbe: 'Enter a reason of at least 10 characters.', value: shortRes.errors && shortRes.errors.rejection_reason });

    // AC4: Direct GlideRecord update (list edit / import / API) with state=rejected and empty reason is blocked
    var direct = new GlideRecord('x_enno_pivot_opportunity');
    direct.get(oppId);
    direct.setValue('state', 'rejected');
    direct.setValue('rejection_reason', '');
    var directBlocked = direct.update();
    assertEqual({ name: 'AC4: direct update with empty rejection_reason blocked', shouldbe: true, value: !directBlocked });

    var chkStillOpen = new GlideRecord('x_enno_pivot_opportunity');
    chkStillOpen.get(oppId);
    assertEqual({ name: 'AC4: state remains open after blocked update', shouldbe: 'open', value: String(chkStillOpen.getValue('state')) });

    // AC3: Valid reason (>= 10 chars) succeeds with exact toast, state=rejected, and stored reason
    var validReason = 'Licences are reserved for the Q1 onboarding wave.';
    var okRes = W.runActionWithNote({ action: 'reject', number: oppNum, reason: validReason });
    assertEqual({ name: 'AC3: valid reject ok=true', shouldbe: true, value: !!okRes.ok });
    assertEqual({ name: 'AC3: exact toast note', shouldbe: 'Rejected. It will not be reopened automatically by later runs.', value: okRes.note });

    var chkRej = new GlideRecord('x_enno_pivot_opportunity');
    chkRej.get(oppId);
    assertEqual({ name: 'AC3: state is rejected', shouldbe: 'rejected', value: String(chkRej.getValue('state')) });
    assertEqual({ name: 'AC3: rejection_reason stored', shouldbe: validReason, value: String(chkRej.getValue('rejection_reason')) });

    stepResult.setOutputMessage('STRY0015438 mandatory rejection reason tests passed.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
