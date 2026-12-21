import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'
import { admin, analyst } from '../roles/roles.now'

Test({
    $id: Now.ID['atf-stry0015457-weekly-schedule-access'],
    name: 'PIVOT STRY0015457 – Weekly schedule access',
    description: 'PIVOT admins can open the weekly assessment schedule and edit its day and time. Analysts cannot read or modify the scheduled job.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.createUser({
        $id: Now.ID['atf-stry0015457-weekly-schedule-admin'],
        firstName: 'ATF',
        lastName: 'Schedule Admin',
        fieldValues: {},
        groups: [],
        roles: [admin],
        impersonate: true,
    })
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015457-weekly-schedule-admin-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var job = new GlideRecordSecure('sysauto_script');
    var found = job.get('77843af778b5490eb3f20d46c4b09c5d');
    assertEqual({ name: 'PIVOT admin can open weekly assessment schedule', shouldbe: true, value: found && job.canRead() });
    assertEqual({ name: 'PIVOT admin can edit weekly assessment schedule', shouldbe: true, value: found && job.canWrite() });
    assertEqual({ name: 'PIVOT admin can change scheduled day', shouldbe: true, value: found && job.getElement('run_dayofweek').canWrite() });
    assertEqual({ name: 'PIVOT admin can change scheduled time', shouldbe: true, value: found && job.getElement('run_time').canWrite() });
    if (!found) return false;
    // S240: setValue on sysauto_script fields is refused from the PIVOT scope (cross-scope API policy); setDisplayValue is allowed,
    // so the original schedule is kept and restored as display values. ATF also rolls the change back.
    var originalDay = job.getDisplayValue('run_dayofweek');
    var originalTime = job.getDisplayValue('run_time');
    try {
        job.setDisplayValue('run_dayofweek', 'Saturday');
        job.setDisplayValue('run_time', '23:00:00');
        assertEqual({ name: 'PIVOT admin can save schedule changes', shouldbe: true, value: !!job.update() });

        var changed = new GlideRecordSecure('sysauto_script');
        var changedFound = changed.get('77843af778b5490eb3f20d46c4b09c5d');
        assertEqual({ name: 'saved day is Saturday', shouldbe: 'Saturday', value: changedFound ? changed.getDisplayValue('run_dayofweek') : '' });
        assertEqual({ name: 'saved time is 23:00:00', shouldbe: true, value: changedFound && /(?:^| )23:00:00$/.test(String(changed.getValue('run_time') || '')) });
    } finally {
        var restore = new GlideRecordSecure('sysauto_script');
        var restoreOk = restore.get('77843af778b5490eb3f20d46c4b09c5d');
        if (restoreOk) {
            restore.setDisplayValue('run_dayofweek', originalDay);
            restore.setDisplayValue('run_time', originalTime);
            restoreOk = !!restore.update();
        }
        assertEqual({ name: 'original weekly schedule restored', shouldbe: true, value: restoreOk });
    }
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
    atf.server.createUser({
        $id: Now.ID['atf-stry0015457-weekly-schedule-analyst'],
        firstName: 'ATF',
        lastName: 'Schedule Analyst',
        fieldValues: {},
        groups: [],
        roles: [analyst],
        impersonate: true,
    })
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015457-weekly-schedule-analyst-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var job = new GlideRecordSecure('sysauto_script');
    var found = job.get('77843af778b5490eb3f20d46c4b09c5d');
    assertEqual({ name: 'analyst cannot open weekly assessment schedule', shouldbe: false, value: found && job.canRead() });
    assertEqual({ name: 'analyst cannot edit weekly assessment schedule', shouldbe: false, value: found && job.canWrite() });
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
