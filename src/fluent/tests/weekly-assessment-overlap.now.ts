import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

Test({
    $id: Now.ID['atf-weekly-assessment-overlap'],
    name: 'PIVOT – Execute Now weekly assessment success and overlap',
    description: 'Execute Now completes a new weekly assessment with no overlap; with an assessment Running it creates no second assessment and logs the expected skip message.',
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

        var successStart = new GlideDateTime();
        gs.executeNow(job);
        var completed = null;
        for (var i = 0; i < 30; i++) {
            var candidate = new GlideRecord('x_enno_pivot_assessment');
            candidate.addQuery('trigger', 'weekly');
            candidate.addQuery('run_date', '>=', successStart.getValue());
            candidate.addQuery('status', 'IN', 'complete,complete_with_warnings');
            candidate.orderByDesc('run_date');
            candidate.setLimit(1);
            candidate.query();
            if (candidate.next()) { completed = candidate; break; }
            gs.sleep(1000);
        }
        assertEqual({ name: 'Execute Now completes a new weekly assessment', shouldbe: true, value: !!completed });
        if (!completed) return false;
        assertEqual({ name: 'new assessment is Complete or Completed with warnings', shouldbe: true, value: completed.getValue('status') === 'complete' || completed.getValue('status') === 'complete_with_warnings');

        var overlapStart = new GlideDateTime();
        var assessment = new GlideRecord('x_enno_pivot_assessment');
        assessment.initialize();
        assessment.setValue('status', 'running');
        assessment.setValue('trigger', 'run_now');
        assessment.setValue('run_date', overlapStart.getValue());
        var assessmentId = assessment.insert();
        assertEqual({ name: 'Running assessment fixture created', shouldbe: true, value: !!assessmentId });
        if (!assessmentId) return false;

        assessment.get(assessmentId);
        var assessmentNumber = assessment.getValue('number');
        var weeklyBefore = new GlideAggregate('x_enno_pivot_assessment');
        weeklyBefore.addQuery('trigger', 'weekly');
        weeklyBefore.addAggregate('COUNT');
        weeklyBefore.query();
        weeklyBefore.next();
        var weeklyCount = Number(weeklyBefore.getAggregate('COUNT'));

        try {
            gs.executeNow(job);
            gs.sleep(2000);

            var weeklyAfter = new GlideAggregate('x_enno_pivot_assessment');
            weeklyAfter.addQuery('trigger', 'weekly');
            weeklyAfter.addAggregate('COUNT');
            weeklyAfter.query();
            weeklyAfter.next();
            assertEqual({ name: 'weekly job starts no second assessment', shouldbe: weeklyCount, value: Number(weeklyAfter.getAggregate('COUNT')) });

            var log = new GlideRecord('syslog');
            log.addQuery('message', 'CONTAINS', 'PIVOT weekly run skipped: assessment already running');
            log.addQuery('message', 'CONTAINS', assessmentNumber);
            log.addQuery('sys_created_on', '>=', overlapStart.getValue());
            log.setLimit(1);
            log.query();
            assertEqual({ name: 'skip message is written to system log', shouldbe: true, value: log.hasNext() });

            assessment.get(assessmentId);
            assertEqual({ name: 'existing assessment remains Running', shouldbe: 'running', value: assessment.getValue('status') });
        } finally {
            assessment.get(assessmentId);
            assessment.deleteRecord();
        }

        stepResult.setOutputMessage('Weekly assessment was skipped while ' + assessmentNumber + ' was Running; the system log contains the skip message.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})