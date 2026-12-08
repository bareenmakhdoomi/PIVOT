import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

Test({
    $id: Now.ID['atf-stry0015355-overall-score-help'],
    name: 'PIVOT - Overall score help and Results columns',
    description: 'Verifies the Assessment overall score help text and that the default Results list includes capability, score, and weight.',
    active: true,
    failOnServerError: true,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015355-overall-score-help-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var dictionary = new GlideRecord('sys_dictionary');
    dictionary.addQuery('name', 'x_enno_pivot_assessment');
    dictionary.addQuery('element', 'overall_score');
    dictionary.setLimit(1);
    dictionary.query();
    var fieldFound = dictionary.next();
    assertEqual({ name: 'Assessment overall score dictionary entry exists', shouldbe: true, value: fieldFound });
    if (!fieldFound) return false;

    var expectedHint = 'Weighted average of capability scores. Not Measured capabilities are excluded';
    // Field hints are stored in sys_documentation (the label record), not on sys_dictionary.
    var doc = new GlideRecord('sys_documentation'); doc.addQuery('name', 'x_enno_pivot_assessment'); doc.addQuery('element', 'overall_score'); doc.addQuery('language', 'en'); doc.setLimit(1); doc.query();
    assertEqual({ name: 'overall score explains weighted average and exclusion', shouldbe: expectedHint, value: doc.next() ? String(doc.getValue('hint')) : '' });

    var hasDefaultListColumn = function(element) {
        var column = new GlideRecord('sys_ui_list_element');
        column.addQuery('list_id.name', 'x_enno_pivot_result');
        column.addQuery('list_id.view.name', 'NULL');
        column.addQuery('element', element);
        column.setLimit(1);
        column.query();
        return column.hasNext();
    };
    assertEqual({ name: 'default Results list shows Capability', shouldbe: true, value: hasDefaultListColumn('capability') });
    assertEqual({ name: 'default Results list shows Score', shouldbe: true, value: hasDefaultListColumn('score') });
    assertEqual({ name: 'default Results list shows Weight', shouldbe: true, value: hasDefaultListColumn('weight') });

    stepResult.setOutputMessage('Overall score help and the default Results columns for Capability, Score, and Weight are configured.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
