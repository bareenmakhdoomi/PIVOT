import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

Test({
    $id: Now.ID['atf-stry0015350-score-formula-help'],
    name: 'PIVOT - Result score formula help',
    description: 'Verifies the Result Score dictionary hint explains the formula, cap, licensed-but-not-installed behavior, and missing-data behavior for form and list views.',
    active: true,
    failOnServerError: true,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015350-score-formula-help-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var dictionary = new GlideRecord('sys_dictionary');
    dictionary.addQuery('name', 'x_enno_pivot_result');
    dictionary.addQuery('element', 'score');
    dictionary.setLimit(1);
    dictionary.query();
    var found = dictionary.next();
    assertEqual({ name: 'Result Score dictionary entry exists', shouldbe: true, value: found });
    if (!found) return false;

    var expected = 'Score = actual / target x 100, capped at 100. Licensed but not installed: score 0. Missing data: Not Measured (score is empty, not 0).';
    // Field hints are stored in sys_documentation (the label record), not on sys_dictionary.
    var doc = new GlideRecord('sys_documentation'); doc.addQuery('name', 'x_enno_pivot_result'); doc.addQuery('element', 'score'); doc.addQuery('language', 'en'); doc.setLimit(1); doc.query();
    assertEqual({ name: 'Score help text explains formula and edge cases', shouldbe: expected, value: doc.next() ? String(doc.getValue('hint')) : '' });
    stepResult.setOutputMessage('The Result Score dictionary hint explains the formula, cap, licensed-but-not-installed behavior, and missing-data behavior.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
