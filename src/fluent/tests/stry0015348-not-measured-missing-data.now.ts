import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

Test({
    $id: Now.ID['atf-stry0015348-not-measured-missing-data'],
    name: 'PIVOT - Missing usage data is Not Measured',
    description: 'STRY0015348: verifies no actual value, an empty target, and target 0 produce no score and a Not Measured status.',
    active: true,
    failOnServerError: true,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015348-not-measured-missing-data-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var R = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/rules.ts');
    var capability = { licensed: false, installed: true, target: 500 };

    var noActual = R.scoreOf(capability, null);
    assertEqual({ name: 'no actual value has Not Measured status', shouldbe: 'not_measured', value: noActual.status });
    assertEqual({ name: 'no actual value has empty score', shouldbe: true, value: noActual.score === null });
    assertEqual({ name: 'no actual value has a clear reason', shouldbe: 'No measured value', value: noActual.reason });

    var noTarget = R.scoreOf({ licensed: false, installed: true, target: null }, 300);
    assertEqual({ name: 'actual with empty target has Not Measured status', shouldbe: 'not_measured', value: noTarget.status });
    assertEqual({ name: 'actual with empty target has empty score', shouldbe: true, value: noTarget.score === null });
    assertEqual({ name: 'actual with empty target has a clear reason', shouldbe: 'No target set', value: noTarget.reason });

    var zeroTarget = R.scoreOf({ licensed: false, installed: true, target: 0 }, 300);
    assertEqual({ name: 'target zero has Not Measured status', shouldbe: 'not_measured', value: zeroTarget.status });
    assertEqual({ name: 'target zero has empty score', shouldbe: true, value: zeroTarget.score === null });
    assertEqual({ name: 'target zero has a clear reason', shouldbe: 'No target set', value: zeroTarget.reason });

    var allCorrect = noActual.status === 'not_measured' && noActual.score === null &&
        noTarget.status === 'not_measured' && noTarget.score === null &&
        zeroTarget.status === 'not_measured' && zeroTarget.score === null;
    stepResult.setOutputMessage(allCorrect
        ? 'No actual, empty target, and target zero all remain Not Measured with no score.'
        : 'One or more missing-data scoring cases failed.');
    return allCorrect;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
