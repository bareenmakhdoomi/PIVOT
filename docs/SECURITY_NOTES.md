# PIVOT security notes

## Cross-scope access register

PIVOT runs in the `x_enno_pivot` application scope. This register records the cross-scope privileges declared by the project and the separately reported Generative AI Controller execute privilege. The table grants below are `read` operations on `sys_db_object` targets with status `allowed`; they do not grant PIVOT write access to those source tables. PIVOT writes business data only to its own application tables.

### Architect review (STRY0015327)

All 22 project-declared table privileges were reviewed. Each is a `read` operation with status `allowed`, and its business reason is recorded below. No `write` or `create` table privileges are declared, so there are no such entries to retain; any discovered PIVOT table privilege with either operation should be removed. The separately instance-created `sn_generative_ai.LLMClient` `execute` privilege is a non-table API grant and is outside this table-privilege review.

**Runtime-created entries outside the register (STRY0015327).** On enablenowincdemo1 two instance-created entries exist for `license_details` (global) with operations `create` and `write`, status **Denied** (created 5 Nov 2026, not declared in source and not used by PIVOT code, which only reads that table). They are marked for removal pending lead / architect sign-off; an instance admin deletes them in System Applications › Application Cross-Scope Access (Source scope PIVOT, Target `license_details`). Until then the ATF test "PIVOT - Cross-scope privileges are Allowed and table-read-only" reports them. Read and execute entries created by ad-hoc background scripts in the PIVOT scope (for example `sys_audit`, `sys_atf_step`, `sys_variable_value` read and `ExecuteUserTest` execute, 16 Dec 2026) are not needed by PIVOT and are removed the same way; run such scripts in the global scope.

Review these entries against the `CrossScopePrivilege` declarations in:

- [`src/fluent/discovery/discovery.now.ts`](../src/fluent/discovery/discovery.now.ts) — discovery and inventory source tables.
- [`src/fluent/discovery/measure-privileges.now.ts`](../src/fluent/discovery/measure-privileges.now.ts) — tables used by proposed starter usage measures.

| Target table / API | Target scope | Operation / status | Reason |
|---|---|---|---|
| `sn_sub_man_st_subscription_overview` | `sn_sub_man` | `read` / `allowed` | Discover subscription names and purchased/allocated counts to populate licensed Capability records. |
| `subscription_entitlement` | `sn_entitlement` | `read` / `allowed` | Resolve the display value of the `subscription` reference on `sn_sub_man_st_subscription_overview`, which discovery reads with `getDisplayValue('subscription')`. There is no separate GlideRecord query to this table. |
| `license_details` | `global` | `read` / `allowed` | Fallback source for licensed products and entitlement counts when the subscription overview has no rows. |
| `ua_app_family` | `global` | `read` / `allowed` | Identify for-fee apps/plugins and map discovered products to a ServiceNow product family. |
| `sys_store_app` | `sn_appclient` | `read` / `allowed` | Discover active installed Store applications, including app name, scope, and version. |
| `sys_plugins` | `global` | `read` / `allowed` | Enumerate every activated plugin record and read its plugin ID, name, and version for Capability discovery. |
| `v_plugin` | `global` | `read` / `allowed` | Enrich activated plugin Capabilities with scope metadata when available. |
| `cmdb_ci` | `global` | `read` / `allowed` | Count configuration item records for the Discovery and Service Mapping starter measures. |
| `task` | `global` | `read` / `allowed` | Count HR case records for the HRSD starter measures, using the `sys_class_name` filter to scope the parent Task table to HR records. |
| `incident` | `global` | `read` / `allowed` | Count incident records for the Incident Management starter measure. |
| `problem` | `global` | `read` / `allowed` | Count problem records for the Problem Management starter measure. |
| `change_request` | `global` | `read` / `allowed` | Count change requests for the Change Management starter measure. |
| `sc_req_item` | `global` | `read` / `allowed` | Count requested items for the Service Catalog starter measure. |
| `cab_meeting` | `sys_id: 18351d53eb32120034d1eeea1206fe79` | `read` / `allowed` | Count CAB meeting records for the CAB starter measure. |
| `alm_asset` | `global` | `read` / `allowed` | Count asset records for the Asset Management starter measure. |
| `sn_customerservice_case` | `sys_id: 51d811fad7223100b7490ee60e61034f` | `read` / `allowed` | Count customer service cases for the Customer Service starter measure. |
| `sys_cs_conversation` | `global` | `read` / `allowed` | Count conversations for the Conversation Builder starter measure. |
| `pm_project` | `sys_id: eabeaf98eb033a10520dfbdffdc0cd51` | `read` / `allowed` | Count project records for the Project Management starter measure. |
| `resource_plan` | `global` | `read` / `allowed` | Count resource plans for the Resource Management starter measure. |
| `time_card` | `global` | `read` / `allowed` | Count time cards for the Time Tracking starter measure. |
| `rm_story` | `global` | `read` / `allowed` | Count Agile story records for the Agile Development starter measure. |
| `em_alert` | `global` | `read` / `allowed` | Count event alerts for the Event Management starter measure. |
| `sn_generative_ai.LLMClient` | `sn_generative_ai` | `execute` / instance-created | Call the Generative AI Controller from PIVOT AI features. The AI setup guide reports this privilege was created automatically on first use; it is not a table read grant declared in the two source files above. |

For table grants whose target scope is shown as a `sys_id`, the value is the `targetScope` reference configured in the project source. Confirm the referenced application name on the instance when reviewing a changed target.

## Write-boundary review (STRY0015329)

The PIVOT server-script write paths were reviewed: every GlideRecord insert, update, and delete targets one of the application tables below. The target aliases in server code are formed from the `x_enno_pivot` scope constant; discovery uses `x_enno_pivot_capability` directly.

| PIVOT-owned write target | Examples of server-side writes |
|---|---|
| `x_enno_pivot_capability` | Discovery refreshes discovered fields; workspace actions save admin-managed capability settings. |
| `x_enno_pivot_assessment` | Assessment runs and AI briefing updates. |
| `x_enno_pivot_result` | Assessment measurements. |
| `x_enno_pivot_business_outcome` | Assessment updates outcome status and baseline data. |
| `x_enno_pivot_outcome_result` | Assessment outcome snapshots. |
| `x_enno_pivot_opportunity` | Gap rules, workspace actions, and business rules create or update opportunities. |
| `x_enno_pivot_roadmap_item` | Roadmap generation creates, updates, or removes PIVOT roadmap rows. |
| `x_enno_pivot_ai_log` | PIVOT AI usage and decision logging. |

Other tables referenced by server scripts (for example `sys_user`, role-membership tables, discovery sources, and measure tables) are read-only. Workspace property changes use `gs.setProperty` with the `x_enno_pivot.` prefix; they do not update a customer application's table. The separately reported `sn_generative_ai.LLMClient` `execute` privilege is a non-table API invocation, not a table write grant. ATF test `PIVOT - Cross-scope privileges are Allowed and table-read-only` checks that every deployed PIVOT `sys_scope_privilege` entry is `allowed` and that no cross-scope table privilege grants a non-Read operation. The source-code destination review remains required for every change that adds or changes a server-side write path.

### Measurement scope boundary

The read grants above cover the tables explicitly configured for discovery and the shipped starter measures. PIVOT admins may configure a different Measure table, but that does not automatically add a cross-scope grant. Before measuring a table outside the approved register, confirm the table is appropriate, obtain the required security approval, add only the necessary least-privilege access, and update this register before release. Do not add broad or write privileges as a shortcut.

## Release control

The release checklist in [`RELEASE_CHECKLIST.md`](./RELEASE_CHECKLIST.md) requires comparing privilege declarations with this register. Any added, removed, or changed cross-scope entry must be reflected here and reviewed before a release is approved.
