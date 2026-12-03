import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

Test({
    $id: Now.ID['atf-stry0015336-metric-engine'],
    name: 'PIVOT - Metric engine measures active Capabilities and validates assessments',
    description: 'STRY0015336: verifies active-only Result creation and that invalid assessment ids log an error without writing Results.',
    active: true,
    failOnServerError: true,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015336-metric-engine-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var CAP = 'x_enno_pivot_capability';
    var ASSESSMENT = 'x_enno_pivot_assessment';
    var RESULT = 'x_enno_pivot_result';
    var tag = 'ATF_STRY0015336_' + new GlideDateTime().getNumericValue();
    var assessmentId = '';
    var capabilityIds = [];
    var removeByIds = function(table, ids) {
        if (!ids.length) return;
        var row = new GlideRecord(table);
        row.addQuery('sys_id', 'IN', ids.join(','));
        row.query();
        while (row.next()) row.deleteRecord();
    };
    var resultExists = function(id, assessment) {
        var row = new GlideRecord(RESULT);
        row.addQuery('assessment', assessment);
        row.addQuery('capability', id);
        row.setLimit(1);
        row.query();
        return row.next();
    };
    try {
        var errorStart = new GlideDateTime().getValue();
        var engine = new x_enno_pivot.PivotMetricEngine();
        engine.run('');
        var invalidId = '00000000000000000000000000000000';
        engine.run(invalidId);

        var noInvalidResults = new GlideRecord(RESULT);
        noInvalidResults.addQuery('assessment', invalidId);
        noInvalidResults.query();
        var invalidResultCount = 0;
        while (noInvalidResults.next()) invalidResultCount++;
        assertEqual({ name: 'invalid assessment writes no Results', shouldbe: 0, value: invalidResultCount });

        var errors = new GlideRecord('syslog');
        errors.addQuery('message', 'PivotMetricEngine: assessment not found');
        errors.addQuery('sys_created_on', '>=', errorStart);
        errors.query();
        var errorCount = 0;
        while (errors.next()) errorCount++;
        assertEqual({ name: 'empty and invalid assessments log the required error', shouldbe: true, value: errorCount >= 2 });

        var assessment = new GlideRecord(ASSESSMENT);
        assessment.initialize();
        assessment.setValue('status', 'running');
        assessment.setValue('trigger', 'run_now');
        assessmentId = String(assessment.insert() || '');
        assertEqual({ name: 'measurement assessment fixture created', shouldbe: true, value: !!assessmentId });
        if (!assessmentId) return false;

        var makeCapability = function(name, active) {
            var cap = new GlideRecord(CAP);
            cap.initialize();
            cap.setValue('name', tag + '_' + name);
            cap.setValue('source', 'manual');
            cap.setValue('active', active);
            cap.setValue('installed', true);
            cap.setValue('measure_table', '');
            cap.setValue('target_value', 10);
            cap.setValue('weight', 1);
            var id = cap.insert();
            if (id) capabilityIds.push(String(id));
            return id ? String(id) : '';
        };
        var activeId = makeCapability('active', true);
        var inactiveId = makeCapability('inactive', false);
        assertEqual({ name: 'active and inactive capability fixtures created', shouldbe: true, value: !!activeId && !!inactiveId });
        if (!activeId || !inactiveId) return false;

        var summary = engine.run(assessmentId);
        var activeHasResult = resultExists(activeId, assessmentId);
        var inactiveHasResult = resultExists(inactiveId, assessmentId);
        assertEqual({ name: 'engine processes active capabilities', shouldbe: true, value: summary.count >= 1 });
        assertEqual({ name: 'active capability receives a Result', shouldbe: true, value: activeHasResult });
        assertEqual({ name: 'inactive capability receives no Result', shouldbe: false, value: inactiveHasResult });
        stepResult.setOutputMessage('Active fixture measured=' + activeHasResult + '; inactive fixture skipped=' + !inactiveHasResult +
            '; invalid assessment error entries=' + errorCount + '.');
        return summary.count >= 1 && activeHasResult && !inactiveHasResult && errorCount >= 2 && invalidResultCount === 0;
    } finally {
        if (assessmentId) {
            var results = new GlideRecord(RESULT);
            results.addQuery('assessment', assessmentId);
            results.query();
            while (results.next()) results.deleteRecord();
        }
        removeByIds(CAP, capabilityIds);
        if (assessmentId) removeByIds(ASSESSMENT, [assessmentId]);
    }
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})