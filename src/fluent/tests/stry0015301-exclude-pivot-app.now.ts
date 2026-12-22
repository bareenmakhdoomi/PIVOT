import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

Test({
    $id: Now.ID['atf-stry0015301-exclude-pivot-app'],
    name: 'PIVOT - Exclude its own Store app from discovery',
    description: 'Verifies the active x_enno_pivot Store app is excluded, no Capability is created for it, and discovery logs the exclusion.',
    active: true,
    failOnServerError: true,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015301-exclude-pivot-app-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    // S244: on the development instance PIVOT is a custom application (sys_app), not an installed Store app.
    // Discovery reads sys_store_app, so there it never sees PIVOT; the exclusion log line only appears where PIVOT
    // is installed from the Store. Both cases must leave no PIVOT capability.
    var app = new GlideRecord('sys_store_app');
    app.addQuery('scope', 'x_enno_pivot');
    app.addQuery('active', true);
    app.setLimit(1);
    app.query();
    var isStoreApp = app.next();
    var custom = new GlideRecord('sys_app');
    custom.addQuery('scope', 'x_enno_pivot');
    custom.setLimit(1);
    custom.query();
    var isCustomApp = custom.hasNext();
    assertEqual({ name: 'PIVOT application is present (Store app or custom app)', shouldbe: true, value: isStoreApp || isCustomApp });
    if (!isStoreApp && !isCustomApp) return false;

    var D = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/discovery.ts');
    var result = D.runDiscovery();
    assertEqual({ name: 'discovery completed without errors', shouldbe: true, value: result.ok });

    var capability = new GlideRecord('x_enno_pivot_capability');
    capability.addQuery('source', 'store_app');
    capability.addQuery('source_id', 'x_enno_pivot');
    capability.query();
    var capabilityCount = 0;
    while (capability.next()) capabilityCount++;
    assertEqual({ name: 'no PIVOT Store app Capability exists', shouldbe: 0, value: capabilityCount });

    var hasExpectedLog = false;
    for (var i = 0; i < result.log.length; i++) {
        if (result.log[i].message.indexOf('1 app excluded: x_enno_pivot') !== -1) {
            hasExpectedLog = true;
            break;
        }
    }
    if (isStoreApp) {
        assertEqual({ name: 'discovery log reports one excluded PIVOT app', shouldbe: true, value: hasExpectedLog });
        stepResult.setOutputMessage('Discovery excluded x_enno_pivot, created no Capability for it, and logged "1 app excluded: x_enno_pivot".');
    } else {
        stepResult.setOutputMessage('PIVOT is a custom app on this instance, so Store app discovery does not read it; no Capability exists for x_enno_pivot.');
    }
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
