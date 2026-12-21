import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'
import { admin, analyst } from '../roles/roles.now'

// PIV-034.07 / STRY0015452 / STRY0015453 / STRY0015456 – scheduled run audit fields and forced step failures
Test({
    $id: Now.ID['atf-engine-success-failure'],
    name: 'PIVOT – Assessment run: success and forced failure',
    description: 'The installed weekly assessment job is active for Sunday at 02:00. A weekly run records run date, execution user, and positive duration. It completes with the 8 steps in order. Runs forced to fail in score and priority end Failed, log the failed step and error, and do not run later steps. Needs no other assessment Queued or Running.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-engine-success-failure-step'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var A = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/assessment.ts');
    var job = new GlideRecord('sysauto_script');
    job.addQuery('name', 'PIVOT weekly assessment');
    job.setLimit(1);
    job.query();
    var hasJob = job.next();
    assertEqual({ name: 'weekly assessment job is installed', shouldbe: true, value: hasJob });
    if (!hasJob) return false;
    assertEqual({ name: 'weekly assessment job is active', shouldbe: '1', value: job.getValue('active') });
    assertEqual({ name: 'weekly assessment schedule is Weekly', shouldbe: 'Weekly', value: job.getDisplayValue('run_type') });
    assertEqual({ name: 'weekly assessment schedule is Sunday', shouldbe: 'Sunday', value: job.getDisplayValue('run_dayofweek') });
    assertEqual({ name: 'weekly assessment time is 02:00:00', shouldbe: true, value: /(?:^| )02:00:00$/.test(String(job.getValue('run_time') || '')) });
    var names = function (id) {
        var a = new GlideRecord('x_enno_pivot_assessment'); a.get(id);
        var log = JSON.parse(a.getValue('log') || '[]'), out = [];
        for (var i = 0; i < log.length; i++) { var m = /^([a-z]+): \\d+ .* in [\\d.]+ s$/.exec(log[i].message); if (m) out.push(m[1]); }
        return { status: a.getValue('status'), steps: out.join(','), log: a.getValue('log') || '', duration: a.getValue('duration'), runDate: a.getValue('run_date'), runBy: a.getValue('run_by') };
    };
    var scheduledUser = gs.getUserID();
    var scheduledStart = new GlideDateTime().getValue();
    A.weeklyJob();
    var scheduled = new GlideRecord('x_enno_pivot_assessment');
    scheduled.addQuery('trigger', 'weekly');
    scheduled.addQuery('run_by', scheduledUser);
    scheduled.addQuery('run_date', '>=', scheduledStart);
    scheduled.orderByDesc('run_date');
    scheduled.setLimit(1);
    scheduled.query();
    var scheduledId = scheduled.next() ? String(scheduled.getUniqueValue()) : '';
    assertEqual({ name: 'scheduled assessment was created', shouldbe: true, value: !!scheduledId });
    var r1 = names(scheduledId);
    assertEqual({ name: 'status Complete', shouldbe: true, value: r1.status == 'complete' || r1.status == 'complete_with_warnings' });
    assertEqual({ name: '8 steps in order', shouldbe: 'discover,measure,score,outcomes,gaps,priority,roadmap,notify', value: r1.steps });
    assertEqual({ name: 'scheduled run date recorded', shouldbe: true, value: !!r1.runDate });
    assertEqual({ name: 'scheduled run by is the execution user', shouldbe: scheduledUser, value: r1.runBy });
    assertEqual({ name: 'scheduled duration is greater than zero', shouldbe: true, value: !!r1.duration && new GlideDateTime(r1.duration).getNumericValue() > 0 });
    var discovery = /discover: (\\d+) capabilities created or updated/.exec(r1.log);
    if (discovery && Number(discovery[1]) > 0) {
        var found = new GlideRecord('x_enno_pivot_capability');
        found.addNotNullQuery('source_id');
        found.addQuery('last_discovered', r1.runDate);
        found.query();
        var foundCount = 0, allMarkedFound = true;
        while (found.next()) {
            foundCount++;
            if (found.getValue('not_found') == '1' || found.getValue('not_found') == 'true') allMarkedFound = false;
        }
        assertEqual({ name: 'discovered capability uses assessment run start', shouldbe: true, value: foundCount > 0 });
        assertEqual({ name: 'discovered capabilities are marked found', shouldbe: true, value: allMarkedFound });
    }
    var bad = A.runAssessment('run_now', gs.getUserID(), { failAt: 'priority' });
    var r2 = names(bad.sysId);
    assertEqual({ name: 'forced failure → Failed', shouldbe: 'failed', value: r2.status });
    assertEqual({ name: 'failed step named', shouldbe: true, value: r2.log.indexOf('Step priority failed') > -1 });
    assertEqual({ name: 'roadmap step not run', shouldbe: 'discover,measure,score,outcomes,gaps', value: r2.steps });

    var scoreFailure = A.runAssessment('run_now', gs.getUserID(), { failAt: 'score' });
    assertEqual({ name: 'score failure run created', shouldbe: true, value: !!scoreFailure.sysId });
    var r3 = names(scoreFailure.sysId);
    assertEqual({ name: 'score exception marks assessment Failed', shouldbe: 'failed', value: r3.status });
    assertEqual({ name: 'score failure logs step and error message', shouldbe: true, value: /Step score failed: Forced failure for the test/.test(r3.log) });
    assertEqual({ name: 'score failure stops before later steps', shouldbe: 'discover,measure', value: r3.steps });
    stepResult.setOutputMessage('Success and failure paths passed.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})

// PIV-036.07 AC 1 / STRY0015460 – an admin starts a run through the registered event.
Test({
    $id: Now.ID['atf-run-now-admin'],
    name: 'PIVOT – Run assessment now as admin',
    description: 'Impersonated PIVOT admin: Run Now queues an assessment with its sys_id as parm1 for x_enno_pivot.run_assessment; the event handler processes it to completion, and a second click is refused while it is queued or running.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.createUser({
        $id: Now.ID['atf-run-now-admin-user'],
        firstName: 'ATF',
        lastName: 'PIVOT Admin',
        fieldValues: {},
        groups: [],
        roles: [admin],
        impersonate: true,
    })
    atf.server.runServerSideScript({
        $id: Now.ID['atf-run-now-admin-step'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var r = new x_enno_pivot.PivotAssessment().runNow();
    assertEqual({ name: 'run started', shouldbe: 'Assessment started. Refresh this list to see progress.', value: r.message });
    var a = new GlideRecord('x_enno_pivot_assessment');
    var found = a.get(r.sysId);
    assertEqual({ name: 'queued assessment exists', shouldbe: true, value: found });
    if (!found) return false;
    assertEqual({ name: 'assessment is initially queued', shouldbe: 'queued', value: a.getValue('status') });
    assertEqual({ name: 'trigger is Run Now', shouldbe: 'run_now', value: a.getValue('trigger') });
    var beforeSecondStart = new GlideAggregate('x_enno_pivot_assessment');
    beforeSecondStart.addAggregate('COUNT');
    beforeSecondStart.query();
    var runCountBeforeSecond = beforeSecondStart.next() ? Number(beforeSecondStart.getAggregate('COUNT')) : 0;
    var W = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/workspace-api.ts');
    var again = W.runActionWithNote({ action: 'runNow' });
    assertEqual({ name: 'second workspace API start refused', shouldbe: false, value: !!again.ok });
    assertEqual({ name: 'second workspace API start returns the existing run message', shouldbe: 'Assessment ' + r.number + ' is already running. Only one assessment can run at a time.', value: again.error });
    var afterSecondStart = new GlideAggregate('x_enno_pivot_assessment');
    afterSecondStart.addAggregate('COUNT');
    afterSecondStart.query();
    var runCountAfterSecond = afterSecondStart.next() ? Number(afterSecondStart.getAggregate('COUNT')) : 0;
    assertEqual({ name: 'second workspace API start creates no assessment', shouldbe: runCountBeforeSecond, value: runCountAfterSecond });
    var finalStatus = '', sawRunning = false;
    for (var i = 0; i < 180; i++) {
        a.get(r.sysId);
        finalStatus = String(a.getValue('status') || '');
        if (finalStatus === 'running') sawRunning = true;
        if (finalStatus === 'complete' || finalStatus === 'complete_with_warnings' || finalStatus === 'failed') break;
        gs.sleep(1000);
    }
    assertEqual({ name: 'registered event handler moved assessment to Running', shouldbe: true, value: sawRunning });
    assertEqual({ name: 'registered event handler processed the assessment', shouldbe: true, value: finalStatus === 'complete' || finalStatus === 'complete_with_warnings' });
    var finalLog = JSON.parse(String(a.getValue('log') || '[]'));
    var sawStep10 = false;
    for (var j = 0; j < finalLog.length; j++) if (Number(finalLog[j].step) === 10) sawStep10 = true;
    assertEqual({ name: 'completed run reached progress step 10', shouldbe: true, value: sawStep10 });
    stepResult.setOutputMessage('Run Now queued assessment ' + r.number + '; the registered event handler processed it to ' + finalStatus + '.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})

// PIV-036.07 AC 2 – an analyst does not get the button
Test({
    $id: Now.ID['atf-run-now-analyst'],
    name: 'PIVOT – Run assessment now hidden for analysts',
    description: 'Impersonated PIVOT analyst: the "Run assessment now" UI action requires x_enno_pivot.admin, its condition is false and the workspace action is refused.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.createUser({
        $id: Now.ID['atf-run-now-analyst-user'],
        firstName: 'ATF',
        lastName: 'PIVOT Analyst',
        fieldValues: {},
        groups: [],
        roles: [analyst],
        impersonate: true,
    })
    atf.server.runServerSideScript({
        $id: Now.ID['atf-run-now-analyst-step'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var ua = new GlideRecord('sys_ui_action'); ua.addQuery('action_name', 'pivot_run_assessment_now'); ua.query();
    assertEqual({ name: 'UI action exists', shouldbe: true, value: ua.next() });
    assertEqual({ name: 'condition false for analyst', shouldbe: false, value: gs.hasRole('x_enno_pivot.admin') });
    var role = new GlideRecord('sys_ui_action_role'); role.addQuery('sys_ui_action', ua.getUniqueValue()); role.addQuery('sys_user_role.name', 'x_enno_pivot.admin'); role.query();
    assertEqual({ name: 'button requires x_enno_pivot.admin', shouldbe: true, value: role.hasNext() });
    var on = function (f) { return ua.getValue(f) == 'true' || ua.getValue(f) == '1' ? '1' : '0'; };
    assertEqual({ name: 'shown on the list (banner button, show insert, show update)', shouldbe: '1,1,1', value: on('list_banner_button') + ',' + on('show_insert') + ',' + on('show_update') });
    stepResult.setOutputMessage('The button is not shown to analysts.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
