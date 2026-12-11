import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

// STRY0015428 – Two-run duplicate test.
// One capability starts with three gaps. The second assessment removes only Idle licences;
// the removed opportunity is resolved with a work note and the other two are refreshed.
export const stry0015428TwoRunDuplicate = Test({
    $id: Now.ID['atf-stry0015428-two-run-duplicate'],
    name: 'PIVOT STRY0015428 – Two runs create no duplicate opportunities',
    description: 'Runs gap rules twice for one capability with three gaps, removes one gap on the second assessment, verifies exactly three opportunities remain, the removed gap has a work note, and the other two are refreshed.',
    active: true,
    failOnServerError: true,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015428-two-run-duplicate-step'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var CAP = 'x_enno_pivot_capability';
    var ASM = 'x_enno_pivot_assessment';
    var RESULT = 'x_enno_pivot_result';
    var OUTCOME = 'x_enno_pivot_business_outcome';
    var OPP = 'x_enno_pivot_opportunity';
    var utilizationProperty = 'x_enno_pivot.gap.utilization_threshold';
    var scoreProperty = 'x_enno_pivot.gap.score_threshold';
    var originals = {};
    var capabilityId = '';
    var assessmentIds = [];
    var tag = '[ATF STRY0015428] ' + new GlideDateTime().getNumericValue();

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
    };
    var restoreProperty = function(name) {
        if (originals[name] === undefined) return true;
        var property = new GlideRecord('sys_properties');
        if (!property.get('name', name)) return false;
        property.setValue('value', originals[name]);
        if (!property.update()) return false;
        gs.setProperty(name, originals[name]);
        return true;
    };
    var makeAssessment = function() {
        var assessment = new GlideRecord(ASM);
        assessment.initialize();
        assessment.setValue('status', 'complete');
        assessment.setValue('trigger', 'run_now');
        var id = String(assessment.insert() || '');
        if (!id) throw new Error('Could not create fixture assessment');
        assessmentIds.push(id);
        assessment.get(id);
        return { id: id, number: String(assessment.getValue('number')) };
    };
    var makeResult = function(assessmentId, allocated) {
        var result = new GlideRecord(RESULT);
        result.initialize();
        result.setValue('assessment', assessmentId);
        result.setValue('capability', capabilityId);
        result.setValue('licensed', true);
        result.setValue('installed', true);
        result.setValue('score', 32);
        result.setValue('entitled_count', 100);
        result.setValue('allocated_count', allocated);
        result.setValue('measurement_status', 'measured');
        if (!result.insert()) throw new Error('Could not create fixture result');
    };
    var opportunityCount = function() {
        var opportunity = new GlideRecord(OPP);
        opportunity.addQuery('capability', capabilityId);
        opportunity.query();
        return opportunity.getRowCount();
    };
    var opportunityFor = function(type) {
        var opportunity = new GlideRecord(OPP);
        opportunity.addQuery('capability', capabilityId);
        opportunity.addQuery('type', type);
        opportunity.query();
        return opportunity.next() ? opportunity : null;
    };
    var removeByCapability = function(table) {
        var rows = new GlideRecord(table);
        rows.addQuery('capability', capabilityId);
        rows.query();
        var ok = true;
        while (rows.next()) if (!rows.deleteRecord()) ok = false;
        return ok;
    };

    try {
        captureProperty(utilizationProperty);
        captureProperty(scoreProperty);
        setProperty(utilizationProperty, '60');
        setProperty(scoreProperty, '40');

        var capability = new GlideRecord(CAP);
        capability.initialize();
        capability.setValue('name', tag);
        capability.setValue('source', 'manual');
        capability.setValue('active', true);
        capability.setValue('licensed', true);
        capability.setValue('installed', true);
        capability.setValue('entitled_count', 100);
        capability.setValue('allocated_count', 40);
        capabilityId = String(capability.insert() || '');
        if (!capabilityId) throw new Error('Could not create fixture capability');

        var outcome = new GlideRecord(OUTCOME);
        outcome.initialize();
        outcome.setValue('capability', capabilityId);
        outcome.setValue('objective', 'Improve the temporary capability');
        outcome.setValue('kpi', 'Temporary adoption KPI');
        outcome.setValue('direction', 'higher_better');
        outcome.setValue('measurement_type', 'manual');
        outcome.setValue('target', 100);
        outcome.setValue('status', 'below_target');
        outcome.setValue('active', true);
        outcome.setValue('important_objective', true);
        outcome.setValue('owner', gs.getUserID());
        if (!outcome.insert()) throw new Error('Could not create fixture outcome');

        var first = makeAssessment();
        makeResult(first.id, 40);
        var firstRun = new x_enno_pivot.PivotGapRules().run(first.id, [capabilityId]);
        assertEqual({ name: 'first run creates exactly three opportunities', shouldbe: 3, value: opportunityCount() });
        assertEqual({ name: 'first run creates three opportunities in summary', shouldbe: 3, value: firstRun.created });
        assertEqual({ name: 'first run has Idle licences gap', shouldbe: true, value: opportunityFor('idle_licences') !== null });
        assertEqual({ name: 'first run has Low adoption gap', shouldbe: true, value: opportunityFor('low_adoption') !== null });
        assertEqual({ name: 'first run has Adoption potential gap', shouldbe: true, value: opportunityFor('adoption_potential') !== null });

        var second = makeAssessment();
        makeResult(second.id, 70);
        capability.get(capabilityId);
        capability.setValue('allocated_count', 70);
        if (!capability.update()) throw new Error('Could not change fixture utilization');

        var secondRun = new x_enno_pivot.PivotGapRules().run(second.id, [capabilityId]);
        assertEqual({ name: 'second run creates no duplicate opportunities', shouldbe: 3, value: opportunityCount() });
        assertEqual({ name: 'second run summary resolves one gap', shouldbe: 1, value: secondRun.resolved });
        assertEqual({ name: 'second run summary creates no opportunity', shouldbe: 0, value: secondRun.created });

        var idle = opportunityFor('idle_licences');
        assertEqual({ name: 'Idle licences gap is marked resolved', shouldbe: true, value: idle !== null && String(idle.getValue('gap_resolved')) === '1' });

        var journal = new GlideRecord('sys_journal_field');
        if (idle) {
            journal.addQuery('element_id', idle.getUniqueValue());
            journal.addQuery('element', 'work_notes');
            journal.addQuery('value', 'STARTSWITH', 'Gap no longer detected in ' + second.number);
            journal.query();
        }
        assertEqual({ name: 'removed Idle licences gap has exact work note', shouldbe: true, value: idle !== null && journal.hasNext() });

        var low = opportunityFor('low_adoption');
        var potential = opportunityFor('adoption_potential');
        assertEqual({ name: 'Low adoption reflects second assessment', shouldbe: second.id, value: low ? String(low.getValue('assessment')) : '' });
        assertEqual({ name: 'Adoption potential reflects second assessment', shouldbe: second.id, value: potential ? String(potential.getValue('assessment')) : '' });
        assertEqual({ name: 'Low adoption remains unresolved', shouldbe: true, value: low !== null && String(low.getValue('gap_resolved')) !== '1' });
        assertEqual({ name: 'Adoption potential remains unresolved', shouldbe: true, value: potential !== null && String(potential.getValue('gap_resolved')) !== '1' });
        assertEqual({ name: 'Low adoption remains open', shouldbe: 'open', value: low ? String(low.getValue('state')) : '' });
        assertEqual({ name: 'Adoption potential remains open', shouldbe: 'open', value: potential ? String(potential.getValue('state')) : '' });

        stepResult.setOutputMessage('STRY0015428: two runs kept exactly three opportunities; one gap was resolved with a work note and two were refreshed.');
        return true;
    } finally {
        var cleanupOk = true;
        var cleanup = function(action) {
            try { if (!action()) cleanupOk = false; }
            catch (e) { cleanupOk = false; gs.error('STRY0015428 cleanup failed: ' + e); }
        };
        if (capabilityId) {
            cleanup(function() { return removeByCapability(OPP); });
            cleanup(function() { return removeByCapability(RESULT); });
            cleanup(function() { return removeByCapability(OUTCOME); });
        }
        for (var i = 0; i < assessmentIds.length; i++) {
            (function(id) {
                cleanup(function() {
                    var assessment = new GlideRecord(ASM);
                    return !assessment.get(id) || !!assessment.deleteRecord();
                });
            })(assessmentIds[i]);
        }
        if (capabilityId) {
            cleanup(function() {
                var capabilityToDelete = new GlideRecord(CAP);
                return !capabilityToDelete.get(capabilityId) || !!capabilityToDelete.deleteRecord();
            });
        }
        cleanup(function() { return restoreProperty(utilizationProperty); });
        cleanup(function() { return restoreProperty(scoreProperty); });
        assertEqual({ name: 'fixture records removed and properties restored', shouldbe: true, value: cleanupOk });
    }
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
