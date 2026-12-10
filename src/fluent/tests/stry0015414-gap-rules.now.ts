import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

export const stry0015414GapRuleThresholds = Test({
    $id: Now.ID['atf-stry0015414-gap-rules'],
    name: 'PIVOT STRY0015414 – Gap rule boundaries and score threshold override',
    description: 'Checks both sides of the Shelfware, Idle licences, Low adoption and Not measured rules, then changes x_enno_pivot.gap.score_threshold from 40 to 50 and verifies score 45 creates Low adoption. Fixtures and property values are cleaned up in finally.',
    active: true,
    failOnServerError: true,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015414-gap-rules-step'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var G = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/gaps.ts');
    var R = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/rules.ts');
    var CAP = 'x_enno_pivot_capability';
    var ASM = 'x_enno_pivot_assessment';
    var RESULT = 'x_enno_pivot_result';
    var OPP = 'x_enno_pivot_opportunity';
    var scoreProperty = 'x_enno_pivot.gap.score_threshold';
    var utilizationProperty = 'x_enno_pivot.gap.utilization_threshold';
    var capabilityIds = [];
    var assessmentId = '';
    var originals = {};
    var tag = 'ATF_STRY0015414_' + new GlideDateTime().getNumericValue();

    var captureProperty = function(name) {
        var property = new GlideRecord('sys_properties');
        if (!property.get('name', name)) throw new Error('Required property is missing: ' + name);
        originals[name] = String(property.getValue('value'));
    };
    var setProperty = function(name, value) {
        var property = new GlideRecord('sys_properties');
        if (!property.get('name', name)) throw new Error('Required property is missing: ' + name);
        property.setValue('value', String(value));
        if (!property.update()) throw new Error('Could not update property ' + name);
        gs.setProperty(name, String(value));
        if (String(gs.getProperty(name, '')) !== String(value))
            throw new Error('Property value did not take effect: ' + name);
    };
    var makeCapability = function(label, fields, resultFields) {
        var capability = new GlideRecord(CAP);
        capability.initialize();
        capability.setValue('name', tag + '_' + label);
        capability.setValue('source', 'manual');
        capability.setValue('active', true);
        capability.setValue('licensed', false);
        capability.setValue('installed', true);
        capability.setValue('entitled_count', 100);
        capability.setValue('allocated_count', 80);
        for (var key in fields) capability.setValue(key, fields[key]);
        var id = String(capability.insert() || '');
        if (!id) throw new Error('Could not create fixture capability ' + label);
        capabilityIds.push(id);

        if (resultFields) {
            var result = new GlideRecord(RESULT);
            result.initialize();
            result.setValue('assessment', assessmentId);
            result.setValue('capability', id);
            for (var field in resultFields) result.setValue(field, resultFields[field]);
            if (!result.insert()) throw new Error('Could not create fixture result ' + label);
        }
        return id;
    };
    var opportunityCount = function(capabilityId, type) {
        var opportunity = new GlideRecord(OPP);
        opportunity.addQuery('capability', capabilityId);
        opportunity.addQuery('type', type);
        opportunity.query();
        return opportunity.getRowCount();
    };
    var removeByCapability = function(table, ids) {
        if (!ids.length) return true;
        var rows = new GlideRecord(table);
        rows.addQuery('capability', 'IN', ids.join(','));
        rows.query();
        var ok = true;
        while (rows.next()) if (!rows.deleteRecord()) ok = false;
        return ok;
    };
    var restoreProperty = function(name) {
        if (originals[name] === undefined) return true;
        try {
            var property = new GlideRecord('sys_properties');
            if (!property.get('name', name)) return false;
            property.setValue('value', originals[name]);
            if (!property.update()) return false;
            gs.setProperty(name, originals[name]);
            return String(gs.getProperty(name, '')) === originals[name];
        } catch (e) {
            gs.error('STRY0015414 could not restore ' + name + ': ' + e);
            return false;
        }
    };

    try {
        captureProperty(scoreProperty);
        captureProperty(utilizationProperty);
        assertEqual({ name: 'score threshold defaults to 40', shouldbe: '40', value: R.PROPERTIES.low_score_threshold.def });

        setProperty(scoreProperty, '40');
        setProperty(utilizationProperty, '60');

        var assessment = new GlideRecord(ASM);
        assessment.initialize();
        assessment.setValue('status', 'complete');
        assessment.setValue('trigger', 'run_now');
        assessmentId = String(assessment.insert() || '');
        if (!assessmentId) throw new Error('Could not create fixture assessment');
        assessment.get(assessmentId);
        var assessmentNumber = String(assessment.getValue('number'));

        var shelfFail = makeCapability('shelfware-fail', { licensed: true, installed: false }, null);
        var shelfPassInstalled = makeCapability('shelfware-pass-installed', { licensed: true, installed: true }, { score: 80, utilization: 80 });
        var shelfPassUnlicensed = makeCapability('shelfware-pass-unlicensed', { licensed: false, installed: false }, null);
        var idleFail = makeCapability('idle-fail-45', { licensed: true, installed: true, allocated_count: 45 }, { score: 80, utilization: 45 });
        var idlePass = makeCapability('idle-pass-60', { licensed: true, installed: true, allocated_count: 60 }, { score: 80, utilization: 60 });
        var lowFail = makeCapability('low-adoption-fail-32', { licensed: false, installed: true }, { score: 32, utilization: '' });
        var lowPass = makeCapability('low-adoption-pass-40', { licensed: false, installed: true }, { score: 40, utilization: '' });
        var lowOverride = makeCapability('low-adoption-override-45', { licensed: false, installed: true }, { score: 45, utilization: '' });
        var notMeasuredFail = makeCapability('not-measured-no-result', { licensed: true, installed: true }, null);
        var notMeasuredPass = makeCapability('not-measured-has-score', { licensed: true, installed: true }, { score: 80, utilization: 80 });
        assertEqual({ name: 'all fixture capabilities created', shouldbe: 10, value: capabilityIds.length });

        var noop = function() {};
        var firstRun = G.runGapRules(assessmentId, assessmentNumber, noop, capabilityIds);
        assertEqual({ name: 'initial scoped gap run has no errors', shouldbe: 0, value: firstRun.errors });

        assertEqual({ name: 'Shelfware below installed boundary creates opportunity', shouldbe: 1, value: opportunityCount(shelfFail, 'shelfware') });
        assertEqual({ name: 'installed capability does not create Shelfware', shouldbe: 0, value: opportunityCount(shelfPassInstalled, 'shelfware') });
        assertEqual({ name: 'unlicensed capability does not create Shelfware', shouldbe: 0, value: opportunityCount(shelfPassUnlicensed, 'shelfware') });
        assertEqual({ name: '45% utilization creates Idle licences', shouldbe: 1, value: opportunityCount(idleFail, 'idle_licences') });
        assertEqual({ name: '60% utilization does not create Idle licences', shouldbe: 0, value: opportunityCount(idlePass, 'idle_licences') });
        assertEqual({ name: 'score 32 creates Low adoption', shouldbe: 1, value: opportunityCount(lowFail, 'low_adoption') });
        assertEqual({ name: 'score 40 does not create Low adoption', shouldbe: 0, value: opportunityCount(lowPass, 'low_adoption') });
        assertEqual({ name: 'score 45 does not create Low adoption at threshold 40', shouldbe: 0, value: opportunityCount(lowOverride, 'low_adoption') });
        assertEqual({ name: 'missing Result creates Not measured', shouldbe: 1, value: opportunityCount(notMeasuredFail, 'not_measured') });
        assertEqual({ name: 'measured score does not create Not measured', shouldbe: 0, value: opportunityCount(notMeasuredPass, 'not_measured') });
        assertEqual({ name: 'Shelfware capability does not also create Not measured', shouldbe: 0, value: opportunityCount(shelfFail, 'not_measured') });

        setProperty(scoreProperty, '50');
        var secondRun = G.runGapRules(assessmentId, assessmentNumber, noop, capabilityIds);
        assertEqual({ name: 'threshold override scoped gap run has no errors', shouldbe: 0, value: secondRun.errors });
        assertEqual({ name: 'score threshold 50 creates Low adoption for score 45', shouldbe: 1, value: opportunityCount(lowOverride, 'low_adoption') });
        stepResult.setOutputMessage('STRY0015414: all four gap-rule boundaries and score threshold override passed.');
        return true;
    } finally {
        var cleanupOk = true;
        var cleanup = function(action) {
            try { if (!action()) cleanupOk = false; }
            catch (e) { cleanupOk = false; gs.error('STRY0015414 cleanup failed: ' + e); }
        };
        cleanup(function() { return removeByCapability(OPP, capabilityIds); });
        cleanup(function() { return removeByCapability(RESULT, capabilityIds); });
        cleanup(function() {
            if (!assessmentId) return true;
            var assessmentToDelete = new GlideRecord(ASM);
            return !assessmentToDelete.get(assessmentId) || !!assessmentToDelete.deleteRecord();
        });
        cleanup(function() {
            if (!capabilityIds.length) return true;
            var capabilities = new GlideRecord(CAP);
            capabilities.addQuery('sys_id', 'IN', capabilityIds.join(','));
            capabilities.query();
            var ok = true;
            while (capabilities.next()) if (!capabilities.deleteRecord()) ok = false;
            return ok;
        });
        cleanupOk = restoreProperty(scoreProperty) && cleanupOk;
        cleanupOk = restoreProperty(utilizationProperty) && cleanupOk;
        assertEqual({ name: 'fixture records removed and threshold properties restored', shouldbe: true, value: cleanupOk });
    }
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
