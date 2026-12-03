import '@servicenow/sdk/global'
import { ScriptInclude } from '@servicenow/sdk/core'

// STRY0015336 – usage measurement entry point, kept package-private to the PIVOT scope.
ScriptInclude({
    $id: Now.ID['si-pivot-metric-engine'],
    name: 'PivotMetricEngine',
    apiName: 'x_enno_pivot.PivotMetricEngine',
    description: 'PIVOT usage measurement engine. run(assessmentId) measures active Capabilities and writes Results for the assessment.',
    accessibleFrom: 'package_private',
    active: true,
    script: `var PivotMetricEngine = Class.create();
PivotMetricEngine.prototype = {
    initialize: function () {},
    run: function (assessmentId) {
        return require('x_enno_pivot/pivot/0.0.1/src/server/pivot/metric-engine.ts').run(String(assessmentId || ''));
    },
    type: 'PivotMetricEngine'
};`,
})