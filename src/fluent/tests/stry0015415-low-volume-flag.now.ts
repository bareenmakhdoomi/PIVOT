import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'
import { business_owner, viewer } from '../roles/roles.now'

// STRY0015415 – Low volume expected flag.
// Verifies AC1 (low_volume_expected checkbox on x_enno_pivot_business_outcome form with help text, editable by business_owner)
// and AC2 (read-only for viewer).

export const stry0015415LowVolumeFlag = Test({
    $id: Now.ID['atf-stry0015415-low-volume-flag'],
    name: 'PIVOT STRY0015415 – Low volume expected checkbox (help text, owner edit, viewer read-only)',
    description: 'Verifies low_volume_expected dictionary/form presence and help text, business_owner ability to tick and save it on owned outcomes, and viewer read-only enforcement.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015415-setup'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    // AC1: Verify dictionary field, label, type, and help text
    var dict = new GlideRecord('sys_dictionary');
    dict.addQuery('name', 'x_enno_pivot_business_outcome');
    dict.addQuery('element', 'low_volume_expected');
    dict.query();
    assertEqual({ name: 'AC1: dictionary entry exists', shouldbe: true, value: dict.next() });
    assertEqual({ name: 'AC1: field label is Low volume expected', shouldbe: 'Low volume expected', value: String(dict.getValue('column_label')) });
    assertEqual({ name: 'AC1: field type is boolean', shouldbe: 'boolean', value: String(dict.getValue('internal_type')) });

    var doc = new GlideRecord('sys_documentation');
    doc.addQuery('name', 'x_enno_pivot_business_outcome');
    doc.addQuery('element', 'low_volume_expected');
    doc.addQuery('language', 'en');
    doc.query();
    assertEqual({ name: 'AC1: sys_documentation entry exists', shouldbe: true, value: doc.next() });
    assertEqual({ name: 'AC1: field has help text (hint)', shouldbe: true, value: String(doc.getValue('hint') || '').length > 10 });

    // AC1: Verify field is placed on default form layout
    var fe = new GlideRecord('sys_ui_element');
    fe.addQuery('sys_ui_section.name', 'x_enno_pivot_business_outcome');
    fe.addQuery('element', 'low_volume_expected');
    fe.query();
    assertEqual({ name: 'AC1: low_volume_expected is on business_outcome form', shouldbe: true, value: fe.hasNext() });

    var cap = new GlideRecord('x_enno_pivot_capability');
    cap.newRecord();
    cap.setValue('name', '[ATF STRY0015415] LowVol Cap');
    cap.setValue('source', 'store_app');
    cap.setValue('active', true);
    var capId = cap.insert();
    assertEqual({ name: 'setup capability created', shouldbe: true, value: !!capId });
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })

    atf.server.createUser({
        $id: Now.ID['atf-stry0015415-owner-user'],
        firstName: 'ATF',
        lastName: 'STRY0015415 Owner',
        fieldValues: {},
        groups: [],
        roles: [business_owner],
        impersonate: true,
    })

    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015415-owner-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var W = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/workspace-api.ts');
    var cap = new GlideRecord('x_enno_pivot_capability');
    cap.addQuery('name', '[ATF STRY0015415] LowVol Cap');
    cap.orderByDesc('sys_created_on');
    cap.setLimit(1);
    cap.query();
    assertEqual({ name: 'capability found', shouldbe: true, value: cap.next() });
    var capId = cap.getUniqueValue();

    var saveRes = W.runActionWithNote({
        action: 'saveOutcome',
        fields: {
            capability: capId,
            objective: 'Rarely used compliance workflow',
            kpi: '[ATF STRY0015415] LowVol KPI',
            direction: 'higher_better',
            measurement_type: 'manual',
            target: 80,
            period: 'monthly',
            low_volume_expected: true,
        },
    });
    assertEqual({ name: 'AC1: business_owner saveOutcome ok=true ' + (saveRes.error || JSON.stringify(saveRes.errors || '')), shouldbe: true, value: !!saveRes.ok });

    var sec = new GlideRecordSecure('x_enno_pivot_business_outcome');
    assertEqual({ name: 'AC1: owner can read own outcome', shouldbe: true, value: sec.get(saveRes.id) });
    assertEqual({ name: 'AC1: owner canWrite low_volume_expected', shouldbe: true, value: sec.low_volume_expected.canWrite() });
    assertEqual({ name: 'AC1: low_volume_expected stored as true', shouldbe: '1', value: String(sec.getValue('low_volume_expected')) });

    stepResult.setOutputMessage('STRY0015415 business_owner checks passed.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })

    atf.server.createUser({
        $id: Now.ID['atf-stry0015415-viewer-user'],
        firstName: 'ATF',
        lastName: 'STRY0015415 Viewer',
        fieldValues: {},
        groups: [],
        roles: [viewer],
        impersonate: true,
    })

    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015415-viewer-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var sec = new GlideRecordSecure('x_enno_pivot_business_outcome');
    sec.addQuery('kpi', '[ATF STRY0015415] LowVol KPI');
    sec.orderByDesc('sys_created_on');
    sec.setLimit(1);
    sec.query();
    assertEqual({ name: 'AC2: viewer can read business outcome', shouldbe: true, value: sec.next() });
    assertEqual({ name: 'AC2: viewer record is read-only (canWrite=false)', shouldbe: false, value: sec.canWrite() });
    assertEqual({ name: 'AC2: viewer low_volume_expected is read-only', shouldbe: false, value: sec.low_volume_expected.canWrite() });

    var id = sec.getUniqueValue();
    sec.setValue('low_volume_expected', false);
    var upd = sec.update();
    assertEqual({ name: 'AC2: viewer update blocked', shouldbe: true, value: !upd });

    var chk = new GlideRecord('x_enno_pivot_business_outcome');
    chk.get(id);
    assertEqual({ name: 'AC2: low_volume_expected remains true', shouldbe: '1', value: String(chk.getValue('low_volume_expected')) });

    stepResult.setOutputMessage('STRY0015415 viewer read-only checks passed.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
