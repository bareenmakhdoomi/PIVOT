import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

Test({
    $id: Now.ID['atf-weekly-assessment-overlap'],
    name: 'PIVOT – Weekly assessment skips overlapping run',
    description: 'With an assessment Running, the weekly job creates no second assessment and records the expected skip message in the system log.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-weekly-assessment-overlap-step'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var A = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/assessment.ts');
    var start = new GlideDateTime();
    var assessment = new GlideRecord('x_enno_pivot_assessment');
    assessment.initialize();
    assessment.setValue('status', 'running');
    assessment.setValue('trigger', 'run_now');
    assessment.setValue('run_date', start.getValue());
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
        A.weeklyJob();

        var weeklyAfter = new GlideAggregate('x_enno_pivot_assessment');
        weeklyAfter.addQuery('trigger', 'weekly');
        weeklyAfter.addAggregate('COUNT');
        weeklyAfter.query();
        weeklyAfter.next();
        assertEqual({ name: 'weekly job starts no second assessment', shouldbe: weeklyCount, value: Number(weeklyAfter.getAggregate('COUNT')) });

        var log = new GlideRecord('syslog');
        log.addQuery('message', 'CONTAINS', 'PIVOT weekly run skipped: assessment already running');
        log.addQuery('message', 'CONTAINS', assessmentNumber);
        log.addQuery('sys_created_on', '>=', start.getValue());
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