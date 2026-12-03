import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

Test({
    $id: Now.ID['atf-stry0015338-lookback-window'],
    name: 'PIVOT - Capability measurement applies the configured date look-back',
    description: 'STRY0015338: directly verifies sys_created_on, a scoped alternate date field, and the 90-day system-property fallback with its assessment log entry.',
    active: true,
    failOnServerError: true,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015338-lookback-window-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var A = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/assessment.ts');
    var TABLE = 'x_enno_pivot_security_test_log';
    var CAP = 'x_enno_pivot_capability';
    var RESULT = 'x_enno_pivot_result';
    var ASSESSMENT = 'x_enno_pivot_assessment';
    var TAG = 'ATF_STRY0015338_' + new GlideDateTime().getNumericValue();
    var oldDate = new GlideDateTime();
    oldDate.addDaysUTC(-120);
    var sourceIds = [], capabilityIds = [], assessmentId = '';
    var removeByIds = function(table, ids) {
        if (!ids.length) return;
        var row = new GlideRecord(table);
        row.addQuery('sys_id', 'IN', ids.join(','));
        row.query();
        while (row.next()) row.deleteRecord();
    };
    var removeByField = function(table, field, value) {
        if (!value) return;
        var row = new GlideRecord(table);
        row.addQuery(field, value);
        row.query();
        while (row.next()) row.deleteRecord();
    };
    try {
        var makeSource = function(label, oldCreated, oldTested) {
            var row = new GlideRecord(TABLE);
            row.initialize();
            row.setValue('check_name', TAG + '_' + label);
            row.setValue('result', 'pass');
            row.setValue('role', 'x_enno_pivot.admin');
            row.setValue('table_name', CAP);
            row.setValue('expected_result', 'STRY0015338 look-back fixture');
            row.setValue('tested_at', oldTested ? oldDate.getValue() : new GlideDateTime().getValue());
            var id = row.insert();
            if (!id) return '';
            sourceIds.push(String(id));
            if (oldCreated) {
                row.get(id);
                row.autoSysFields(false);
                row.setValue('sys_created_on', oldDate.getValue());
                row.update();
            }
            return String(id);
        };
        var recent = makeSource('recent', false, false);
        var recentCreatedOldTested = makeSource('recent_created_old_tested', false, true);
        var oldCreatedOldTested = makeSource('old_created_old_tested', true, true);
        assertEqual({ name: 'three scoped fixture records created', shouldbe: true, value: !!recent && !!recentCreatedOldTested && !!oldCreatedOldTested });
        if (!recent || !recentCreatedOldTested || !oldCreatedOldTested) return false;

        var makeCapability = function(name, dateField, daysBack) {
            var cap = new GlideRecord(CAP);
            cap.initialize();
            cap.setValue('name', TAG + '_' + name);
            cap.setValue('source', 'manual');
            cap.setValue('active', true);
            cap.setValue('installed', true);
            cap.setValue('measure_table', TABLE);
            cap.setValue('measure_filter', 'check_nameSTARTSWITH' + TAG);
            cap.setValue('date_field', dateField);
            cap.setValue('days_back', daysBack === null ? '' : daysBack);
            cap.setValue('target_value', 10);
            cap.setValue('weight', 1);
            var id = cap.insert();
            if (id) capabilityIds.push(String(id));
            return id ? String(id) : '';
        };
        var createdCap = makeCapability('created_window', 'sys_created_on', 90);
        var testedCap = makeCapability('tested_window', 'tested_at', 30);
        var defaultCap = makeCapability('default_window', 'sys_created_on', null);
        assertEqual({ name: 'three capability fixtures created', shouldbe: true, value: !!createdCap && !!testedCap && !!defaultCap });
        if (!createdCap || !testedCap || !defaultCap) return false;

        var defaultDays = Number(gs.getProperty('x_enno_pivot.default_days_back', '90')) || 90;
        assertEqual({ name: 'PIVOT default look-back is 90 days', shouldbe: 90, value: defaultDays });
        var assessment = new GlideRecord(ASSESSMENT);
        assessment.initialize();
        assessment.setValue('status', 'running');
        assessment.setValue('trigger', 'run_now');
        assessmentId = String(assessment.insert() || '');
        assertEqual({ name: 'measurement assessment created', shouldbe: true, value: !!assessmentId });
        if (!assessmentId) return false;

        var measured = A._measure(assessmentId, { capabilityIds: capabilityIds });
        assertEqual({ name: 'measurement step processes the three fixtures', shouldbe: 3, value: measured.count });
        var actualFor = function(capability) {
            var result = new GlideRecord(RESULT);
            result.addQuery('assessment', assessmentId);
            result.addQuery('capability', capability);
            result.setLimit(1);
            result.query();
            return result.next() ? Number(result.getValue('actual_value')) : null;
        };
        var daysFor = function(capability) {
            var result = new GlideRecord(RESULT);
            result.addQuery('assessment', assessmentId);
            result.addQuery('capability', capability);
            result.setLimit(1);
            result.query();
            return result.next() ? Number(result.getValue('days_back')) : null;
        };
        assertEqual({ name: 'AC1 sys_created_on counts only the last 90 days', shouldbe: 2, value: actualFor(createdCap) });
        assertEqual({ name: 'AC2 tested_at is queried instead of sys_created_on', shouldbe: 1, value: actualFor(testedCap) });
        assertEqual({ name: 'AC3 blank Days back uses the 90-day property', shouldbe: 2, value: actualFor(defaultCap) });
        assertEqual({ name: 'AC3 fallback days are stored on the Result', shouldbe: 90, value: daysFor(defaultCap) });

        var assessmentLog = new GlideRecord(ASSESSMENT);
        assessmentLog.get(assessmentId);
        var log = JSON.parse(assessmentLog.getValue('log') || '[]');
        var defaultLogged = false;
        for (var i = 0; i < log.length; i++) {
            if (log[i].step === 3 && log[i].level === 'info' &&
                log[i].message.indexOf('Using default look-back of 90 days from x_enno_pivot.default_days_back for ' + TAG + '_default_window.') === 0) {
                defaultLogged = true;
                break;
            }
        }
        assertEqual({ name: 'AC3 assessment log records the default fallback', shouldbe: true, value: defaultLogged });
        stepResult.setOutputMessage('AC1 sys_created_on=2; AC2 tested_at=1; AC3 default=90 days and logged=' + defaultLogged + '.');
        return measured.count === 3 && defaultDays === 90 && actualFor(createdCap) === 2 &&
            actualFor(testedCap) === 1 && actualFor(defaultCap) === 2 && daysFor(defaultCap) === 90 && defaultLogged;
    } finally {
        if (assessmentId) removeByField(RESULT, 'assessment', assessmentId);
        removeByIds(CAP, capabilityIds);
        removeByIds(TABLE, sourceIds);
        if (assessmentId) removeByIds(ASSESSMENT, [assessmentId]);
    }
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
