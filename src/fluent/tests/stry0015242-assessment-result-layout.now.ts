import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

Test({
    $id: Now.ID['atf-stry0015242-assessment-result-layout'],
    name: 'PIVOT - Assessment and Results link correctly',
    description: 'Creates one Assessment and two Results, then verifies each Result references the Assessment and its own Capability.',
    active: true,
    failOnServerError: true,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-stry0015242-assessment-result-layout-check'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var CAP = 'x_enno_pivot_capability';
    var ASM = 'x_enno_pivot_assessment';
    var RESULT = 'x_enno_pivot_result';
    var suffix = gs.generateGUID();
    var capabilityIds = [];
    var resultIds = [];
    var assessmentId = '';

    try {
        for (var i = 1; i <= 2; i++) {
            var capability = new GlideRecord(CAP);
            capability.initialize();
            capability.setValue('name', '[ATF STRY0015242] Capability ' + i + ' ' + suffix);
            capability.setValue('source', 'manual');
            capability.setValue('active', true);
            var capabilityId = capability.insert();
            if (capabilityId) capabilityIds.push(String(capabilityId));
        }
        assertEqual({ name: 'two test Capabilities created', shouldbe: 2, value: capabilityIds.length });
        if (capabilityIds.length !== 2) return false;

        var assessment = new GlideRecord(ASM);
        assessment.initialize();
        assessment.setValue('status', 'queued');
        assessment.setValue('trigger', 'run_now');
        assessment.setValue('run_by', gs.getUserID());
        assessmentId = String(assessment.insert() || '');
        assertEqual({ name: 'test Assessment created', shouldbe: true, value: !!assessmentId });
        if (!assessmentId) return false;

        for (var j = 0; j < capabilityIds.length; j++) {
            var result = new GlideRecord(RESULT);
            result.initialize();
            result.setValue('assessment', assessmentId);
            result.setValue('capability', capabilityIds[j]);
            result.setValue('measurement_status', 'measured');
            result.setValue('score', j === 0 ? 75 : 90);
            result.setValue('utilization', j === 0 ? 40 : 80);
            var resultId = result.insert();
            if (resultId) resultIds.push(String(resultId));
        }
        assertEqual({ name: 'two test Results created', shouldbe: 2, value: resultIds.length });
        if (resultIds.length !== 2) return false;

        var related = new GlideRecord(RESULT);
        related.addQuery('assessment', assessmentId);
        related.query();
        var linkedCount = 0;
        var bothCapabilityLinksCorrect = true;
        while (related.next()) {
            linkedCount++;
            var capabilityIdForResult = String(related.getValue('capability') || '');
            if (capabilityIds.indexOf(capabilityIdForResult) < 0) bothCapabilityLinksCorrect = false;
        }
        assertEqual({ name: 'Assessment has exactly two related Results', shouldbe: 2, value: linkedCount });
        assertEqual({ name: 'both Results link to their test Capabilities', shouldbe: true, value: bothCapabilityLinksCorrect });

        for (var k = 0; k < capabilityIds.length; k++) {
            var byCapability = new GlideRecord(RESULT);
            byCapability.addQuery('assessment', assessmentId);
            byCapability.addQuery('capability', capabilityIds[k]);
            byCapability.query();
            var matchingResults = 0;
            while (byCapability.next()) matchingResults++;
            assertEqual({ name: 'one Result links to Capability ' + (k + 1), shouldbe: 1, value: matchingResults });
        }

        stepResult.setOutputMessage('One Assessment was created with two Results; each Result references the Assessment and its corresponding Capability.');
        return true;
    } finally {
        for (var r = 0; r < resultIds.length; r++) {
            var removeResult = new GlideRecord(RESULT);
            if (removeResult.get(resultIds[r])) removeResult.deleteRecord();
        }
        if (assessmentId) {
            var removeAssessment = new GlideRecord(ASM);
            if (removeAssessment.get(assessmentId)) removeAssessment.deleteRecord();
        }
        for (var c = 0; c < capabilityIds.length; c++) {
            var removeCapability = new GlideRecord(CAP);
            if (removeCapability.get(capabilityIds[c])) removeCapability.deleteRecord();
        }
    }
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
