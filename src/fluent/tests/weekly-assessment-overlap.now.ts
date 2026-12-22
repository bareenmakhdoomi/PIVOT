import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

Test({
    $id: Now.ID['atf-weekly-assessment-overlap'],
    name: 'PIVOT – Execute Now weekly assessment success and overlap',
    description: 'The weekly job script completes a new weekly assessment when nothing else runs; while an assessment is Running it starts no second assessment and a second run is refused.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-weekly-assessment-overlap-step'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
        var job = new GlideRecord('sysauto_script');
        job.addQuery('name', 'PIVOT weekly assessment');
        job.setLimit(1);
        job.query();
        var hasJob = job.next();
        assertEqual({ name: 'PIVOT weekly scheduled job exists', shouldbe: true, value: hasJob });
        if (!hasJob) return false;

        var running = new GlideRecord('x_enno_pivot_assessment');
        running.addQuery('status', 'IN', 'queued,running');
        running.setLimit(1);
        running.query();
        assertEqual({ name: 'no assessment is queued or running before success case', shouldbe: false, value: running.hasNext() });
        if (running.hasNext()) return false;

        // S244: the job's script (weeklyJob) is called directly. gs.executeNow starts it on another thread, and the
        // wait loop needed gs.sleep, which a scoped app may not call. The system log (syslog) is not readable from
        // the PIVOT scope, so the skip is checked through busyRun() and the assessment counts instead.
        var A = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/assessment.ts');
        var successStart = new GlideDateTime();
        A.weeklyJob();
        var completed = new GlideRecord('x_enno_pivot_assessment');
        completed.addQuery('trigger', 'weekly');
        completed.addQuery('sys_created_on', '>=', successStart.getValue());
        completed.orderByDesc('sys_created_on');
        completed.setLimit(1);
        completed.query();
        var hasCompleted = completed.next();
        assertEqual({ name: 'the weekly job completes a new weekly assessment', shouldbe: true, value: hasCompleted });
        if (!hasCompleted) return false;
        assertEqual({ name: 'new assessment is Complete or Completed with warnings', shouldbe: true, value: completed.getValue('status') === 'complete' || completed.getValue('status') === 'complete_with_warnings' });

        var assessment = new GlideRecord('x_enno_pivot_assessment');
        assessment.initialize();
        assessment.setValue('status', 'running');
        assessment.setValue('trigger', 'run_now');
        assessment.setValue('run_date', new GlideDateTime().getValue());
        var assessmentId = assessment.insert();
        assertEqual({ name: 'Running assessment fixture created', shouldbe: true, value: !!assessmentId });
        if (!assessmentId) return false;
        assessment.get(assessmentId);
        var assessmentNumber = assessment.getValue('number');

        var countAll = function () {
            var g = new GlideAggregate('x_enno_pivot_assessment');
            g.addAggregate('COUNT');
            g.query();
            g.next();
            return Number(g.getAggregate('COUNT'));
        };
        var before = countAll();
        try {
            var busy = A.busyRun();
            assertEqual({ name: 'the Running assessment blocks a new run', shouldbe: assessmentNumber, value: busy ? busy.number : '' });
            A.weeklyJob();
            assertEqual({ name: 'weekly job starts no second assessment', shouldbe: before, value: countAll() });
            var second = A.runAssessment('run_now', gs.getUserID());
            assertEqual({ name: 'a second run is refused while one is running', shouldbe: false, value: !!second.ok });
            assertEqual({ name: 'refusal names the running assessment', shouldbe: true, value: String(second.message).indexOf(assessmentNumber) !== -1 });
            assessment.get(assessmentId);
            assertEqual({ name: 'existing assessment remains Running', shouldbe: 'running', value: assessment.getValue('status') });
        } finally {
            if (assessment.get(assessmentId)) assessment.deleteRecord();
        }

        stepResult.setOutputMessage('The weekly job completed ' + completed.getValue('number') + '; while ' + assessmentNumber + ' was Running it started no second assessment.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})