import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

Test({
    $id: Now.ID['atf-stry0015353-overall-score-exclusions'],
    name: 'PIVOT - Overall score excludes Not Measured and zero weights',
    description: 'STRY0015353: verifies weighted overall 88 with a Not Measured row, empty overall for all-Not-Measured rows, and safe exclusion of weight-zero rows.',
    active: true,
    failOnServerError: true,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015353-overall-score-exclusions-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var R = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/rules.ts');

    var withNotMeasured = R.overallScore([
        { score: 50, weight: 1 },
        { score: 100, weight: 3 },
        { score: null, weight: 5 }
    ]);
    assertEqual({ name: 'Not Measured weight 5 is excluded from overall score', shouldbe: 88, value: withNotMeasured });

    var allNotMeasured = R.overallScore([
        { score: null, weight: 1 },
        { score: null, weight: 5 }
    ]);
    assertEqual({ name: 'all Not Measured capabilities return an empty overall score', shouldbe: true, value: allNotMeasured === null });

    var withZeroWeight = R.overallScore([
        { score: 80, weight: 1 },
        { score: 100, weight: 0 },
        { score: null, weight: 5 }
    ]);
    assertEqual({ name: 'weight zero is excluded without divide-by-zero', shouldbe: 80, value: withZeroWeight });

    var onlyZeroWeight = R.overallScore([
        { score: 100, weight: 0 },
        { score: 50, weight: 0 }
    ]);
    assertEqual({ name: 'only zero-weight scores return an empty overall score', shouldbe: true, value: onlyZeroWeight === null });

    var allCorrect = withNotMeasured === 88 && allNotMeasured === null &&
        withZeroWeight === 80 && onlyZeroWeight === null;
    stepResult.setOutputMessage(allCorrect
        ? 'Overall score excludes Not Measured and weight-zero capabilities correctly.'
        : 'One or more overall-score exclusion rules failed.');
    return allCorrect;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
