import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

// Sprint 5 (epic "Workspace UI, Dashboard & Notifications") – Bareen's stories.
// The workspace is one generated UI script (x_enno_pivot.pivot_portal, built from src/client). These checks read that
// script on the instance, so they test exactly what users get. Screen behaviour is covered by the story test steps.


export const sprint5WorkspaceTexts = Test({
    $id: Now.ID['atf-s5-bareen-workspace-texts'],
    name: 'PIVOT Sprint 5 – Dashboard, top bar and Value & Opportunities texts (STRY0015699–5704, 5775–5779, 5793–5799)',
    description: 'Reads the workspace UI script and checks the texts the Sprint 5 stories ask for: Dashboard hero, score change, tiles, signals, priority queue, pager and empty states; global search, notifications, profile menu and Preview as; Value & Opportunities filters, tiles, table, dialogs and decision panels.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-s5-bareen-workspace-texts-step'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var ui = new GlideRecord('sys_ui_script');
    ui.addQuery('sys_scope.scope', 'x_enno_pivot');
    ui.addQuery('name', 'IN', 'pivot_portal,x_enno_pivot.pivot_portal');
    ui.setLimit(1);
    ui.query();
    var found = ui.next();
    assertEqual({ name: 'workspace UI script x_enno_pivot.pivot_portal exists', shouldbe: true, value: found });
    if (!found) return false;
    var js = String(ui.getValue('script') || '');
    // the build writes characters such as · “ ↗ as \\u escapes, so look for both forms
    var esc = function (t) { return t.replace(/[^\\x00-\\x7f]/g, function (c) { return '\\\\u' + ('0000' + c.charCodeAt(0).toString(16)).slice(-4); }); };
    var has = function (label, text) { assertEqual({ name: label + ': "' + text + '"', shouldbe: true, value: js.indexOf(text) > -1 || js.indexOf(esc(text)) > -1 }); };
    // STRY0015699 – hero
    has('5699 hero', 'Platform Value Score ');
    has('5699 hero', ' since the previous run.');
    has('5699 hero', 'left out of the score, not counted as 0');
    has('5699 hero tag', ' in Now');
    has('5699 hero tag', ' below target');
    has('5699 hero tag', 'Last assessment · ');
    has('5699 kicker', ' running · step ');
    // STRY0015700 – score change and outcomes on track
    has('5700', 'Score change');
    has('5700', '↗ Improving');
    has('5700', '↘ Falling');
    has('5700', 'First run');
    has('5700', 'Outcomes on track');
    has('5700', ' not measured');
    // STRY0015701 – four tiles
    has('5701 tile', ' not measured or not installed');
    has('5701 tile', ' vs ');
    has('5701 tile', ' improved or on target · ');
    has('5701 tile', ' Now · ');
    has('5701 tile link', 'data-view="Capability Library" role="link" tabindex="0"');
    // STRY0015702 – signals and priority queue
    has('5702 signal', ' licensed capabilities are not installed');
    has('5702 signal', '% on track');
    has('5702 queue', 'Priority queue');
    has('5702 queue', 'UNASSIGNED');
    has('5702 queue', 'PRIORITY ');
    // STRY0015703 – needs attention pager
    has('5703', 'Needs attention');
    has('5703 pager', 'Showing ');
    has('5703 pager', ' First');
    has('5703 pager', '>Last <');
    // STRY0015704 – empty states
    has('5704', 'No assessment has completed yet');
    has('5704', 'No business outcomes yet');
    // STRY0015775 – global search
    has('5775', 'Nothing matches “');
    has('5775', 'Search by capability name, PVC/PVO/PVA number, scope, table or KPI.');
    // STRY0015776 / 5777 – notifications
    has('5776', 'PIVOT run complete · ');
    has('5776', 'Open assessments');
    has('5776', ' of 10');
    has('5777', 'Notifications, ');
    has('5777', ' unread');
    // STRY0015778 / 5779 – profile menu and Preview as
    has('5778', 'menu-user');
    has('5779', 'Preview as');
    has('5779', 'Preview hides controls only. What you can change is always decided by your PIVOT roles.');
    // STRY0015793 – filters and tiles
    has('5793', 'Assigned to me');
    has('5793', 'Clear filters');
    has('5793', 'OUTCOME ATTAINMENT');
    has('5793', 'ACTIVE OPPORTUNITIES');
    has('5793', 'BELOW TARGET');
    has('5793', 'NOT MEASURED');
    // STRY0015794 – prioritized table
    has('5794', '! stale data');
    has('5794', ' opportunities');
    // STRY0015795 / 5796 – opportunity dialog and scores
    has('5796', 'Preview: ');
    has('5796', 'Value is a whole number from 1 to 5.');
    has('5796', 'Effort is a whole number from 1 to 5.');
    has('5796', 'Scores saved. ');
    // STRY0015797 / 5798 – outcomes register and dialog
    has('5797', 'My outcomes');
    has('5797', 'pivot_outcomes.csv');
    has('5798', 'Locked since ');
    has('5798', 'KPI by run');
    has('5798', 'Read-only.');
    // STRY0015799 – decision panels
    has('5799', 'Opportunity decision rule');
    has('5799', 'Outcome owners');
    stepResult.setOutputMessage('All Sprint 5 workspace texts are in the deployed UI script.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})

export const sprint5WorkspaceBuild = Test({
    $id: Now.ID['atf-s5-bareen-workspace-build'],
    name: 'PIVOT Sprint 5 – shell, tokens and no sample data (STRY0015752–5758)',
    description: 'Checks the deployed workspace UI script: the shell has the eight views plus Settings and Help & Support, the breadcrumb and Dashboard button; every colour outside the token file (the CSS of styles.js) is read from a token; no sample data; aria-live and reduced motion are present; deep links use view=.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-s5-bareen-workspace-build-step'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var ui = new GlideRecord('sys_ui_script');
    ui.addQuery('sys_scope.scope', 'x_enno_pivot');
    ui.addQuery('name', 'IN', 'pivot_portal,x_enno_pivot.pivot_portal');
    ui.setLimit(1);
    ui.query();
    var found = ui.next();
    assertEqual({ name: 'workspace UI script x_enno_pivot.pivot_portal exists', shouldbe: true, value: found });
    if (!found) return false;
    var js = String(ui.getValue('script') || '');
    // the build writes characters such as · “ ↗ as \\u escapes, so look for both forms
    var esc = function (t) { return t.replace(/[^\\x00-\\x7f]/g, function (c) { return '\\\\u' + ('0000' + c.charCodeAt(0).toString(16)).slice(-4); }); };
    var has = function (label, text) { assertEqual({ name: label + ': "' + text + '"', shouldbe: true, value: js.indexOf(text) > -1 || js.indexOf(esc(text)) > -1 }); };
    // STRY0015754 – shell
    var views = ['Dashboard', 'Analytics Studio', 'Element Map', 'Capability Library', 'Value & Opportunities', 'Roadmap', 'Assessments', 'Reports', 'Settings', 'Help & Support'];
    for (var v = 0; v < views.length; v++) has('5754 sidebar', 'data-view=\\\\"' + views[v].replace('&', '&amp;') + '\\\\"');
    has('5754 breadcrumb', 'PIVOT / <b id=\\\\"crumb\\\\"');
    // STRY0015755 – deep links and focus
    has('5755', 'popstate');
    has('5755', "if (!RENDER[view]) view = 'Dashboard'");
    // STRY0015752 AC3 – no role
    has('5752', 'You do not have access to PIVOT');
    // STRY0015753 – tokens: no hex colour outside the CSS string of styles.js
    var start = js.indexOf('const CSS = "');
    assertEqual({ name: '5753 token file (CSS of styles.js) found', shouldbe: true, value: start > -1 });
    var j = start + 13;
    while (j < js.length) { var ch = js.charAt(j); if (ch === '\\\\') { j += 2; continue; } if (ch === '"') break; j++; }
    var css = js.substring(start, j + 1), rest = js.substring(0, start) + js.substring(j + 1);
    var hex = rest.match(/#[0-9a-fA-F]{6}\\b|#[0-9a-fA-F]{3}\\b/g) || [];
    assertEqual({ name: '5753 hard-coded colours outside the token file', shouldbe: '', value: hex.slice(0, 10).join(', ') });
    assertEqual({ name: '5753 chart tokens defined in :root', shouldbe: true, value: css.indexOf('--chart-2f347d:') > -1 });
    assertEqual({ name: '5753 system font fallback', shouldbe: true, value: css.indexOf('-apple-system') > -1 && css.indexOf('sans-serif') > -1 });
    // STRY0015756 – responsive
    assertEqual({ name: '5756 below 760 px the sidebar becomes a top menu', shouldbe: true, value: css.indexOf('max-width:760px') > -1 });
    // STRY0015757 – accessibility
    has('5757', 'aria-live');
    assertEqual({ name: '5757 prefers-reduced-motion', shouldbe: true, value: css.indexOf('prefers-reduced-motion') > -1 });
    // STRY0015751 – no client-side GlideRecord; data only through the PIVOT REST API
    assertEqual({ name: '5751 no GlideRecord / GlideAjax / g_form in the client', shouldbe: true, value: js.indexOf('GlideRecord') === -1 && js.indexOf('GlideAjax') === -1 && js.indexOf('g_form') === -1 });
    has('5751 REST API', '/api/x_enno_pivot/v1/workspace');
    // STRY0015758 – no sample data
    assertEqual({ name: '5758 no sample data note', shouldbe: -1, value: js.toLowerCase().indexOf('sample data') });
    stepResult.setOutputMessage('Shell, tokens, responsive and accessibility rules are in the deployed UI script; no sample data.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})

export const sprint5DashboardNumbers = Test({
    $id: Now.ID['atf-s5-bareen-dashboard-numbers'],
    name: 'PIVOT STRY0015705 – Dashboard numbers match the records',
    description: 'Builds the workspace snapshot the Dashboard is drawn from and compares its counts with the PIVOT tables: active capabilities, opportunities by state, business outcomes by status and the latest completed run. Then changes an opportunity and checks the snapshot shows the change.',
    active: true,
    failOnServerError: false,
}, (atf) => {
    atf.server.runServerSideScript({
        $id: Now.ID['atf-s5-bareen-dashboard-numbers-step'],
        script: `(function(outputs, steps, params, stepResult, assertEqual) {
    var W = require('x_enno_pivot/pivot/0.0.1/src/server/pivot/workspace-api.ts');
    var count = function (table, query) { var ga = new GlideAggregate(table); if (query) ga.addEncodedQuery(query); ga.addAggregate('COUNT'); ga.query(); return ga.next() ? parseInt(ga.getAggregate('COUNT'), 10) : 0; };
    var snap = W.buildSnapshot();

    // capabilities
    var activeCaps = 0; for (var i = 0; i < snap.capabilities.length; i++) if (snap.capabilities[i].active) activeCaps++;
    assertEqual({ name: 'active capabilities', shouldbe: count('x_enno_pivot_capability', 'active=true'), value: activeCaps });
    // opportunities
    var states = { open: 0, accepted: 0, in_progress: 0, done: 0, rejected: 0 };
    for (var k = 0; k < snap.opportunities.length; k++) { var s = snap.opportunities[k].state; states[s] = (states[s] || 0) + 1; }
    assertEqual({ name: 'all opportunities', shouldbe: count('x_enno_pivot_opportunity', ''), value: snap.opportunities.length });
    assertEqual({ name: 'active opportunities', shouldbe: count('x_enno_pivot_opportunity', 'stateINopen,accepted,in_progress'), value: states.open + states.accepted + states.in_progress });
    // outcomes
    assertEqual({ name: 'business outcomes', shouldbe: count('x_enno_pivot_business_outcome', ''), value: snap.outcomes.length });
    // latest completed run (status complete or complete_with_warnings; the snapshot shows both as complete)
    var a = new GlideRecord('x_enno_pivot_assessment'); a.addQuery('status', 'IN', 'complete,complete_with_warnings'); a.orderByDesc('run_date'); a.setLimit(1); a.query();
    if (a.next()) {
        var latest = null;
        for (var n = 0; n < snap.assessments.length; n++) if (snap.assessments[n].number === a.getValue('number')) latest = snap.assessments[n];
        assertEqual({ name: 'latest completed run ' + a.getValue('number') + ' is in the snapshot', shouldbe: true, value: !!latest });
        assertEqual({ name: 'Platform Value Score of ' + a.getValue('number'), shouldbe: a.getValue('overall_score') === '' ? null : parseFloat(a.getValue('overall_score')), value: latest ? latest.overall_score : 'missing' });
    }

    // AC2 – a change made by an analyst shows on the next load
    var op = new GlideRecord('x_enno_pivot_opportunity'); op.addQuery('state', 'IN', 'open,accepted'); op.setLimit(1); op.query();
    if (op.next()) {
        var num = op.getValue('number'), newEffort = op.getValue('effort') === '5' ? 4 : 5;
        op.setValue('effort', newEffort); op.update();
        var snap2 = W.buildSnapshot(), seen = null;
        for (var q = 0; q < snap2.opportunities.length; q++) if (snap2.opportunities[q].number === num) seen = snap2.opportunities[q];
        assertEqual({ name: 'changed effort shows on reload (' + num + ')', shouldbe: newEffort, value: seen ? seen.effort : null });
    }
    stepResult.setOutputMessage('Dashboard snapshot counts match the PIVOT tables.');
    return true;
})(outputs, steps, params, stepResult, assertEqual);`,
    })
})
