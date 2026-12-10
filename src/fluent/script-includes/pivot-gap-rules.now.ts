import '@servicenow/sdk/global'
import { ScriptInclude } from '@servicenow/sdk/core'

// STRY0015407 – scoped entry point for evaluating every registered gap rule.
ScriptInclude({
    $id: Now.ID['si-pivot-gap-rules'],
    name: 'PivotGapRules',
    apiName: 'x_enno_pivot.PivotGapRules',
    description: 'PIVOT gap rule runner. run(assessmentId, capabilityIds?) evaluates each registered rule for every active capability, optionally scoped to capability IDs, and stores the number of new opportunities on the assessment.',
    accessibleFrom: 'package_private',
    active: true,
    script: `var PivotGapRules = Class.create();
PivotGapRules.prototype = {
    initialize: function () {},
    run: function (assessmentId, capabilityIds) {
        return require('x_enno_pivot/pivot/0.0.1/src/server/pivot/gaps.ts').runGapRulesForAssessment(String(assessmentId || ''), capabilityIds);
    },
    type: 'PivotGapRules'
};`,
})
