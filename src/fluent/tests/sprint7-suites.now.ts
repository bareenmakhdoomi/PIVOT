import '@servicenow/sdk/global'
import { TestSuite } from '@servicenow/sdk/core'
import { s7ScoringRules, s7ScoringRun } from './sprint7-scoring-tests.now'
import { stry0015714VerifyAnalyticsNumbers } from './stry0015714-verify-analytics-numbers.now'
import { s7GapRules, s7GapRecords, s7OutcomeRules, s7OutcomeRun } from './sprint7-gap-outcome-tests.now'
import { s7FullRun, s7SecurityViewer, s7SecurityAnalyst, s7SecurityOwner, s7SecurityAdmin, s7SecurityNoRole } from './sprint7-fullrun-security-tests.now'
import { stry0015366RunTimeLimit } from './stry0015366-run-time-limit.now'
import { stry0015417HighUsageRule, stry0015417HighUsageGapRun } from './stry0015417-high-usage-threshold.now'
import { stry0015418WeakOutcomeRule } from './stry0015418-weak-outcome-rule.now'
import { stry0015419LowVolumeSuppression } from './stry0015419-low-volume-suppression.now'
import { stry0015420AdoptionPotentialRule } from './stry0015420-adoption-potential-rule.now'
import { stry0015421OutcomeAwareUnitTests } from './stry0015421-outcome-aware-unit-tests.now'
import { stry0015430PriorityWithoutOutcome } from './stry0015430-priority-without-outcome.now'
import { stry0015431OutcomeImpactMapping } from './stry0015431-outcome-impact-mapping.now'
import { stry0015432PriorityReason } from './stry0015432-priority-reason.now'
import { stry0015433RecalculateManualEdits } from './stry0015433-recalculate-manual-edits.now'
import { stry0015434ConfigurablePriorityWeights } from './stry0015434-configurable-priority-weights.now'
import { stry0015435PriorityUnitTests } from './stry0015435-priority-unit-tests.now'
import { stry0015436OpportunityStatesActions } from './stry0015436-opportunity-states-actions.now'
import { stry0015437AssignOpportunity } from './stry0015437-assign-opportunity.now'
import { stry0015438MandatoryRejectionReason } from './stry0015438-mandatory-rejection-reason.now'
import { stry0015439ReadOnlyOpportunities } from './stry0015439-readonly-opportunities.now'
import { stry0015440OpportunityAnalyst, stry0015440OpportunityViewer } from './stry0015440-opportunity-role-tests.now'
import { stry0015441NotesActivity } from './stry0015441-notes-activity.now'
import { stry0015414GapRuleThresholds } from './stry0015414-gap-rules.now'
import { stry0015415LowVolumeFlag } from './stry0015415-low-volume-flag.now'
import { stry0015416ImportantObjectiveFlag } from './stry0015416-important-objective-flag.now'
import { stry0015451StatusLifecycle } from './stry0015451-assessment-status-lifecycle.now'
import { stry0015428TwoRunDuplicate } from './stry0015428-two-run-duplicate.now'
import { stry0015429PriorityWithOutcome } from './stry0015429-priority-with-outcome.now'
import { stry0015713ThreeRunTrendData } from './stry0015713-three-run-trend-data.now'

// PIV-044.08 / PIV-045.08 / PIV-046.07 – one parent suite with a child suite per area. Run "PIVOT Regression" to run them all.
// Quick rule tests come first in each child suite; the tests with a full assessment run (a few minutes each) come last.

export const pivotRegression = TestSuite({
    $id: Now.ID['atf-suite-pivot-regression'],
    name: 'PIVOT Regression',
    description: 'All PIVOT regression tests: Scoring, Gap Rules, Outcomes, Full run and Security (Sprint 7, PIV-044 to PIV-046). Run before every release and after every upgrade.',
    active: true,
})

export const scoringSuite = TestSuite({
    $id: Now.ID['atf-suite-pivot-scoring'],
    name: 'PIVOT Regression – Scoring',
    description: 'PIV-044: score = actual ÷ target, cap at 100, licensed not installed = 0, Not Measured, Platform Value Score and utilization.',
    parent: pivotRegression,
    tests: [s7ScoringRules, s7ScoringRun, stry0015714VerifyAnalyticsNumbers],
})

export const gapSuite = TestSuite({
    $id: Now.ID['atf-suite-pivot-gap-rules'],
    name: 'PIVOT Regression – Gap Rules',
    description: 'PIV-045.01–.05: idle licences, shelfware, low adoption, not measured, weak outcome, adoption potential; no duplicates; Rejected and Done stay closed.',
    parent: pivotRegression,
    tests: [s7GapRules, s7GapRecords, stry0015417HighUsageRule, stry0015417HighUsageGapRun, stry0015418WeakOutcomeRule, stry0015419LowVolumeSuppression, stry0015420AdoptionPotentialRule, stry0015421OutcomeAwareUnitTests, stry0015428TwoRunDuplicate, stry0015429PriorityWithOutcome, stry0015430PriorityWithoutOutcome, stry0015431OutcomeImpactMapping, stry0015432PriorityReason, stry0015433RecalculateManualEdits, stry0015434ConfigurablePriorityWeights, stry0015435PriorityUnitTests],
})

export const pivotGapRulesStorySuite = TestSuite({
    $id: Now.ID['atf-suite-pivot-gap-rules-story'],
    name: 'PIVOT Gap Rules',
    description: 'STRY0015414: isolated tests for both sides of the Shelfware, Idle licences, Low adoption and Not measured rules, plus score-threshold override and restoration.',
    tests: [s7GapRules, stry0015414GapRuleThresholds],
})

export const outcomeSuite = TestSuite({
    $id: Now.ID['atf-suite-pivot-outcomes'],
    name: 'PIVOT Regression – Outcomes',
    description: 'PIV-045.06–.07: improvement %, Improved / On Target / Below Target, missing KPI value or table = Not Measured.',
    parent: pivotRegression,
    tests: [s7OutcomeRules, s7OutcomeRun, stry0015415LowVolumeFlag, stry0015416ImportantObjectiveFlag],
})

export const fullRunSuite = TestSuite({
    $id: Now.ID['atf-suite-pivot-full-run'],
    name: 'PIVOT Regression – Full run',
    description: 'PIV-046.01–.03 and STRY0015366: full run lifecycle, results and logs, missing table, timeout completion with warnings, and empty limit.',
    parent: pivotRegression,
    tests: [s7FullRun, stry0015366RunTimeLimit, stry0015451StatusLifecycle, stry0015713ThreeRunTrendData],
})

export const securitySuite = TestSuite({
    $id: Now.ID['atf-suite-pivot-security'],
    name: 'PIVOT Regression – Security',
    description: 'PIV-046.04–.06, STRY0015373, and STRY0015440: viewer outcome read-only, business-owner edits of owned outcomes, analyst outcome delete denial, opportunity dialog/API role tests, and the PIVOT role matrix.',
    parent: pivotRegression,
    tests: [s7SecurityViewer, s7SecurityAnalyst, s7SecurityOwner, s7SecurityAdmin, s7SecurityNoRole, stry0015436OpportunityStatesActions, stry0015437AssignOpportunity, stry0015438MandatoryRejectionReason, stry0015439ReadOnlyOpportunities, stry0015440OpportunityAnalyst, stry0015440OpportunityViewer, stry0015441NotesActivity],
})
