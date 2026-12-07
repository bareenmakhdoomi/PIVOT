import '@servicenow/sdk/global'
import { ScriptInclude } from '@servicenow/sdk/core'

// STRY0015378 – outcome KPI calculation entry point, separate from usage measurement.
ScriptInclude({
    $id: Now.ID['si-pivot-outcome-engine'],
    name: 'PivotOutcomeEngine',
    apiName: 'x_enno_pivot.PivotOutcomeEngine',
    description: 'PIVOT business outcome engine. run(assessmentId) measures outcomes for the assessment; calculateKpi(outcome) calculates one calculated KPI.',
    accessibleFrom: 'package_private',
    active: true,
    script: `var PivotOutcomeEngine = Class.create();
PivotOutcomeEngine.prototype = {
    initialize: function () {
        var module = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/outcome-engine.ts');
        this.engine = new module.PivotOutcomeEngine();
    },
    run: function (assessmentId, options) {
        return this.engine.run(String(assessmentId || ''), options);
    },
    calculateKpi: function (outcome) {
        return this.engine.calculateKpi(outcome);
    },
    type: 'PivotOutcomeEngine'
};`,
})