import '@servicenow/sdk/global'
import { Property, BusinessRule } from '@servicenow/sdk/core'
import { viewer, admin } from '../roles/roles.now'

// PIVOT system properties (design B7). Only x_enno_pivot.* properties – global properties are never changed (certification rule).
const access = { read: [viewer], write: [admin] }

Property({ $id: Now.ID['prop-utilization-threshold'], name: 'x_enno_pivot.gap.utilization_threshold', type: 'integer', value: 60, roles: access,
    description: 'Idle licence threshold (%). An Idle licences opportunity is raised when licence utilization is below this. Applies from the next assessment run.' })
Property({ $id: Now.ID['prop-low-score-threshold'], name: 'x_enno_pivot.gap.score_threshold', type: 'integer', value: 40, roles: access,
    description: 'Low adoption threshold (score 0–100). Low adoption / adoption potential when the score is below this. Applies from the next assessment run.' })
Property({ $id: Now.ID['prop-high-usage-threshold'], name: 'x_enno_pivot.high_usage_threshold', type: 'integer', value: 70, roles: access,
    description: 'High usage threshold (score 0–100) used by the weak outcome rule. Applies from the next assessment run.' })
Property({ $id: Now.ID['prop-gap-high-usage-threshold'], name: 'x_enno_pivot.gap.high_usage_threshold', type: 'integer', value: 70, roles: access,
    description: 'Agreed definition of high usage (adoption score 0–100, default 70). Capabilities scoring at or above this threshold count as high usage for the Weak outcome gap rule. Applies from the next gap run.' })
Property({ $id: Now.ID['prop-default-days-back'], name: 'x_enno_pivot.default_days_back', type: 'integer', value: 90, roles: access,
    description: 'Default look-back in days when a capability has no Days back value, and for new capabilities.' })
Property({ $id: Now.ID['prop-priority-now'], name: 'x_enno_pivot.priority_now', type: 'string', value: '2', roles: access,
    description: 'Priority at or above this goes to Now. Must be higher than Priority for Next.' })
Property({ $id: Now.ID['prop-priority-next'], name: 'x_enno_pivot.priority_next', type: 'string', value: '1', roles: access,
    description: 'Priority at or above this (and below Now) goes to Next; below it goes to Later.' })
Property({ $id: Now.ID['prop-slow-capability-seconds'], name: 'x_enno_pivot.slow_capability_seconds', type: 'integer', value: 60, roles: access,
    description: 'Log a warning when measuring one capability takes longer than this many seconds.' })
Property({ $id: Now.ID['prop-admin-group'], name: 'x_enno_pivot.admin_group', type: 'string', value: 'PIVOT Admins', roles: access,
    description: 'Group that receives the "PIVOT run complete" and "PIVOT run failed" emails.' })
Property({ $id: Now.ID['prop-ai-enabled'], name: 'x_enno_pivot.ai_enabled', type: 'boolean', value: true, roles: access,
    description: 'Turns all PIVOT AI features (Now Assist) on or off. PIVOT works fully without them.' })
Property({ $id: Now.ID['prop-max-run-minutes'], name: 'x_enno_pivot.max_run_minutes', type: 'integer', value: 30, roles: access,
    description: 'Architect-agreed maximum assessment run time: 30 minutes for 1,000,000 representative incidents (STRY0015362). Capabilities not measured when the limit is reached are Not Measured with reason "Run time limit reached". 0 = no measurement time limit.' })
Property({ $id: Now.ID['prop-timed-run-threshold-minutes'], name: 'x_enno_pivot.timed_run_threshold_minutes', type: 'integer', value: 30, roles: access,
    description: 'Architect-agreed full timed assessment threshold in minutes. A timed test result is failed when elapsed seconds exceed this threshold. 0 = no threshold.' })
Property({ $id: Now.ID['prop-timing-log'], name: 'x_enno_pivot.timing_log', type: 'boolean', value: false, roles: access,
    description: 'When true, the assessment run log shows how long each measured capability took (PIV-022.02). Slow capabilities are always logged.' })
Property({ $id: Now.ID['prop-log-level'], name: 'x_enno_pivot.log_level', type: 'string', value: 'info', roles: access,
    description: 'PIVOT assessment log level: info, warn or error. When set to error, per-capability timing entries are skipped.' })
Property({ $id: Now.ID['prop-priority-weight-value'], name: 'x_enno_pivot.priority_weight_value', type: 'string', value: '1', roles: access,
    description: 'Weight of Value in Priority = (value × weight + business impact × weight) ÷ effort (PIV-031.06). 1 = the simple formula.' })
Property({ $id: Now.ID['prop-priority-weight-impact'], name: 'x_enno_pivot.priority_weight_impact', type: 'string', value: '1', roles: access,
    description: 'Weight of Business impact in the priority formula (PIV-031.06). 1 = the simple formula.' })
Property({ $id: Now.ID['prop-priority-weight-effort'], name: 'x_enno_pivot.priority_weight_effort', type: 'string', value: '1', roles: access,
    description: 'Weight of Effort in Priority = (value × weight + business impact × weight) ÷ (effort × weight) (STRY0015434). 1 = the simple formula.' })
Property({ $id: Now.ID['prop-gap-rule-config'], name: 'x_enno_pivot.gap_rule_config', type: 'string', value: '', roles: access,
    description: 'Optional JSON with the approved opportunity wording and default value / effort per gap type, e.g. {"shelfware":{"title":"…","text":"{capability} is licensed but not installed…","value":4,"effort":3}}. Placeholders: {capability} {measured} {threshold} {kpi} {current} {target} {purchased} {allocated} {assessment}. Empty = PIVOT defaults (PIV-028.07 / .08).' })

BusinessRule({
    $id: Now.ID['br-gap-threshold-validation'],
    name: 'PIVOT – Validate gap thresholds',
    table: 'sys_properties',
    when: 'before',
    action: ['insert', 'update'],
    order: 90,
    active: true,
    script: `(function executeRule(current, previous) {
    var name = current.getValue('name');
    if (name !== 'x_enno_pivot.gap.utilization_threshold' && name !== 'x_enno_pivot.gap.score_threshold') return;

    var raw = String(current.getValue('value') || '').trim();
    var value = Number(raw);
    if (!raw || isNaN(value) || !isFinite(value) || Math.floor(value) !== value || value < 0 || value > 100) {
        var message = 'Threshold must be a whole number from 0 to 100';
        gs.addErrorMessage(message);
        current.value.setError(message);
        current.setAbortAction(true);
    }
})(current, previous);`,
    description: 'Rejects non-whole or out-of-range gap thresholds when a PIVOT system property is saved.',
})
