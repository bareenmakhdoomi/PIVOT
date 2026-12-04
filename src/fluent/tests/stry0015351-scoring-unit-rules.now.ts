import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

Test({
    $id: Now.ID['atf-stry0015351-scoring-unit-rules'],
    name: 'PIVOT - Unit test four capability scoring rules',
    description: 'STRY0015351: unit tests actual/target scoring, capping at 100, licensed-but-not-installed, and missing target Not Measured behavior.',
    active: true,
    failOnServerError: true,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015351-scoring-unit-rules-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var R = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/rules.ts');

    var normal = R.scoreOf({ licensed: false, installed: true, target: 500 }, 250);
    assertEqual({ name: 'actual 250 divided by target 500 scores 50', shouldbe: 50, value: normal.score });
    assertEqual({ name: 'normal score status is measured', shouldbe: 'measured', value: normal.status });

    var capped = R.scoreOf({ licensed: false, installed: true, target: 500 }, 800);
    assertEqual({ name: 'actual 800 divided by target 500 is capped at 100', shouldbe: 100, value: capped.score });
    assertEqual({ name: 'capped score status is measured', shouldbe: 'measured', value: capped.status });

    var notInstalled = R.scoreOf({ licensed: true, installed: false, target: 500 }, 250);
    assertEqual({ name: 'licensed but not installed scores 0', shouldbe: 0, value: notInstalled.score });
    assertEqual({ name: 'licensed but not installed status is not_installed', shouldbe: 'not_installed', value: notInstalled.status });

    var noTarget = R.scoreOf({ licensed: false, installed: true, target: null }, 300);
    assertEqual({ name: 'capability with no target is Not Measured', shouldbe: 'not_measured', value: noTarget.status });
    assertEqual({ name: 'capability with no target has no score', shouldbe: true, value: noTarget.score === null });
    assertEqual({ name: 'no-target reason is clear', shouldbe: 'No target set', value: noTarget.reason });

    var allCorrect = normal.score === 50 && normal.status === 'measured' &&
        capped.score === 100 && capped.status === 'measured' &&
        notInstalled.score === 0 && notInstalled.status === 'not_installed' &&
        noTarget.status === 'not_measured' && noTarget.score === null;
    stepResult.setOutputMessage(allCorrect
        ? 'All four capability scoring rules passed.'
        : 'One or more scoring rules failed.');
    return allCorrect;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
