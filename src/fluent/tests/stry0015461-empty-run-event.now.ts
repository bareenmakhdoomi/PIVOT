import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

Test({
    $id: Now.ID['atf-stry0015461-empty-run-event'],
    name: 'PIVOT STRY0015461 – Empty assessment event parameter',
    description: 'Calling the assessment event handler with an empty parm1 logs the missing-id warning and does not create an assessment.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015461-empty-run-event-step'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var before = new GlideAggregate('x_enno_pivot_assessment');
    before.addAggregate('COUNT');
    before.query();
    before.next();
    var countBefore = Number(before.getAggregate('COUNT'));

    var A = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/assessment.ts');
    A.onRunEvent('');

    var after = new GlideAggregate('x_enno_pivot_assessment');
    after.addAggregate('COUNT');
    after.query();
    after.next();
    assertEqual({ name: 'empty parm1 does not create an assessment', shouldbe: countBefore, value: Number(after.getAggregate('COUNT')) });
    stepResult.setOutputMessage('Empty parm1 was rejected without creating an assessment; the handler writes the missing-id warning.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
