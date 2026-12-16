import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

export const stry0015451StatusLifecycle = Test({
    $id: Now.ID['atf-stry0015451-status-lifecycle'],
    name: 'PIVOT STRY0015451 – Assessment status lifecycle',
    description: 'Queues and runs an assessment, verifies the Queued and final display values, and checks audit history for the persisted Running transition.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015451-status-lifecycle-step'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var A = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/assessment.ts');
    var queued = A.queueAssessment('run_now', gs.getUserID());
    assertEqual({ name: 'Assessment queued', shouldbe: true, value: queued.ok && !!queued.sysId });
    if (!queued.ok || !queued.sysId) return false;

    var assessment = new GlideRecord('x_enno_pivot_assessment');
    var found = assessment.get(queued.sysId);
    assertEqual({ name: 'Queued assessment exists', shouldbe: true, value: found });
    if (!found) return false;
    assertEqual({ name: 'Queued status value', shouldbe: 'queued', value: assessment.getValue('status') });
    assertEqual({ name: 'Queued status display', shouldbe: 'Queued', value: assessment.getDisplayValue('status') });

    var run = A.run(queued.sysId);
    assertEqual({ name: 'Assessment run succeeds: ' + run.message, shouldbe: true, value: run.ok });
    found = assessment.get(queued.sysId);
    assertEqual({ name: 'Completed assessment exists', shouldbe: true, value: found });
    if (!found) return false;

    var status = assessment.getValue('status');
    var completed = status === 'complete' || status === 'complete_with_warnings';
    assertEqual({ name: 'Final status is Complete or Completed with warnings', shouldbe: true, value: completed });
    assertEqual({ name: 'Final status display is complete', shouldbe: true, value: /^(Complete|Completed with warnings)$/.test(assessment.getDisplayValue('status')) });

    var runningAudited = false;
    var completedAudited = false;
    var audit = new GlideRecord('sys_audit');
    audit.addQuery('tablename', 'x_enno_pivot_assessment');
    audit.addQuery('documentkey', queued.sysId);
    audit.addQuery('fieldname', 'status');
    audit.query();
    while (audit.next()) {
        var value = String(audit.getValue('newvalue') || '');
        if (value === 'running') runningAudited = true;
        if (value === 'complete' || value === 'complete_with_warnings') completedAudited = true;
    }
    assertEqual({ name: 'Running transition was persisted', shouldbe: true, value: runningAudited });
    assertEqual({ name: 'Completion transition was persisted', shouldbe: true, value: completedAudited });

    stepResult.setOutputMessage('Assessment status moved from Queued through audited Running to ' + assessment.getDisplayValue('status') + '.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})