import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

Test({
    $id: Now.ID['atf-stry0015356-overall-score-example'],
    name: 'PIVOT - Unit test weighted overall score example',
    description: 'STRY0015356: verifies the weighted example rounds to 88, Not Measured rows do not affect it, and an unscored set returns an empty overall score.',
    active: true,
    failOnServerError: true,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015356-overall-score-example-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var R = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/rules.ts');

    var scored = [
        { score: 50, weight: 1 },
        { score: 100, weight: 3 }
    ];
    var overall = R.overallScore(scored);
    assertEqual({ name: 'scores 50 with weight 1 and 100 with weight 3 round to 88', shouldbe: 88, value: overall });

    var withNotMeasured = R.overallScore(scored.concat([{ score: null, weight: 5 }]));
    assertEqual({ name: 'Not Measured result does not change overall score', shouldbe: 88, value: withNotMeasured });

    var noScoredResults = R.overallScore([
        { score: null, weight: 1 },
        { score: null, weight: 3 }
    ]);
    assertEqual({ name: 'no scored results return an empty overall score', shouldbe: true, value: noScoredResults === null });

    var allCorrect = overall === 88 && withNotMeasured === 88 && noScoredResults === null;
    stepResult.setOutputMessage(allCorrect
        ? 'All STRY0015356 overall-score examples passed.'
        : 'One or more STRY0015356 overall-score examples failed.');
    return allCorrect;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
