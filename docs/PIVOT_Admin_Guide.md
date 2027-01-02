---
title: "PIVOT – Admin guide"
subtitle: "Version 0.0.1 · for PIVOT admins (x_enno_pivot.admin)"
---

# Before you start

PIVOT only reads other applications' tables and writes to its own scope (x_enno_pivot). Admin work is done in the workspace (**PIVOT > Workspace**) and in the **PIVOT > Administration** modules: Capabilities, Needs mapping, Properties, Assessment list, Licences, Store apps, Plugins, Not found in last run, Opportunities, Gap no longer detected and Business Outcomes.

# Capabilities

## Where they come from

Each run starts with **discovery**: licences from the subscription overview (`sn_sub_man_st_subscription_overview`, falling back to `license_details` only when the overview has no rows), every active Store or custom app (`sys_store_app`, except PIVOT itself), and every activated plugin record (`sys_plugins`). A plugin Capability uses the plugin ID as its source ID and as its name when the plugin name is empty. `ua_app_family` supplies product-family mappings but does not filter active plugins; `v_plugin` provides scope metadata when available. Apps are included even when they have no for-fee family mapping. Each capability is keyed by source and source id, so a new run updates it instead of making a copy. Admin settings (family, weight, measure table, filter, target, days back, linked app) are never overwritten. Items no longer found are flagged "Not found in last run", never deleted. A licence counts as installed only when it is linked to an installed app capability (Linked app).

### Subscription fields copied to Capability

Discovery reads every row from `sn_sub_man_st_subscription_overview` when that table exists and has rows. It reads the subscription reference and its display value, `purchased_count`, `allocated_count`, and the row's `sys_id`. It uses `license_details` only if the overview has no rows; from that table it reads `name`, `count`, `allocated`, and `sys_id`. Rows without a product name are skipped and logged with their `sys_id`. A missing allocated count is stored as 0.

| Capability field | `sn_sub_man_st_subscription_overview` | `license_details` fallback |
|---|---|---|
| Name | Subscription display value | `name` |
| Source | `subscription` (shown as **License**) | `subscription` (shown as **License**) |
| Source ID | Subscription reference value; row `sys_id` if empty | Row `sys_id` |
| Licensed | `true` for a discovered subscription | `true` for a discovered subscription |
| Entitled (purchased) count | `purchased_count` | `count` |
| Allocated count | `allocated_count` | `allocated` |

The Source, Licensed, Entitled, and Allocated fields have help text describing their discovery provenance. **Licensed** means discovery found the subscription; it is separate from the purchased and allocated counts.

## Set the measurement (measure table, target, weight)

![Capability Library](img/library.jpg){width=100%}

1. Open **Capability Library** and page to the capability (or search for it).
2. In **Measurement settings** set:
    - **Measure table** – the table that shows real use, for example `incident`.
    - **Measure filter** – optional conditions, for example only active records.
    - **Date field** and **Days back** – the period counted (default `sys_created_on`; leave Days back empty to use the PIVOT default look-back setting, initially 90 days).
    - **Target** – the editable count that means full use (score 100). The field help reads **“Empty = Not Measured”**; clear the value to leave a capability unscored.
    - **Weight** – how much the capability counts in the Platform Value Score. Enter a whole number from 1 to 5.
3. Save. Target is editable Capability data, not a fixed product benchmark. The next run measures it: score = actual ÷ target × 100, capped at 100. Without a measure table or target it stays **Not Measured**.

For the complete list of configured starter measures, filters, targets, and per-target rationale, see [Seed measures and target rationale](./Seed_Measures.md). These are provisional starting proposals; validate and adjust them for your organisation. Discovery applies a starter only when the measure table and target are both empty, and preserves admin-edited settings on later runs.

## Map product families

Capabilities without a product family appear in **Needs mapping** (workspace notification and Dashboard row for admins). Open the capability and choose the family, or use the Needs mapping dialog. Families drive the Element Map columns, the family charts and the Reports family filter.

# Settings (system properties)

![Settings](img/settings.jpg){width=100%}

Change them in the workspace under **Settings**. A value outside its range is refused with the reason. Every change is saved as the `x_enno_pivot.<name>` system property.

| Property | Shown as | Default | Valid values | Takes effect |
|---|---|---|---|---|
| utilization_threshold | Idle licence threshold (%) | 60 | whole number 0–100 | Gap rule at the next run; heatmap colours at once |
| low_score_threshold | Low adoption threshold (score) | 40 | whole number 0–100 | Bands and colours at once; gap rules at the next run |
| gap.high_usage_threshold | High usage threshold (score) | 70 | whole number 0–100 | Weak outcome gap at the next run |
| priority_now | Priority for Now | 2 | number above "Priority for Next" | Workspace columns at once; the stored roadmap at the next run |
| priority_next | Priority for Next | 1 | number above 0 and below "Priority for Now" | As above |
| priority_weight_value | Priority weight: value | 1 | 0–10 | Priorities at the next run |
| priority_weight_impact | Priority weight: business impact | 1 | 0–10 | Priorities at the next run |
| priority_weight_effort | Priority weight: effort | 1 | above 0 through 10 | Priorities at the next run |
| default_days_back | Default look-back (days) | 90 | whole number 1–365 | Capabilities with no Days back value and new capabilities |
| slow_capability_seconds | Slow capability warning (s) | 60 | whole number 1–3600 | Next run |
| admin_group | Run email recipients | PIVOT Admins | a group name, up to 100 characters (empty is refused) | Next run email: active members of this group also get it |
| ai_enabled | AI features (Now Assist) | true | on / off | At once: all AI buttons, Ask PIVOT and the run briefing |
| support_email | Support email | contact@enablenow.com | valid email address, up to 100 characters | Immediately: normal Contact Support requests and the Support page |
| support_critical_email | Critical issue email | appsupport@enablenow.com | valid email address, up to 100 characters | Immediately: critical Contact Support requests and the Support page |
| privacy_email | Privacy contact | contact@enablenow.com | valid email address, up to 100 characters | Immediately: the Privacy Policy contact address |

Two more properties are set in **System Properties**, not in the workspace: `x_enno_pivot.max_run_minutes` (architect-agreed target: 30 minutes for 1,000,000 representative incidents; 0 or empty = no limit; capabilities left when the measurement budget is reached are Not Measured with "Run time limit reached", and the assessment completes with warnings) and `x_enno_pivot.timing_log` (false; true logs the time per capability). See the [STRY0015362 design note](./STRY0015362_Maximum_Assessment_Run_Time.md) for the recorded baseline and validation guidance.

## Performance guardrails

To investigate a slow run, open **PIVOT > Administration > Assessment list**, open the Assessment, and review its **Log**. Step entries include elapsed seconds. Set `x_enno_pivot.timing_log` to `true` in System Properties to add per-capability timing entries (capability name, measure table and elapsed milliseconds); turn it back off after investigation to keep logs concise. A capability taking **more than 60 seconds** is flagged in the log as **Slow capability**. If `x_enno_pivot.log_level` is `error`, per-capability timing and slow-warning entries are suppressed.

The run-time guardrail is `x_enno_pivot.max_run_minutes`, also in System Properties. Find that exact property and change its integer value in minutes; the agreed baseline is **30 minutes** for **1,000,000 representative incidents**. Set it to `0` or leave it empty for no limit. When the limit is reached, remaining capabilities are recorded as Not Measured with reason "Run time limit reached" and the Assessment completes with warnings. An in-progress database operation is not interrupted.

# Business outcomes

![Outcome dialog](img/outcome_dialog.jpg){width=100%}

1. Open **Value & Opportunities > Outcome register > + New outcome** (or Administration > Business Outcomes).
2. Choose the **capability**, write the **objective** (what the business wants) and the **KPI**.
3. Choose **higher is better** or **lower is better**, the **target** and the **period**.
4. For a **calculated** KPI set the **KPI table** (for example `incident`), an optional **filter** and the aggregate: count, or sum / average of a field. For a **manual** KPI the owner enters the value and its date (not in the future); PIVOT warns when it is stale.
5. Tick **Important objective** if low use of this capability should raise an adoption potential opportunity, or **Low volume expected** if low use is normal.

**Baseline lock:** the first measured value becomes the baseline and is then locked, so the improvement stays honest. Only a PIVOT admin can change a locked baseline, and only with a reason; the old value, new value and reason are stored. Improvement = (actual − baseline) ÷ (target − baseline), direction-aware.

# Assessment runs

![Assessments](img/assessments.jpg){width=100%}

## Schedule

The scheduled job **PIVOT weekly assessment** runs every **Sunday at 02:00** (instance time). PIVOT admins can open **PIVOT > Administration > Weekly assessment schedule** and change **Run / Day / Time**. **Execute Now** manually proves the schedule without waiting for Sunday. Analysts cannot open or change this job. Only one assessment runs at a time; a run queued or running blocks the next one, and the weekly job skips with "PIVOT weekly run skipped: assessment already running".

## Run Now

Click **Run assessment now** on the Assessment list (PIVOT admins only), or **+ Run assessment now** in the workspace Assessments view. The run is queued and runs in the background; the list and the workspace show "step n of 10". While an assessment is queued or running, Run Now is disabled and identifies the active assessment. A second start request is refused with "Assessment <number> is already running. Only one assessment can run at a time."; in the workspace, that refusal remains visible in the confirmation dialog.

## Read the run log

![Run dialog](img/run_dialog.jpg){width=100%}

Open a run. The log has one line per step in order – discover, measure, score, outcomes, gaps, priority, roadmap, notify – each with its count and seconds, for example "gaps: 2 opportunities (18 updated, 0 gap(s) no longer detected) in 0.3 s". Warnings (slow capabilities, an outcome that could not be measured) mark the run **Completed with warnings**. When a step fails the run is **Failed**, the log names the step and the error, and the later steps do not run. A run left Queued or Running for more than twice the run time limit (at least 60 minutes) is set to Failed automatically.

## Run emails

When a run completes or fails, PIVOT emails every active user with the PIVOT admin role and the active members of the group in Run email recipients (`x_enno_pivot.admin_group`): subject "PIVOT run complete: PVA…, score N" or "PIVOT run failed: PVA…", with the status, score (or "Not available"), change, opportunities raised and updated, warnings, completion time, the error for a failed run, and an **Open in PIVOT** link to the run.

# AI features

**Before you start.** The AI features need Now Assist with the Generative AI Controller and an approved LLM provider (Now LLM Service by default). Settings › AI features shows whether the Generative AI Controller is installed; **Test AI** sends one short prompt and shows the answer and how long it took. Without it, every AI button says "AI is not set up on this instance." and PIVOT works as before.

**Switch.** `x_enno_pivot.ai_enabled` turns every AI feature off at once. With it off there are no AI buttons, no Ask PIVOT and no briefing; runs and emails work as before.

**What the AI may use.** Each feature reads only the PIVOT records the signed-in user can read (their PIVOT role and the ACLs). Users without a PIVOT role get no PIVOT data. Explain and the briefing are open to every PIVOT role; score, owner and plan suggestions to analysts and admins; Run Now from chat to admins only.

**Numbers are checked.** Every number in an AI answer must be in the record. If not, or if the answer is too long, PIVOT shows its own rule-based text with the label "PIVOT rules · AI answer not used".

**Briefing.** Step 9 of every run writes the briefing before the run email, so the email includes it above "Open in PIVOT". If the AI fails, the run stays Complete and the log shows the warning "Briefing not created".

**AI usage.** PIVOT › AI usage (and Settings › AI features) list every AI answer of the last 30 days with the skill, record, text, user and what the user did with it (shown, accepted, edited, rejected, skipped, cancelled, failed). Accept rate = accepted or edited ÷ (accepted + edited + rejected).

**Virtual Agent and the Now Assist panel.** The script include `x_enno_pivot.PivotAI` is the entry point: `ask(question)`, `confirm(confirmObject)`, `explain(table, sysId, text)` and `answerText(result)`. The "Ask PIVOT" LLM topic and the "Explain this finding" panel skill call it; the setup steps are in the PIVOT AI setup guide. Changes made from chat need the user to click Confirm and are written to the record's work notes as "Changed from Virtual Agent by (user)".

# Roles

Give roles in User Administration > Users (or to groups). Each PIVOT role contains the ones below it.

| Role | Contains | Give it to |
|---|---|---|
| x_enno_pivot.viewer | – | Anyone who reads PIVOT |
| x_enno_pivot.business_owner | viewer | Owners of business outcomes |
| x_enno_pivot.analyst | viewer | People who work opportunities and the roadmap |
| x_enno_pivot.admin | analyst, viewer | PIVOT admins (settings, capabilities, baselines, Run Now) |
| x_enno_pivot.security_tester | – | Security testers (security test logs and defects) |

`admin` does not contain `business_owner`; give both if an admin also owns outcomes. A PIVOT admin does not need the global admin role. Use the profile menu's **Preview as** to check what a role sees; it changes the screen only, never access.
