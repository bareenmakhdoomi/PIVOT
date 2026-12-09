import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

Test({
    $id: Now.ID['atf-stry0015344-measurement-help'],
    name: 'PIVOT - Capability measurement field help and lookback validation',
    description: 'STRY0015344: verifies dictionary help text for measurement fields and exact lookback validation for zero and negative values.',
    active: true,
    failOnServerError: true,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015344-measurement-help-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var R = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/rules.ts');
    var hintFor = function(field) {
        // Field hints are stored in sys_documentation (the label record), not on sys_dictionary.
        var doc = new GlideRecord('sys_documentation');
        doc.addQuery('name', 'x_enno_pivot_capability');
        doc.addQuery('element', field);
        doc.addQuery('language', 'en');
        doc.setLimit(1);
        doc.query();
        return doc.next() ? String(doc.getValue('hint') || '') : '';
    };
    var tableHint = hintFor('measure_table');
    var filterHint = hintFor('measure_filter');
    var dateHint = hintFor('date_field');
    var daysHint = hintFor('days_back');
    assertEqual({ name: 'measure table help describes record counting', shouldbe: true, value: tableHint.indexOf('counts records') >= 0 });
    assertEqual({ name: 'measure filter help describes encoded filters', shouldbe: true, value: filterHint.indexOf('encoded ServiceNow filter') >= 0 });
    assertEqual({ name: 'date field help describes lookback window', shouldbe: true, value: dateHint.indexOf('lookback window') >= 0 });
    assertEqual({ name: 'lookback help states default 90', shouldbe: true, value: daysHint.indexOf('90') >= 0 });
    assertEqual({ name: 'lookback help states whole days', shouldbe: true, value: daysHint.toLowerCase().indexOf('whole days') >= 0 });
    assertEqual({ name: 'lookback help states allowed range', shouldbe: true, value: daysHint.indexOf('1–365') >= 0 });

    var zero = R.validateCapability({ days_back: '0' });
    var negative = R.validateCapability({ days_back: '-5' });
    assertEqual({ name: 'zero lookback uses exact validation message', shouldbe: 'Lookback days must be at least 1', value: zero.days_back });
    assertEqual({ name: 'negative lookback uses exact validation message', shouldbe: 'Lookback days must be at least 1', value: negative.days_back });

    var makeInvalid = function(value) {
        var cap = new GlideRecord('x_enno_pivot_capability');
        cap.initialize();
        cap.setValue('name', '[ATF] STRY0015344 lookback ' + gs.generateGUID());
        cap.setValue('source', 'manual');
        cap.setValue('active', true);
        cap.setValue('days_back', value);
        return cap.insert();
    };
    var zeroId = makeInvalid(0);
    var negativeId = makeInvalid(-5);
    assertEqual({ name: 'direct insert rejects zero lookback', shouldbe: false, value: !!zeroId });
    assertEqual({ name: 'direct insert rejects negative lookback', shouldbe: false, value: !!negativeId });
    stepResult.setOutputMessage('Measurement field help text is present and zero/negative lookback values are blocked.');
    return tableHint.indexOf('counts records') >= 0 &&
        filterHint.indexOf('encoded ServiceNow filter') >= 0 &&
        dateHint.indexOf('lookback window') >= 0 &&
        daysHint.indexOf('90') >= 0 &&
        daysHint.toLowerCase().indexOf('whole days') >= 0 &&
        daysHint.indexOf('1–365') >= 0 &&
        zero.days_back === 'Lookback days must be at least 1' &&
        negative.days_back === 'Lookback days must be at least 1' &&
        !zeroId && !negativeId;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
