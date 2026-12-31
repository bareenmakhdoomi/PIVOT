/* PIVOT workspace – approved design Concept 27, running on the live PIVOT store (PIV-063).
 * Generated from the approved design by port.py; every change to the design code is listed there.
 */
export function startWorkspace(PV) {
'use strict';
const S = PV.store, F = PV.fmt, AI = PV.ai, L = PV.LABELS, DATA = S.data;
const $ = id => document.getElementById(id);
const PL = (n, one, many) => (Number(n) === 1 ? one : many); // "1 outcome", "2 outcomes"
// Icons: <i data-icon> placeholders are turned into Lucide SVGs by watchIcons() (pivot/icons.js)
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const VIEWS = ['Dashboard', 'Analytics Studio', 'Element Map', 'Capability Library', 'Value & Opportunities', 'Roadmap', 'Assessments', 'Reports', 'Settings', 'Help & Support', 'Contact Support', 'Privacy Policy'];

/* ---------- view state ---------- */
const st = {
  view: 'Dashboard',
  studio: { run: 99, family: 'all', band: 'all' },
  map: { q: '', mode: 'family', sel: '', tab: 'Overview', band: '' },
  lib: { q: '', view: 'active', family: 'all', page: 0, errors: {}, note: '' },
  vo: { family: 'all', phase: 'all', state: 'active', type: 'all', assigned: 'all', q: '', bubble: '', outStatus: 'all', outSource: 'all' },
  road: { owner: 'all', family: 'all', state: 'all' },
  reports: { family: 'all' },
  settings: { tab: 'Scoring & priority', pending: {}, errors: {}, notes: {} },
  read: new Set(S.readNotifications ? S.readNotifications() : []),
  exports: [],
  pages: { dashboardAttention: 0, voOpps: 0, voOutcomes: 0, assessments: 0, reportsGenerated: 0, reportsHeat: 0, reportsOutcomes: 0, reportsInsights: 0 },
  more: { roadNow: 5, roadNext: 5, roadLater: 5, roadDone: 5, reportsBands: 5 }
};

/* ---------- small helpers ---------- */
const hi = () => { const g = S.prop('gap.high_usage_threshold'); return g != null ? g : S.prop('high_usage_threshold'); }, lo = () => S.prop('low_score_threshold');
// STRY0015753 (PIV-053) – every colour comes from the design tokens in styles.js (:root custom properties);
// charts read them at render time through tok(), so no colour is hard-coded in the workspace code.
var TOK = {};
function tok(name) { if (!TOK[name]) { const v = getComputedStyle(document.documentElement).getPropertyValue('--' + name).trim(); if (!v) return 'currentColor'; TOK[name] = v; } return TOK[name]; }
const BAND = {
  strong: { cls: 'prov', label: 'Strong usage', short: 'STRONG', get color() { return tok('chart-2f347d'); } },
  moderate: { cls: 'adop', label: 'Moderate usage', short: 'MODERATE', get color() { return tok('chart-4e55a6'); } },
  low: { cls: 'inst', label: 'Low usage', short: 'LOW', get color() { return tok('chart-c9c9eb'); } },
  notinst: { cls: 'lic', label: 'Licensed, not installed', short: 'NOT INSTALLED', get color() { return 'repeating-linear-gradient(135deg,' + tok('chart-fff') + ',' + tok('chart-fff') + ' 3px,' + tok('chart-c9d0df') + ' 3px,' + tok('chart-c9d0df') + ' 5px)'; } },
  nm: { cls: 'lic', label: 'Not measured', short: 'NOT MEASURED', get color() { return 'repeating-linear-gradient(135deg,' + tok('chart-fff') + ',' + tok('chart-fff') + ' 3px,' + tok('chart-e3e6ee') + ' 3px,' + tok('chart-e3e6ee') + ' 5px)'; } }
};
const BAND_ORDER = ['strong', 'moderate', 'low', 'notinst', 'nm'];
const DONUT = { get strong() { return tok('chart-25b76b'); }, get moderate() { return tok('chart-ffc629'); }, get low() { return tok('chart-ff9948'); }, get notinst() { return tok('chart-ff6474'); }, get nm() { return tok('chart-b8bfce'); } };
const BAND_SOLID = { get strong() { return tok('chart-2f347d'); }, get moderate() { return tok('chart-5f72d8'); }, get low() { return tok('chart-a9b5ef'); }, get notinst() { return tok('chart-c8d0df'); }, get nm() { return tok('chart-e3e6ee'); } };
function bandOf(c, score) {
  if (score === undefined) score = c.score;
  if (c.licensed && !c.installed) return 'notinst';
  if (score == null) return 'nm';
  return score >= hi() ? 'strong' : score >= lo() ? 'moderate' : 'low';
}
function bandText(c) {
  const b = bandOf(c);
  if (b === 'strong') return 'Strong usage — score ' + F.score(c.score) + ', at or above ' + hi();
  if (b === 'moderate') return 'Moderate usage — score ' + F.score(c.score) + ' (' + lo() + '–' + (hi() - 1) + ')';
  if (b === 'low') return 'Low usage — score ' + F.score(c.score) + ', below ' + lo();
  if (b === 'notinst') return 'Licensed but not installed — counts as 0';
  return 'Not measured — no measure or no target, left empty (not 0)';
}
function sym(name) {
  const w = String(name).replace(/\(.*?\)/g, '').split(/\s+[–-]\s+/)[0].split(/\s+/).filter(Boolean);
  if (w.length > 1) return w[0][0].toUpperCase() + w[1][0].toLowerCase();
  return w[0][0].toUpperCase() + (w[0][1] || '').toLowerCase();
}
const famLabel = f => f ? (L.family[f] || f) : 'Needs mapping';
const sign = n => n == null ? '—' : (n > 0 ? '+' : n < 0 ? '−' : '±') + F.num(Math.abs(n), 1);
const phasePill = p => `<span class="pill ${p === 'now' ? 'warn' : p === 'next' ? 'blue' : ''}">${esc(L.phase[p] || p).toUpperCase()}</span>`;
const statePill = s => `<span class="pill ${s === 'rejected' ? 'bad' : s === 'open' || s === 'in_progress' ? 'blue' : ''}">${esc(L.state[s] || s)}</span>`;
const outPill = s => `<span class="pill ${s === 'below_target' ? 'bad' : s === 'not_measured' ? 'warn' : s === 'improved' ? 'blue' : ''}">${esc(L.outcome[s] || s)}</span>`;
const runPill = s => `<span class="pill ${s === 'failed' ? 'bad' : s === 'running' || s === 'queued' ? 'blue' : ''}">${esc(L.status[s] || s)}</span>`;
const families = () => DATA.families.map(f => f.value);
const completedRuns = () => S.assessments().filter(a => a.status === 'complete' || a.status === 'complete_with_warnings').reverse(); // oldest → newest
const isAdmin = () => S.role() === 'admin';
const why = action => ({
  'assessment.run': isAdmin() ? 'The assessment engine arrives in Sprint 4. Runs cannot be started yet.' : 'Only PIVOT admins can start an assessment.',
  'opportunity.work': 'Only analysts and admins can work opportunities.',
  'roadmap.reorder': 'Only analysts and admins can change the roadmap order.',
  'outcome.create': 'Only business owners and admins can create outcomes.',
  'capability.edit': 'Only PIVOT admins can change measurement settings.',
  'settings.edit': 'Only PIVOT admins can change PIVOT properties.',
  'ai.use': S.aiAvailable() ? 'AI features are switched off in Settings.' : 'AI is not set up on this instance.',
  'ai.suggest': !S.aiAvailable() ? 'AI is not set up on this instance.' : S.prop('ai_enabled') ? 'Only analysts and admins can ask for AI suggestions.' : 'AI features are switched off in Settings.'
}[action] || 'Your role cannot do this.');
function gated(action, html, rec) {
  // html = '<button class="..." data-action="...">Label</button>' → disabled with reason when not allowed
  if (S.can(action, rec)) return html;
  return html.replace('<button', `<button disabled aria-disabled="true" title="${esc(why(action))}"`);
}
function runNowControl(running) {
  const reason = S.can('assessment.run') ? '' : why('assessment.run');
  const disabled = reason
    ? `disabled aria-disabled="true" title="${esc(reason)}" aria-describedby="runNowReason"`
    : running ? `disabled title="${esc(running.number)} is running"` : '';
  const button = `<button class="btn primary" data-action="runNow" ${disabled}>${running ? 'Running ' + esc(running.number) + '…' : '<i class="ic" data-icon="play" data-size="16" aria-hidden="true"></i> Run assessment now'}</button>`;
  return reason
    ? `<span style="display:inline-flex;flex-direction:column;align-items:flex-start;gap:4px">${button}<span id="runNowReason" class="record-desc" style="font-size:11px;margin:0">${esc(reason)}</span></span>`
    : button;
}

/* ---------- design helpers kept from the original concept ---------- */
function panel(title, desc, body, extra = '') { return `<section class="panel"><div class="panelhead"><div><h3>${title}</h3><div class="paneldesc">${desc}</div></div>${extra}</div>${body}</section>`; }
function kpi(title, value, sub, icon, color = '', go = '') { return `<section class="kpi${go ? ' clickable' : ''}" ${go}><div class="kpihead"><span>${title}</span><span class="kpiicon ${color}" aria-hidden="true">${icon}</span></div><div class="kpivalue">${value}</div><div class="kpisub">${sub}</div></section>`; }
function sectionHead(title, desc, actions = '') { return `<div class="section-head"><div><h2>${title}</h2><p>${desc}</p></div><div class="headactions">${actions}</div></div>`; }
function pageSlice(items, key, size = 5) { if (st.printing) return { items, total: items.length, page: 0, pages: 1, start: items.length ? 1 : 0, end: items.length }; const total = items.length, pages = Math.max(1, Math.ceil(total / size)); st.pages[key] = Math.max(0, Math.min(st.pages[key] || 0, pages - 1)); const page = st.pages[key]; return { items: items.slice(page * size, page * size + size), total, page, pages, start: total ? page * size + 1 : 0, end: Math.min(total, (page + 1) * size) }; }
function pagerMarkup(key, info, label = 'records') { if (info.total <= 5 || st.printing) return ''; return `<div class="pager"><div class="pager-info">Showing ${info.start}–${info.end} of ${info.total} ${label}</div><div class="pager-actions"><button class="btn" data-page="${key}" data-step="first" ${info.page === 0 ? 'disabled' : ''}><i class="ic" data-icon="chevrons-left" data-size="16" aria-hidden="true"></i> First</button><button class="btn" data-page="${key}" data-step="prev" ${info.page === 0 ? 'disabled' : ''}><i class="ic" data-icon="chevron-left" data-size="16" aria-hidden="true"></i> Previous</button><span class="pager-info pager-page">${info.page + 1} / ${info.pages}</span><button class="btn" data-page="${key}" data-step="next" ${info.page >= info.pages - 1 ? 'disabled' : ''}>Next <i class="ic" data-icon="chevron-right" data-size="16" aria-hidden="true"></i></button><button class="btn" data-page="${key}" data-step="last" ${info.page >= info.pages - 1 ? 'disabled' : ''}>Last <i class="ic" data-icon="chevrons-right" data-size="16" aria-hidden="true"></i></button></div></div>`; }
function loadMoreMarkup(key, shown, total, noun) { return shown >= total ? '' : `<div class="load-more-row"><span>${shown} of ${total} ${noun}</span><button class="btn" data-more="${key}">Show ${Math.min(5, total-shown)} more</button></div>`; }
// S237 – improvement % is capped at 100; past the target a small note shows the full figure
function impText(o) { return o.improvement == null ? '—' : F.num(o.improvement, 1) + '%' + (o.beaten ? ` <small class="imp-beaten" title="Target beaten: ${F.num(o.beaten, 1)}% of the planned improvement">target beaten · ${F.num(o.beaten, 0)}%</small>` : ''); }
function miniMetric(label, value, sub, percent) { return `<div class="metricmini"><span>${label}</span><b>${value}</b><span>${sub}</span>${percent !== undefined ? `<div class="progressline"><i style="width:${Math.max(0, Math.min(100, percent))}%"></i></div>` : ''}</div>`; }
function heading(eyebrow, title, subtitle, actions) { return `<div class="headingrow"><div><div class="eyebrow">${eyebrow}</div><h1 class="h1">${title}</h1><div class="subtitle">${subtitle}</div></div><div class="headactions">${actions || ''}</div></div>`; }
function notify(msg, kind) {
  const live = $('toastLive'); const old = document.querySelector('.toast'); if (old) old.remove();
  const t = document.createElement('div'); t.className = 'toast' + (kind === 'error' ? ' toast-error' : ''); t.textContent = msg; document.body.appendChild(t);
  if (live) live.textContent = msg; setTimeout(() => t.remove(), 3200);
}
function result(r, okMsg) { if (r && typeof r.then === 'function') return r.then(x => result(x, okMsg)); if (!r) return false; if (r.ok) { notify(r.note || okMsg || 'Saved.'); return true; } notify(r.error || 'Please fix the highlighted fields.', 'error'); return false; }

/* ---------- CSV export (real download of what is on screen) ---------- */
function csvDownload(title, file, rows) {
  const body = rows.map(r => r.map(v => { v = v == null ? '' : String(v); return /[",\r\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(',')).join('\r\n');
  const blob = new Blob(['﻿' + body], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  st.exports.unshift({ title, file, ts: S.now(), by: S.user().id, rows: rows.length - 1, redo: title });
  try { window.localStorage.setItem('x_enno_pivot.exports.' + S.user().id, JSON.stringify(st.exports.slice(0, 20))); } catch (e) { /* storage off: this session only */ }
  notify(file + ' downloaded (' + (rows.length - 1) + ' rows).');
}
const EXPORTS = {
  'Capability estate': () => csvDownload('Capability estate', 'pivot_capabilities.csv', [['Number', 'Capability', 'Product family', 'Source', 'Licensed', 'Installed', 'Entitled', 'Allocated', 'Utilization %', 'Measure table', 'Target', 'Actual', 'Score', 'Band', 'Weight', 'Open opportunities', 'Insight']].concat(S.capabilities({ view: 'all' }).map(c => [c.number, c.name, famLabel(c.family), c.sourceLabel, c.licensed ? 'Yes' : 'No', c.installed ? 'Yes' : 'No', c.entitled || '', c.allocated || '', c.utilization == null ? '' : Math.round(c.utilization), c.measure_table || '', c.target == null ? '' : c.target, c.actual == null ? '' : c.actual, c.score == null ? '' : Math.round(c.score), BAND[bandOf(c)].label, c.weight, c.openOpps, S.insights().filter(i => i.capabilityId === c.id).map(i => i.text).join(' ')]))),
  'Opportunities': () => csvDownload('Opportunities', 'pivot_opportunities.csv', [['Number', 'Capability', 'Family', 'Type', 'Description', 'Value', 'Business impact', 'Effort', 'Priority', 'Reason', 'Roadmap', 'State', 'Assigned to', 'Rejection reason']].concat(S.opportunities({ state: 'all' }).map(o => [o.number, o.capabilityName, famLabel(o.family), o.typeLabel, o.description, o.value, o.business_impact, o.effort, o.priority, o.priority_reason, o.phaseLabel, o.stateLabel, o.assignedName, o.rejection_reason]))),
  'Business outcomes': () => csvDownload('Business outcomes', 'pivot_outcomes.csv', [['Objective', 'KPI', 'Capability', 'Owner', 'Direction', 'Baseline', 'Current', 'Target', 'Improvement %', 'Status', 'Important objective', 'Period']].concat(S.outcomes().map(o => [o.objective, o.kpi, o.capabilityName, o.ownerName, L.direction[o.direction], o.baseline == null ? '' : o.baseline, o.current_value == null ? '' : o.current_value, o.target, o.improvement == null ? '' : o.improvement, o.statusLabel, o.important_objective ? 'Yes' : 'No', L.period[o.period] || o.period]))),
  'Roadmap': () => { const rm = S.roadmap(); csvDownload('Roadmap', 'pivot_roadmap.csv', [['Roadmap', 'Order', 'Number', 'Capability', 'Type', 'Priority', 'Reason', 'State', 'Assigned to']].concat(['now', 'next', 'later'].flatMap(p => rm[p].map(o => [L.phase[p], o.sequence, o.number, o.capabilityName, o.typeLabel, o.priority, o.priority_reason, o.stateLabel, o.assignedName])))); },
  'Assessment runs': () => csvDownload('Assessment runs', 'pivot_assessments.csv', [['Number', 'Started', 'Trigger', 'Run by', 'Status', 'Platform Value Score', 'Duration']].concat(S.assessments().map(a => [a.number, F.dateTime(a.run_date), a.trigger, a.byName, L.status[a.status], a.overall_score == null ? '' : a.overall_score, F.dur(a.duration)]))),
  'Decision log': () => csvDownload('Decision log', 'pivot_decision_log.csv', [['Opportunity', 'Capability', 'When', 'Who', 'Entry']].concat(S.opportunities({ state: 'all' }).flatMap(o => S.opportunity(o.number).activity.map(a => [o.number, o.capabilityName, F.dateTime(a.ts), F.user(a.user), a.text])))),
  'Executive value summary': () => { const d = S.dashboard(); csvDownload('Executive value summary', 'pivot_value_summary.csv', [['Measure', 'Value'], ['Assessment', d.assessment.number], ['Run date', F.dateTime(d.assessment.run_date)], ['Platform Value Score', d.score], ['Previous score', d.previousScore], ['Licensed capabilities', d.licensed], ['Licensed and installed', d.installed], ['Outcomes improved', d.outcomesByStatus.improved], ['Outcomes on target', d.outcomesByStatus.on_target], ['Outcomes below target', d.outcomesByStatus.below_target], ['Outcomes not measured', d.outcomesByStatus.not_measured], ['Opportunities in Now', d.roadmap.now.length], ['Opportunities in Next', d.roadmap.next.length], ['Opportunities in Later', d.roadmap.later.length]]); }
};

/* ---------- charts (hand-written SVG / CSS, data from the engine) ---------- */
function lineChart(labels, a, b, aria) {
  const n = labels.length, x = i => 30 + (n > 1 ? i * (276 / (n - 1)) : 138), y = v => 130 - (v / 100) * 110;
  const pts = arr => arr.map((v, i) => v == null ? null : [x(i), y(v)]).filter(Boolean);
  const pa = pts(a), pb = b ? pts(b) : [];
  const area = pa.length ? `<path d="M${pa.map(p => p.join(' ')).join(' L')} L${pa[pa.length - 1][0]} 130 L${pa[0][0]} 130Z" fill="${tok('chart-2864e8')}" opacity=".09"/>` : '';
  const step = Math.ceil(n / 6);
  return `<svg class="linechart" viewBox="0 0 320 160" role="img" aria-label="${esc(aria)}"><title>${esc(aria)}</title><g stroke="${tok('chart-e8edf5')}" stroke-width="1"><path d="M30 20H306 M30 47.5H306 M30 75H306 M30 102.5H306"/></g><g fill="${tok('chart-8a98ad')}" font-size="10"><text x="4" y="23">100</text><text x="9" y="50">75</text><text x="9" y="78">50</text><text x="9" y="105">25</text><text x="18" y="133">0</text>${labels.map((l, i) => i % step === 0 || i === n - 1 ? `<text x="${x(i) - 12}" y="152">${esc(l)}</text>` : '').join('')}</g>${area}<polyline points="${pa.map(p => p.join(',')).join(' ')}" fill="none" stroke="${tok('chart-2864e8')}" stroke-width="2.5"/>${b ? `<polyline points="${pb.map(p => p.join(',')).join(' ')}" fill="none" stroke="${tok('chart-bdc9ef')}" stroke-width="2" stroke-dasharray="5 4"/>` : ''}${pa.map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="3.3" fill="${tok('chart-2864e8')}"/>`).join('')}</svg>`;
}
function conic(parts) { // parts: [[color, count]]
  const total = parts.reduce((s, p) => s + p[1], 0) || 1; let acc = 0;
  return 'conic-gradient(' + parts.map(([c, v]) => { const a = acc; acc += v / total * 100; return `${c} ${a.toFixed(2)}% ${acc.toFixed(2)}%`; }).join(',') + ')';
}
function trendBars(vals) { const max = Math.max(1, ...vals.filter(v => v != null)); return `<div class="mini-bars" aria-hidden="true">${vals.map((v,i) => `<i style="--chart-index:${i};height:${v == null ? 2 : Math.max(4, v / max * 100)}%"></i>`).join('')}</div>`; }
function miniRankedBars(vals) { const list = vals.filter(v => v != null).slice(0, 7); const max = Math.max(1, ...list); return `<div class="mini-ranked" role="img" aria-label="Ranked opportunity priorities">${list.map((v,i) => `<div class="mini-ranked-row"><span>${i+1}</span><i><b style="width:${Math.max(6, v/max*100)}%"></b></i><strong>${Math.round(v)}</strong></div>`).join('')}</div>`; }
function miniLineTrend(vals) { const list = vals.filter(v => v != null).slice(-8); if (!list.length) return '<div class="mini-empty">No duration data</div>'; const max = Math.max(1, ...list), min = Math.min(0, ...list); const pts = list.map((v,i) => ({x: 10 + (list.length===1?0:i*80/(list.length-1)), y: 72 - ((v-min)/(max-min || 1))*54, v})); const path = pts.map((p,i)=>(i?'L':'M')+p.x+','+p.y).join(' '); return `<svg class="mini-line-svg" viewBox="0 0 100 82" preserveAspectRatio="none" role="img" aria-label="Assessment duration trend"><defs><linearGradient id="runLineFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${tok('chart-6579ee')}" stop-opacity=".24"/><stop offset="100%" stop-color="${tok('chart-6579ee')}" stop-opacity="0"/></linearGradient></defs><path d="${path} L ${pts[pts.length-1].x},76 L ${pts[0].x},76 Z" fill="url(#runLineFill)"/><path d="${path}" fill="none" stroke="${tok('chart-5969e8')}" stroke-width="2.2" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/>${pts.map((p,i)=>`<circle cx="${p.x}" cy="${p.y}" r="${i===pts.length-1?2.8:1.8}" fill="${tok('chart-fff')}" stroke="${tok('chart-5969e8')}" stroke-width="1.4"><title>${p.v.toFixed(1)} minutes</title></circle>`).join('')}<path d="M5 76 H95" stroke="${tok('chart-dfe5f5')}" stroke-width=".8"/></svg>`; }

function miniAreaTrend(vals) { const list = vals.filter(v => v != null).slice(-12); if (!list.length) return '<div class="mini-empty">No score history</div>'; const max = Math.max(1, ...list), min = Math.min(0, ...list); const pts = list.map((v,i) => ({x: 5 + (list.length===1?0:i*90/(list.length-1)), y: 68 - ((v-min)/(max-min || 1))*49, v})); const path = pts.map((p,i)=>(i?'L':'M')+p.x+','+p.y).join(' '); return `<svg class="mini-area-svg" viewBox="0 0 100 78" preserveAspectRatio="none" role="img" aria-label="Platform value score trend"><defs><linearGradient id="valueAreaFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${tok('chart-5a72ee')}" stop-opacity=".34"/><stop offset="100%" stop-color="${tok('chart-8c83f2')}" stop-opacity=".02"/></linearGradient></defs><path class="area-fill" d="${path} L ${pts[pts.length-1].x},72 L ${pts[0].x},72 Z" fill="url(#valueAreaFill)"/><path class="draw-line" d="${path}" fill="none" stroke="${tok('chart-5269e8')}" stroke-width="2.4" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/>${pts.map((p,i)=>`<circle class="chart-point" style="--point-delay:${i*55}ms" cx="${p.x}" cy="${p.y}" r="${i===pts.length-1?3:2}" fill="${tok('chart-fff')}" stroke="${tok('chart-5269e8')}" stroke-width="1.4"><title>Score ${Math.round(p.v)}</title></circle>`).join('')}<path d="M4 72 H96" stroke="${tok('chart-dfe5f5')}" stroke-width=".8"/></svg>`; }
function miniLollipop(vals) { const list = vals.filter(v => v != null).slice(0,7); if (!list.length) return '<div class="mini-empty">No opportunity scores</div>'; const max = Math.max(1, ...list); const barW = 18, gap = 13, startX = 12, baseY = 88, usableH = 58; return `<svg class="mini-priority-svg" viewBox="0 0 240 108" preserveAspectRatio="none" role="img" aria-label="Opportunity priority ranking, vertical columns"><defs><linearGradient id="priorityBarsFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${tok('chart-7667ee')}"/><stop offset="100%" stop-color="${tok('chart-4e83f4')}"/></linearGradient></defs>${[0,1,2].map(i=>`<line x1="5" y1="${baseY-i*27}" x2="235" y2="${baseY-i*27}" stroke="${tok('chart-e6eafa')}" stroke-width=".8" stroke-dasharray="2 3"/>`).join('')}${list.map((v,i)=>{const h=Math.max(8,v/max*usableH),x=startX+i*(barW+gap);return `<g class="priority-column" style="--bar-delay:${i*65}ms"><rect x="${x}" y="${baseY-h}" width="${barW}" height="${h}" rx="4" fill="url(#priorityBarsFill)" opacity="${i===0?1:.82}"><title>Rank ${i+1}: priority ${Number(v).toFixed(1)}</title></rect><text x="${x+barW/2}" y="${Math.max(10,baseY-h-4)}" text-anchor="middle" font-size="10" fill="${tok('chart-5263a6')}" font-weight="700">${Number(v).toFixed(1)}</text><text x="${x+barW/2}" y="101" text-anchor="middle" font-size="10" fill="${tok('chart-7a87a5')}">${i+1}</text></g>`}).join('')}<line x1="5" y1="${baseY}" x2="235" y2="${baseY}" stroke="${tok('chart-cfd8ef')}" stroke-width="1"/></svg>`; }
function miniDurationDots(vals) { const list = vals.filter(v => v != null).slice(-8); if (!list.length) return '<div class="mini-empty">No duration data</div>'; const max = Math.max(1, ...list); return `<div class="duration-dots" role="img" aria-label="Assessment duration by run">${list.map((v,i)=>`<div class="duration-dot-row" style="--row-delay:${i*60}ms"><span>R${i+1}</span><div class="duration-track"><i style="width:${Math.max(4,v/max*100)}%"></i><b style="left:${Math.max(4,v/max*100)}%" title="${v.toFixed(1)} minutes"></b></div><strong>${v.toFixed(1)}</strong></div>`).join('')}</div>`; }

/* ---------- per-run figures for Analytics Studio ---------- */
function runSnapshot(idx) {
  const caps = S.capabilities({ view: 'active' });
  return caps.map(c => { const sc = c.trend[idx]; return Object.assign({}, c, { score: sc === undefined ? null : sc }); });
}
function outcomeShareByRun() {
  const runs = completedRuns().slice(-8).map(a => a.number), outs = S.outcomes().map(o => S.outcome(o.id));
  return runs.map(num => { let m = 0, ok = 0; outs.forEach(o => { const r = o.results.find(x => x.assessment === num); if (r && r.status !== 'not_measured') { m++; if (r.status === 'improved' || r.status === 'on_target') ok++; } }); return m ? ok / m * 100 : null; });
}

/* =====================================================================
   DASHBOARD
   ===================================================================== */
// STRY0015796 AC3 (PIV-068) – whole-number checks in the workspace before the scores are sent; the server keeps its own rule too
function scoreErrors(f) {
  const e = {}, whole = (x, lo, hi) => String(x).trim() !== '' && /^-?\d+$/.test(String(x).trim()) && +x >= lo && +x <= hi;
  if (!whole(f.value.value, 1, 5)) e.value = 'Value is a whole number from 1 to 5.';
  if (String(f.business_impact.value).trim() !== '' && !whole(f.business_impact.value, 0, 5)) e.business_impact = 'Business impact is a whole number from 0 to 5, or empty.';
  if (!whole(f.effort.value, 1, 5)) e.effort = 'Effort is a whole number from 1 to 5.';
  return e;
}
function dashboardHome() {
  // S261: story wording restored (STRY0015699–5704, PIV-037); the 9 Dec plain-words version is replaced at the team's request
  const d = S.dashboard(), a = d.assessment, run = d.running, ob = d.outcomesByStatus, outs = d.outcomes.length;
  const delta = d.previousScore == null || d.score == null ? null : Math.round((d.score - d.previousScore) * 10) / 10;
  const caps = S.capabilities({ view: 'active' }), scored = caps.filter(c => c.score != null).length;
  const onTrack = ob.improved + ob.on_target, measuredOut = outs - ob.not_measured;
  const stale = caps.filter(c => c.stale);
  const top = d.roadmap.now.slice(0, 3);
  const hero = `<div class="signal-hero"><div class="signal-copy"><div class="signal-kicker"><span class="signal-live"></span> ${run ? 'Assessment ' + esc(run.number) + ' running · step ' + (run.log.length ? run.log[run.log.length - 1].step : 1) + ' of 10' : 'Platform pulse · ' + esc(a.number)}</div><div class="signal-title">Platform Value Score ${F.num(d.score, 1)}${delta == null ? '.' : delta === 0 ? ', unchanged since the previous run.' : delta > 0 ? ', up ' + F.num(delta, 1) + ' since the previous run.' : ', down ' + F.num(-delta, 1) + ' since the previous run.'}</div><div class="signal-text">${esc(a.number)} ran ${esc(F.dateTime(a.run_date))} (${esc(a.trigger.toLowerCase())}) and checked ${a.counts.capabilities} ${PL(a.counts.capabilities, 'capability', 'capabilities')}. ${a.counts.notMeasured} ${PL(a.counts.notMeasured, 'is', 'are')} Not Measured and left out of the score, not counted as 0. ${d.licensed - d.installed} licensed ${PL(d.licensed - d.installed, 'capability is', 'capabilities are')} not installed.</div><div class="signal-footer"><button class="signal-tag" data-view="Roadmap"><strong>${d.roadmap.now.length}</strong> ${PL(d.roadmap.now.length, 'opportunity', 'opportunities')} in Now</button><button class="signal-tag" data-view="Value & Opportunities"><strong>${ob.below_target}</strong> ${PL(ob.below_target, 'outcome', 'outcomes')} below target</button><button class="signal-tag" data-asm="${esc(a.number)}">Last assessment · ${esc(F.date(a.run_date))}</button></div></div><div class="signal-stats"><div class="signal-stat"><span>Score change</span><b>${sign(delta)}</b><em>${delta == null ? 'First run' : delta === 0 ? '→ No change' : delta > 0 ? '↗ Improving' : '↘ Falling'}</em></div><div class="signal-stat"><span>Outcomes on track</span><b>${outs ? onTrack + ' / ' + measuredOut : '—'}</b><em>${outs ? ob.not_measured + ' not measured' : 'No business outcomes yet'}</em></div></div></div>`;
  const signals = [
    { t: delta == null ? 'First assessment' : delta === 0 ? 'Platform Value Score is unchanged' : delta > 0 ? 'Platform Value Score is rising' : 'Platform Value Score fell', s: 'Weighted score of ' + scored + ' scored capabilities, ' + F.num(d.score, 1) + ' now', v: sign(delta), pos: delta > 0, go: 'data-view="Analytics Studio"' },
    { t: (d.licensed - d.installed) + (d.licensed - d.installed === 1 ? ' licensed capability is not installed' : ' licensed capabilities are not installed'), s: d.licensedNotInstalled.map(c => c.name).slice(0, 3).join(', ') + (d.licensedNotInstalled.length > 3 ? '…' : ''), v: d.installed + ' / ' + d.licensed, go: 'data-view="Element Map"' },
    { t: ob.below_target + (ob.below_target === 1 ? ' business outcome is below target' : ' business outcomes are below target'), s: d.outcomes.filter(o => o.status === 'below_target').map(o => o.kpi).join('; '), v: measuredOut ? Math.round(onTrack / measuredOut * 100) + '% on track' : '—', go: 'data-view="Value & Opportunities"' }
  ];
  const attention = [];
  d.insights.forEach(i => attention.push({ item: i.capability, fam: famLabel((S.capability(i.capabilityId) || {}).family), sig: i.kind === 'high_usage_below_target' ? '<span class="pill warn">High usage, outcome below target</span>' : '<span class="pill warn">Low usage, important objective</span>', next: i.text, go: `data-cap-open="${i.capabilityId}"` }));
  stale.forEach(c => attention.push({ item: c.name, fam: famLabel(c.family), sig: '<span class="pill bad">Stale source data</span>', next: c.staleNote + '. Check the source before acting on its score.', go: `data-cap-open="${c.id}"` }));
  if (d.needsMapping) attention.push({ item: d.needsMapping + ' ' + PL(d.needsMapping, 'capability', 'capabilities') + ' need a product family', fam: 'Needs mapping', sig: '<span class="pill blue">Mapping</span>', next: 'An admin sets the product family so they appear in family reports.', go: 'data-action="needsMapping"' });
  d.notMeasured.outcomes.forEach(o => attention.push({ item: o.kpi, fam: famLabel((S.capability(o.capability) || {}).family), sig: '<span class="pill warn">Outcome not measured</span>', next: 'No measured value yet. ' + o.ownerName + ' owns this outcome.', go: `data-out="${o.id}"` }));
  const attentionPage = pageSlice(attention, 'dashboardAttention', 5);
  return heading('PIVOT / OVERVIEW', 'Dashboard', 'Value and outcomes first, then scores and usage, then the opportunities and roadmap that follow from them.', `${isAdmin() && d.needsMapping ? `<button class="btn primary" data-action="needsMapping">${d.needsMapping} ${PL(d.needsMapping, 'capability', 'capabilities')} need a product family</button>` : ''}<button class="btn" data-view="Analytics Studio">Open Analytics Studio <i class="ic" data-icon="arrow-right" data-size="16" aria-hidden="true"></i></button><button class="btn" data-view="Reports">View reports <i class="ic" data-icon="arrow-right" data-size="16" aria-hidden="true"></i></button>`) + hero
    + `<div class="kpis">${kpi('CAPABILITIES', caps.length, scored + ' scored · ' + (caps.length - scored) + ' not measured or not installed', '<i class="ic" data-icon="blocks" data-size="20" aria-hidden="true"></i>', '', 'data-view="Capability Library" role="link" tabindex="0"')}${kpi('PLATFORM VALUE SCORE', F.num(d.score, 1), (delta == null ? 'First run' : (delta === 0 ? '→ ' : delta > 0 ? '↑ ' : '↓ ') + F.num(Math.abs(delta), 1) + ' vs ' + esc(completedRuns().slice(-2)[0].number)), '<i class="ic" data-icon="gauge" data-size="20" aria-hidden="true"></i>', 'green', 'data-view="Analytics Studio" role="link" tabindex="0"')}${kpi('BUSINESS OUTCOMES', outs || '—', outs ? onTrack + ' improved or on target · ' + ob.below_target + ' below' : 'No business outcomes yet', '<i class="ic" data-icon="flag" data-size="20" aria-hidden="true"></i>', 'purple', 'data-view="Value & Opportunities" role="link" tabindex="0"')}${kpi('ACTIVE OPPORTUNITIES', d.roadmap.now.length + d.roadmap.next.length + d.roadmap.later.length, d.roadmap.now.length + ' Now · ' + d.roadmap.next.length + ' Next · ' + d.roadmap.later.length + ' Later', '<i class="ic" data-icon="lightbulb" data-size="20" aria-hidden="true"></i>', 'orange', 'data-view="Roadmap" role="link" tabindex="0"')}</div>`
    + `<div class="dashboard-focus-grid"><section class="panel focus-panel"><div class="panelhead"><div><h3>Executive signals</h3><div class="paneldesc">What changed in ${esc(a.number)}</div></div><span class="pill blue">This run</span></div><div class="signal-list">${signals.map((s, i) => `<button class="signal-row" ${s.go}><span class="signal-index">0${i + 1}</span><span class="signal-body"><b>${esc(s.t)}</b><span>${esc(s.s)}</span></span><strong class="${s.pos ? 'signal-positive' : ''}">${esc(s.v)}</strong></button>`).join('')}</div><button class="btn" data-view="Analytics Studio">Explore detailed analytics <i class="ic" data-icon="arrow-right" data-size="16" aria-hidden="true"></i></button></section>`
    + `<section class="panel focus-panel"><div class="panelhead"><div><h3>Priority queue</h3><div class="paneldesc">Top of the Now column, highest priority first</div></div><span class="pill warn">${d.roadmap.now.length} in Now</span></div><div class="priority-stack">${top.map(o => `<button class="priority-item" data-opp="${o.number}"><span class="priority-mark ${o.priority >= 3 ? 'urgent' : 'mid'}" aria-hidden="true">${o.type === 'idle_licences' || o.type === 'shelfware' ? '<i class="ic" data-icon="triangle-alert" data-size="16" aria-hidden="true"></i>' : '<i class="ic" data-icon="trending-up" data-size="16" aria-hidden="true"></i>'}</span><span><b>${esc(o.capabilityName)}</b><p>${esc(famLabel(o.family))} · ${esc(o.description)}</p><span class="priority-meta">PRIORITY ${F.pri(o.priority)} · ${esc(o.typeLabel.toUpperCase())} · ${o.assignedName ? esc(o.assignedName.toUpperCase()) : 'UNASSIGNED'}</span></span></button>`).join('') || '<p class="record-desc">Nothing in Now.</p>'}</div><button class="btn primary" data-view="Value & Opportunities">Review opportunities <i class="ic" data-icon="arrow-right" data-size="16" aria-hidden="true"></i></button></section></div>`
    + sectionHead('Needs attention', 'Usage-versus-outcome insights, stale source data, mapping gaps and outcomes without a measured value.', `<button class="btn" data-view="Value & Opportunities">View opportunities <i class="ic" data-icon="arrow-right" data-size="16" aria-hidden="true"></i></button>`)
    + `<div class="panel"><div class="table-wrap"><table class="table"><thead><tr><th scope="col">Item</th><th scope="col">Family</th><th scope="col">Signal</th><th scope="col">Next step</th></tr></thead><tbody>${attentionPage.items.map(r => `<tr class="rowlink" ${r.go} tabindex="0"><td><b>${esc(r.item)}</b></td><td>${esc(r.fam)}</td><td>${r.sig}</td><td>${esc(r.next)}</td></tr>`).join('') || '<tr><td colspan="4" class="record-desc">Nothing needs attention right now.</td></tr>'}</tbody></table></div>${pagerMarkup('dashboardAttention', attentionPage, 'items')}</div>`;
}

/* =====================================================================
   ANALYTICS STUDIO
   ===================================================================== */
function analyticsStudio() {
  const runs = completedRuns().slice(-8), s = st.studio; if (s.run > runs.length - 1) s.run = runs.length - 1;
  const run = runs[s.run], snap = runSnapshot(s.run).filter(c => (s.family === 'all' || c.family === s.family) && (s.band === 'all' || bandOf(c) === s.band));
  const fams = families().filter(f => snap.some(c => c.family === f)); if (snap.some(c => !c.family)) fams.push('');
  const famScore = f => { const cs = snap.filter(c => (c.family || '') === f && c.score != null); const w = cs.reduce((t, c) => t + c.weight, 0); return w ? cs.reduce((t, c) => t + c.score * c.weight, 0) / w : null; };
  const bars = fams.map(f => {
    const cs = snap.filter(c => (c.family || '') === f), sc = famScore(f), parts = BAND_ORDER.map(b => cs.filter(c => bandOf(c) === b).length);
    return `<div class="barcol" tabindex="0" role="img" title="${esc(famLabel(f))}: score ${F.score(sc)}, ${cs.length} ${PL(cs.length, 'capability', 'capabilities')}" aria-label="${esc(f ? famLabel(f) : 'Unmapped')}: score ${F.score(sc)}, ${cs.length} ${PL(cs.length, 'capability', 'capabilities')}"><span class="barvalue">${F.score(sc)}</span><div class="barstack" style="height:${sc == null ? 4 : Math.max(4, sc)}%">${parts.map((v, i) => v ? `<i style="height:${v / cs.length * 100}%;background:${BAND[BAND_ORDER[i]].color === BAND.notinst.color || BAND_ORDER[i] === 'nm' ? BAND[BAND_ORDER[i]].color : BAND_SOLID[BAND_ORDER[i]]}"></i>` : '').join('')}</div><span class="barlabel">${esc(f ? famLabel(f) : 'Unmapped')}</span></div>`;
  }).join('');
  const counts = BAND_ORDER.map(b => [b, snap.filter(c => bandOf(c) === b).length]);
  const hist = completedRuns().slice(-8), share = outcomeShareByRun();
  const first = hist[0], last = hist[hist.length - 1];
  const scored = snap.filter(c => c.score != null);
  const w = scored.reduce((t, c) => t + c.weight, 0), pvs = w ? scored.reduce((t, c) => t + c.score * c.weight, 0) / w : null;
  const now = S.roadmap().now.slice(0, 3);
  const famOpts = families().map(f => `<option value="${f}" ${s.family === f ? 'selected' : ''}>${esc(L.family[f])}</option>`).join('');
  const running = S.running();
  return heading('PIVOT / ANALYTICS', 'Analytics Studio', 'Scores, usage bands and value trend from the assessment runs. Every figure is calculated by PIVOT from the capability results.', `<button class="btn" data-action="exportCaps">Export CSV <i class="ic" data-icon="download" data-size="16" aria-hidden="true"></i></button>${runNowControl(running)}`)
    + `<div class="filters"><label class="field">Assessment run<select id="studioRun">${runs.map((r, i) => `<option value="${i}" ${i === s.run ? 'selected' : ''}>${esc(r.number)} · ${esc(F.date(r.run_date))}</option>`).join('')}</select></label><label class="field">Product family<select id="studioFamily"><option value="all">All product families</option>${famOpts}</select></label><label class="field">Usage band<select id="studioBand"><option value="all">All bands</option>${BAND_ORDER.map(b => `<option value="${b}" ${s.band === b ? 'selected' : ''}>${BAND[b].label}</option>`).join('')}</select></label><span class="filters-meta">${esc(run.number)} · ${esc(F.dateTime(run.run_date))} · ${esc(run.trigger)}</span></div>`
    + `<div class="kpis">${kpi('CAPABILITIES IN VIEW', snap.length, scored.length + ' scored · ' + (snap.length - scored.length) + ' not scored', '<i class="ic" data-icon="blocks" data-size="20" aria-hidden="true"></i>')}${kpi('WEIGHTED SCORE', F.num(pvs, 1), s.family === 'all' && s.band === 'all' ? 'Platform Value Score for this run' : 'For the filtered capabilities', '<i class="ic" data-icon="gauge" data-size="20" aria-hidden="true"></i>', 'green')}${kpi('LOW USAGE', counts[2][1], 'Score below ' + lo() + ' (low adoption rule)', '<i class="ic" data-icon="triangle-alert" data-size="20" aria-hidden="true"></i>', 'orange')}${kpi('SCORE SINCE ' + esc(first.number), sign(last.overall_score - first.overall_score), F.num(first.overall_score, 1) + ' <i class="ic" data-icon="arrow-right" data-size="12" aria-hidden="true"></i> ' + F.num(last.overall_score, 1) + ' over ' + hist.length + ' ' + PL(hist.length, 'run', 'runs') + '', '<i class="ic" data-icon="trending-up" data-size="20" aria-hidden="true"></i>', 'purple')}</div>`
    + `<div class="charts">${panel('Score by product family', 'Bar height = weighted family score; segments = share of capabilities per usage band', `<div class="bar-chart" role="img" aria-label="Weighted score per product family"><div class="yaxis"><span>100</span><span>75</span><span>50</span><span>25</span><span>0</span></div><div class="bars">${bars || '<p class="record-desc" style="margin:auto">No capabilities match.</p>'}</div></div><div class="chartlegend">${BAND_ORDER.map(b => `<span><i class="dot" style="background:${b === 'notinst' || b === 'nm' ? BAND[b].color : BAND_SOLID[b]};${b === 'nm' || b === 'notinst' ? 'border:1px solid ' + tok('chart-c8d0df') + '' : ''}"></i>${BAND[b].label}</span>`).join('')}</div>`)}`
    + panel('Platform Value Score by run', 'Σ(score × weight) ÷ Σ(weight) · last ' + hist.length + ' completed runs', `${hist.length < 2 ? '<p class="record-desc" style="padding:40px 0;text-align:center">Trend appears after the second assessment run.</p>' : lineChart(hist.map(h => F.dateShort(h.run_date)), hist.map(h => h.overall_score), share, 'Platform Value Score from ' + F.num(first.overall_score, 1) + ' to ' + F.num(last.overall_score, 1))}<div class="chartlegend"><span><i class="dot" style="background:${tok('chart-2864e8')}"></i>Platform Value Score</span><span><i class="dot" style="background:${tok('chart-bdc9ef')}"></i>% of measured outcomes improved or on target</span></div>`)
    + panel('Capabilities by usage band', snap.length + ' ' + PL(snap.length, 'capability', 'capabilities') + ' in view', `<div class="donutwrap"><div class="donut" style="background:${conic(counts.map(([b, v]) => [DONUT[b], v]))} !important" role="img" aria-label="${counts.map(([b, v]) => BAND[b].label + ' ' + v).join(', ')} !important"><div class="donutcenter"><b>${snap.length}</b><span>Capabilities</span></div></div><div class="legend-right">${counts.map(([b, v]) => `<button class="legenditem" data-studio-band="${b}"><i class="dot" style="background:${DONUT[b]}"></i><span>${BAND[b].label}<small style="display:block;color:${tok('chart-8997aa')}">${snap.length ? Math.round(v / snap.length * 100) : 0}%</small></span><span class="count">${v}</span></button>`).join('')}</div></div>`) + `</div>`
    + `<div class="viewplaceholder"><div class="panelhead"><div><h3>What needs attention</h3><div class="paneldesc">Top three opportunities in Now, ranked by (value + impact) ÷ effort</div></div><button class="btn" data-view="Value & Opportunities">View value &amp; opportunities <i class="ic" data-icon="arrow-right" data-size="16" aria-hidden="true"></i></button></div><div class="attention-grid">${now.map(o => `<button class="attention-card now" data-opp="${o.number}"><span class="pill warn">NOW · ${F.pri(o.priority)}</span><b>${esc(o.capabilityName)}</b><span>${esc(o.typeLabel)} · ${esc(o.description)}</span></button>`).join('')}</div></div>`;
}

/* =====================================================================
   ELEMENT MAP
   ===================================================================== */
function topOpp(capId) { return S.opportunities({ capability: capId })[0]; }
function tileMarkup(c) {
  const b = bandOf(c), o = topOpp(c.id);
  return `<button class="tile ${BAND[b].cls} ${c.id === st.map.sel ? 'selected' : ''} ${o ? 'has-horizon' : ''}" data-tile="${c.id}" title="${esc(c.name)} · ${esc(BAND[b].label)}${c.score != null ? ' · score ' + F.score(c.score) : ''}${o ? ' · open opportunity: ' + L.phase[o.phase] : ''}" aria-pressed="${c.id === st.map.sel}" aria-label="${esc(c.name)}, ${esc(BAND[b].label)}${c.score != null ? ', score ' + F.score(c.score) : ''}${o ? ', open opportunity in ' + L.phase[o.phase] : ''}"><span class="tile-top"><span class="symbol">${esc(sym(c.name))}</span>${o ? `<span class="horizon h-${o.phase}" aria-hidden="true">${L.phase[o.phase].toUpperCase()}</span>` : ''}<span class="score">${F.score(c.score)}</span></span><span><span class="tilename">${esc(c.name)}</span></span>${c.score != null ? `<span class="scorebar" aria-hidden="true"><i style="width:${Math.max(0, Math.min(100, Math.round(c.score)))}%"></i></span>` : ''}</button>`;
}
function mapDetailBody(c, tab) {
  if (tab === 'Usage') return `<div class="detailfacts"><span>Measure table</span><b>${esc(c.measure_table || '—')}</b><span>Look-back</span><b>${c.days_back ? c.days_back + ' days' : '—'}</b><span>Actual</span><b>${F.num(c.actual)}</b><span>Target</span><b>${F.num(c.target)}</b><span>Licences</span><b>${c.entitled ? c.allocated + ' of ' + c.entitled : 'Not a subscription'}</b><span>Utilization</span><b>${F.pct(c.utilization)}</b><span>Last 8 runs</span><b>${c.trend.map(v => F.score(v)).join(' · ')}</b></div>`;
  if (tab === 'Outcomes') { const outs = S.outcomes({ capability: c.id }); return outs.length ? `<div class="mini-list">${outs.map(o => `<button data-out="${o.id}"><b>${esc(o.kpi)}</b><span>${esc(o.statusLabel)} · ${F.num(o.current_value, 1)} of target ${F.num(o.target, 1)}</span></button>`).join('')}</div>` : '<p class="record-desc">No business outcome is linked to this capability.</p>'; }
  if (tab === 'Opportunities') { const ops = S.opportunities({ capability: c.id, state: 'all' }); return ops.length ? `<div class="mini-list">${ops.map(o => `<button data-opp="${o.number}"><b>${esc(o.number)} · ${esc(o.typeLabel)}</b><span>${esc(o.stateLabel)} · ${esc(o.phaseLabel)} · priority ${F.pri(o.priority)}</span></button>`).join('')}</div>` : '<p class="record-desc">No opportunity. None of the six gap rules applies.</p>'; }
  return `<div class="detailfacts"><span>Product family</span><b>${esc(famLabel(c.family))}</b><span>Source</span><b>${esc(c.sourceLabel)}</b><span>Usage band</span><b>${esc(BAND[bandOf(c)].label)}</b><span>Score</span><b>${F.score(c.score)}</b><span>Weight</span><b>${c.weight}</b><span>Last discovered</span><b>${esc(F.date(c.last_discovered))}</b></div>`;
}
function renderDetail() {
  const c = S.capability(st.map.sel) || S.capabilities({ view: 'active' })[0]; const o = topOpp(c.id);
  return `<aside><div class="detailpanel"><div class="smallcaps">${esc(famLabel(c.family))} · ${esc(c.number)}</div><div class="detailtop"><div class="largesymbol">${esc(sym(c.name))}</div><div><div class="detailname">${esc(c.name)}</div><div class="detailscore">${esc(bandText(c))}</div></div></div><div class="opportunity">${o ? '<i class="ic" data-icon="triangle-alert" data-size="14" aria-hidden="true"></i> Open opportunity · ' + esc(o.typeLabel) + ' · priority ' + F.pri(o.priority) : '<i class="ic" data-icon="circle-dashed" data-size="14" aria-hidden="true"></i> No open opportunity'}${c.stale ? '<br><i class="ic" data-icon="triangle-alert" data-size="14" aria-hidden="true"></i> ' + esc(c.staleNote) : ''}</div><button class="btn primary detailbtn" data-cap-open="${c.id}">View capability details <i class="ic" data-icon="chevron-right" data-size="16" aria-hidden="true"></i></button><div class="detailtabs" role="tablist">${['Overview', 'Usage', 'Outcomes', 'Opportunities'].map(t => `<button role="tab" aria-selected="${st.map.tab === t}" class="${st.map.tab === t ? 'active' : ''}" data-detailtab="${t}">${t}</button>`).join('')}</div><div id="detailTabBody">${mapDetailBody(c, st.map.tab)}</div></div></aside>`;
}
function mapColumn(cl) {
  if (!cl.items.length) return '<div class="emptycol">No matching capabilities</div>';
  const key = 'map:' + st.map.mode + ':' + cl.label, limit = st.more[key] || 5, rest = cl.items.length - limit;
  return cl.items.slice(0, limit).map(tileMarkup).join('')
    + (rest > 0 ? `<button class="btn map-more" data-more="${esc(key)}" aria-label="Load ${Math.min(10, rest)} more in ${esc(cl.label)}" title="${rest} more in this column">+${rest} more</button>` : '')
    + (cl.family && cl.items.length > 20 ? `<button class="map-viewall" data-action="mapViewAll" data-family="${esc(cl.family)}">View all ${cl.items.length} <i class="ic" data-icon="arrow-right" data-size="12" aria-hidden="true"></i></button>` : '');
}
function elementMap() {
  const q = st.map.q.toLowerCase(), all = S.capabilities({ view: 'active' });
  const shown = all.filter(c => (!q || (c.name + ' ' + famLabel(c.family) + ' ' + sym(c.name) + ' ' + c.number).toLowerCase().includes(q)) && (!st.map.band || bandOf(c) === st.map.band));
  let cols;
  if (st.map.mode === 'band') cols = BAND_ORDER.map(b => ({ label: BAND[b].label, items: shown.filter(c => bandOf(c) === b) }));
  else { cols = families().filter(f => all.some(c => c.family === f)).map(f => ({ label: L.family[f], family: f, items: shown.filter(c => c.family === f) })); if (all.some(c => !c.family)) cols.push({ label: 'UNMAPPED', family: '__unmapped', title: 'Needs mapping: no product family yet', items: shown.filter(c => !c.family) }); }
  cols.forEach(cl => cl.items.sort((a, b) => (b.score == null ? -1 : b.score) - (a.score == null ? -1 : a.score)));
  const colSummary = cl => { const sc = cl.items.filter(c => c.score != null), open = cl.items.filter(c => topOpp(c.id)).length; return (sc.length ? 'avg ' + Math.round(sc.reduce((t, c) => t + Number(c.score), 0) / sc.length) : 'no scores') + (open ? ' · ' + open + ' open' : ''); };
  const groups = cols.map(cl => `<div class="familycol"><div class="familylabel" title="${esc(cl.title || cl.label)} · ${cl.items.length}"><span class="familyname">${esc(cl.label)}</span><span class="familycount">${cl.items.length} ${cl.items.length === 1 ? 'capability' : 'capabilities'}</span><span class="familysum">${esc(colSummary(cl))}</span></div>${mapColumn(cl)}</div>`).join('');
  const legend = `<div class="maplegend" role="group" aria-label="Filter by usage band"><span class="maplegend-title">Usage band</span>${[['strong', 'Strong · ' + hi() + '+'], ['moderate', 'Moderate · ' + lo() + '–' + (hi() - 1)], ['low', 'Low · below ' + lo()], ['notinst', 'Not installed'], ['nm', 'Not measured']].map(([b, t]) => `<button class="maplegend-item ${st.map.band === b ? 'active' : ''}" data-action="mapBand" data-band="${b}" aria-pressed="${st.map.band === b}"><i class="swatch sw-${b}"></i>${t}</button>`).join('')}<span class="maplegend-flags"><i class="flag h-now"></i>Now <i class="flag h-next"></i>Next opportunity</span></div>`;
  return heading('PIVOT / CAPABILITY LANDSCAPE', 'Element Map', 'Every active capability is an element. Columns are product families; each tile shows its score and usage band. Hatched tiles are licensed but not installed, or not measured.', `<button class="btn" data-action="exportCaps">Export map <i class="ic" data-icon="download" data-size="16" aria-hidden="true"></i></button>`)
    + `<div class="maphead"><div><div style="font-size:11px;color:var(--muted)">${shown.length} of ${all.length} active capabilities · scores from ${esc(S.latest().number)}</div></div><div class="maptools"><div class="toggle" role="group" aria-label="Group by"><button class="${st.map.mode === 'family' ? 'active' : ''}" aria-pressed="${st.map.mode === 'family'}" data-mode="family">Product families</button><button class="${st.map.mode === 'band' ? 'active' : ''}" aria-pressed="${st.map.mode === 'band'}" data-mode="band">Usage band</button></div><span class="input-icon"><i class="ic" data-icon="search" data-size="16" aria-hidden="true"></i><input class="mapsearch" id="mapSearch" value="${esc(st.map.q)}" placeholder="Search capabilities…" aria-label="Search capabilities"></span><button class="btn" data-action="resetMap">Reset</button></div></div>`
    + legend + `<div class="maplayout"><div class="elementgrid" style="--cols:${cols.length}">${groups}</div>${renderDetail()}</div>`;
}

/* =====================================================================
   CAPABILITY LIBRARY — one record per page
   ===================================================================== */
const LIB_VIEWS = [['active', 'All active capabilities'], ['all', 'All capabilities, including inactive'], ['low', 'Low usage (score below threshold)'], ['idle', 'Idle licences (below utilization threshold)'], ['not_measured', 'Not measured'], ['licensed_not_installed', 'Licensed, not installed'], ['needs_mapping', 'Needs mapping (current capabilities)'], ['not_found', 'Not found in the last run']];
function libList() { const l = st.lib; return S.capabilities({ q: l.q, view: l.view, family: l.family }); }
function fieldErr(errs, k) { return errs[k] ? `<span class="fielderr" id="err-${k}">${esc(errs[k])}</span>` : ''; }
function inField(label, name, value, errs, opts = {}) {
  const dis = opts.disabled ? 'disabled' : '', err = errs && errs[name];
  const ctrl = opts.select ? `<select name="${name}" id="f-${name}" ${dis} ${err ? `aria-invalid="true" aria-describedby="err-${name}"` : ''}>${opts.select.map(([v, t]) => `<option value="${esc(v)}" ${String(v) === String(value == null ? '' : value) ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>`
    : opts.area ? `<textarea name="${name}" id="f-${name}" rows="${opts.rows || 3}" ${dis} ${err ? `aria-invalid="true" aria-describedby="err-${name}"` : ''} placeholder="${esc(opts.ph || '')}">${esc(value == null ? '' : value)}</textarea>`
      : `<input name="${name}" id="f-${name}" type="${opts.type || 'text'}" value="${esc(value == null ? '' : value)}" ${dis} ${opts.inputmode ? `inputmode="${opts.inputmode}"` : ''} ${opts.step ? `step="${opts.step}"` : ''} placeholder="${esc(opts.ph || '')}" ${err ? `aria-invalid="true" aria-describedby="err-${name}"` : ''}>`;
  return `<label class="field ${opts.wide ? 'wide' : ''}">${esc(label)}${ctrl}${opts.help ? `<small class="fieldhelp">${esc(opts.help)}</small>` : ''}${fieldErr(errs || {}, name)}</label>`;
}
function capabilityLibrary() {
  const l = st.lib, list = libList(), total = list.length; l.page = Math.max(0, Math.min(l.page, Math.max(0, total - 1)));
  const c0 = list[l.page], c = c0 && S.capability(c0.id), admin = S.can('capability.edit'), nm = S.capabilities({ view: 'needs_mapping' }).length;
  const actions = `<button class="btn" data-action="exportCaps">Export catalogue <i class="ic" data-icon="download" data-size="16" aria-hidden="true"></i></button>${isAdmin() ? `<button class="btn primary" data-action="needsMapping">Needs mapping (${nm})</button>` : ''}`;
  let rec = `<div class="record-card empty-state"><b>No capabilities match these filters.</b><p class="record-desc">Clear the filters or try another search.</p><button class="btn" data-action="clearLibrary">Clear filters</button></div>`;
  if (c) {
    const b = bandOf(c), opps = c.opportunities.filter(o => S.isActive(o.state));
    const fam = [['', '— Needs mapping —']].concat(DATA.families.map(f => [f.value, f.label]));
    rec = `<div class="record-card"><div class="record-top"><div style="display:flex;gap:13px;align-items:flex-start"><div class="record-symbol">${esc(sym(c.name))}</div><div><div class="eyebrow">${esc(famLabel(c.family).toUpperCase())} / CAPABILITY RECORD</div><div class="record-title">${esc(c.name)}</div><div class="record-desc">${esc(c.number)} · ${esc(c.sourceLabel)} · scope ${esc(c.scope || '—')}${c.linkedName ? ' · linked to ' + esc(c.linkedName) : ''}</div></div></div><span class="pill ${b === 'low' ? 'warn' : b === 'notinst' ? 'bad' : b === 'nm' ? 'warn' : 'blue'}">${esc(BAND[b].label)}</span></div>
 ${c.stale ? `<div class="opportunity" style="margin-top:14px"><i class="ic" data-icon="triangle-alert" data-size="14" aria-hidden="true"></i> ${esc(c.staleNote)}. The score may be out of date.</div>` : ''}${c.not_found ? `<div class="opportunity" style="margin-top:14px"><i class="ic" data-icon="triangle-alert" data-size="14" aria-hidden="true"></i> Not found in the last discovery. It is kept for history and excluded from scoring.</div>` : ''}
 <div class="detail-grid" style="margin-top:18px"><section class="panel"><div class="panelhead"><div><h3>Score</h3><div class="paneldesc">Actual ÷ target × 100, capped at 100</div></div></div><div class="bigscore">${F.score(c.score)}<span>${c.score == null ? (b === 'notinst' ? '' : ' not measured') : ' / 100'}</span></div><div class="progressline"><i style="width:${c.score || 0}%;background:${BAND_SOLID[b]}"></i></div><p class="record-desc">${esc(bandText(c))}. ${c.measured ? 'Actual ' + F.num(c.actual) + ' against a target of ' + F.num(c.target) + ' in the last ' + c.days_back + ' days.' : ''}</p><div class="sparkline-row"><span>Last 8 runs</span>${trendBars(c.trend)}</div></section>
 <section class="panel"><div class="panelhead"><div><h3>Licence &amp; discovery</h3><div class="paneldesc">Discovery fields are read-only; administrators manage mappings below.</div></div><span class="pill">Read-only</span></div><div class="detailfacts"><span>Source</span><b>${esc(c.sourceLabel)}</b><span>Licensed</span><b>${c.licensed ? 'Yes' : 'No'}</b><span>Installed</span><b>${c.installed ? 'Yes' : 'No'}</b><span>Linked app</span><b>${esc(c.linkedName || '—')}</b><span>Licences</span><b>${c.entitled ? c.allocated + ' allocated of ' + c.entitled : '—'}</b><span>Utilization</span><b>${F.pct(c.utilization)}${c.utilization != null && c.utilization < S.prop('utilization_threshold') ? ' · below ' + S.prop('utilization_threshold') + '%' : ''}</b><span>Last discovered</span><b>${esc(F.dateTime(c.last_discovered))}</b></div></section></div>
 <div class="detail-grid" style="margin-top:12px"><section class="panel"><div class="panelhead"><div><h3>Capability settings</h3><div class="paneldesc">${admin ? 'Changes to measurement settings are used from the next assessment run.' : esc(why('capability.edit'))}</div></div>${admin ? '' : '<span class="pill">Read-only</span>'}</div><form id="capForm" data-cap="${c.id}" class="formgrid" novalidate>
 ${inField('Measure table', 'measure_table', c.measure_table, l.errors, { disabled: !admin, ph: 'e.g. incident', help: 'The table PIVOT counts records in to measure usage.' })}${inField('Date field', 'date_field', c.date_field, l.errors, { disabled: !admin, help: 'Date field used to limit records to the lookback window.' })}
 ${inField('Filter (encoded query)', 'measure_filter', c.measure_filter, l.errors, { disabled: !admin, wide: true, help: 'Optional encoded ServiceNow filter used to include only matching records.' })}
 ${inField('Days back', 'days_back', c.days_back, l.errors, { disabled: !admin, type: 'number', help: 'Default is 90 days. Enter only whole days from 1–365, or leave empty to use the PIVOT default.' })}${inField('Target', 'target', c.target, l.errors, { disabled: !admin, type: 'text', inputmode: 'decimal', help: 'Empty = Not measured' })}
 ${inField('Weight (1–5)', 'weight', c.weight, l.errors, { disabled: !admin, type: 'number' })}${inField('Product family', 'family', c.family || '', l.errors, { disabled: !admin, select: fam })}
 ${c.source === 'subscription' ? inField('Linked installed app', 'linked_app', c.linked_app || '', l.errors, { disabled: !admin, select: [['', '— No linked app —']].concat(S.capabilities({ view: 'installed_apps' }).filter(app => app.id !== c.id).map(app => [app.id, app.name + (app.scope ? ' · ' + app.scope : '')])), help: 'Link to the installed Store app or plugin that matches this license.' }) : ''}
 ${admin ? `<div class="formactions wide"><button class="btn primary" type="submit">Save measurement settings</button>${l.note ? `<span class="formnote" role="status">${esc(l.note)}</span>` : ''}</div>` : ''}</form></section>
 <section class="panel"><h3>Evidence &amp; next step</h3><p class="record-desc">Each assessment stores a result per capability. Check the history before acting on one run.</p><div class="subnav"><button data-action="evidence" data-cap="${c.id}">View evidence (${c.results.length} ${PL(c.results.length, 'run', 'runs')})</button><button data-asm="${esc(c.results[0] ? c.results[0].assessment : S.latest().number)}">Open assessment</button></div>
 <h3 style="margin-top:16px">Opportunities (${opps.length} active)</h3>${opps.length ? `<div class="mini-list">${opps.map(o => `<button data-opp="${o.number}"><b>${esc(o.number)} · ${esc(o.typeLabel)}</b><span>${esc(o.phaseLabel)} · priority ${F.pri(o.priority)} · ${esc(o.stateLabel)}</span></button>`).join('')}</div>` : '<p class="record-desc">No active opportunity for this capability.</p>'}
 <h3 style="margin-top:16px">Business outcomes (${c.outcomes.length})</h3>${c.outcomes.length ? `<div class="mini-list">${c.outcomes.map(o => `<button data-out="${o.id}"><b>${esc(o.kpi)}</b><span>${esc(o.statusLabel)} · owner ${esc(o.ownerName)}</span></button>`).join('')}</div>` : '<p class="record-desc">No outcome linked.</p>'}</section></div>
 <div class="pager"><div class="pager-info">Record <b>${l.page + 1}</b> of <b>${total}</b> · one record per page</div><div class="pager-actions"><button class="btn" data-action="firstPage" ${l.page === 0 ? 'disabled' : ''}><i class="ic" data-icon="chevrons-left" data-size="16" aria-hidden="true"></i> First</button><button class="btn" data-action="prevPage" ${l.page === 0 ? 'disabled' : ''}><i class="ic" data-icon="chevron-left" data-size="16" aria-hidden="true"></i> Previous</button><button class="btn primary" data-action="nextPage" ${l.page >= total - 1 ? 'disabled' : ''}>Next <i class="ic" data-icon="chevron-right" data-size="16" aria-hidden="true"></i></button><button class="btn" data-action="lastPage" ${l.page >= total - 1 ? 'disabled' : ''}>Last <i class="ic" data-icon="chevrons-right" data-size="16" aria-hidden="true"></i></button></div></div></div>`;
  }
  const famOpts = DATA.families.map(f => `<option value="${f.value}" ${l.family === f.value ? 'selected' : ''}>${esc(f.label)}</option>`).join('');
  return heading('PIVOT / CAPABILITIES', 'Capability Library', 'Each licensed subscription, store app and plugin PIVOT discovered. Discovery fields are read-only; admins set how usage is measured.', actions)
    + `<div class="kpis kpis-3">${kpi('CAPABILITIES IN VIEW', total, 'Matching current filters', '<i class="ic" data-icon="blocks" data-size="20" aria-hidden="true"></i>')}${kpi('SCORED', list.filter(x => x.score != null).length, 'Have a score in ' + esc(S.latest().number) + `<div class="progressline"><i style="width:${total ? Math.round(list.filter(x => x.score != null).length / total * 100) : 0}%"></i></div>`, '<i class="ic" data-icon="circle-check" data-size="20" aria-hidden="true"></i>', 'green')}${kpi('ACTIVE OPPORTUNITIES', list.reduce((t, x) => t + x.openOpps, 0), 'New, accepted or in progress', '<i class="ic" data-icon="lightbulb" data-size="20" aria-hidden="true"></i>', 'orange')}</div>`
    + `<div class="filterbar"><input id="librarySearchInput" value="${esc(l.q)}" placeholder="Search name, number, scope or table…" aria-label="Search capabilities"><select id="libraryView" aria-label="View">${LIB_VIEWS.filter(v => v[0] !== 'needs_mapping' || isAdmin()).map(([v, t]) => `<option value="${v}" ${l.view === v ? 'selected' : ''}>${t}</option>`).join('')}</select><select id="libraryFamily" aria-label="Product family"><option value="all">All product families</option>${famOpts}</select><button class="btn" data-action="clearLibrary">Clear filters</button><span class="filters-meta">One capability per page</span></div>`
    + rec;
}

/* =====================================================================
   VALUE & OPPORTUNITIES — outcomes and the opportunities that move them
   ===================================================================== */
function voList() {
  const v = st.vo;
  const rows = S.opportunities({ state: v.state, type: v.type, phase: v.phase, family: v.family, assigned: v.assigned === 'all' ? undefined : v.assigned, q: v.q });
  if (!v.bubble) return rows;
  const [ef, vi] = v.bubble.split('|').map(Number);
  return rows.filter(o => o.effort === ef && o.value + (o.business_impact || 0) === vi);
}
function valueOpportunities() {
  const v = st.vo, list = voList(), outs = S.outcomes().filter(o => o.active !== false), ob = { improved: 0, on_target: 0, below_target: 0, not_measured: 0 }; outs.forEach(o => ob[o.status]++);
  const measured = outs.length - ob.not_measured, att = measured ? (ob.improved + ob.on_target) / measured * 100 : null;
  const nmCaps = S.dashboard().notMeasured.capabilities.length, all = S.opportunities();
  const sel = (id, label, cur, opts) => `<label class="field">${label}<select id="${id}">${opts.map(([val, t]) => `<option value="${val}" ${cur === val ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
  const outList = S.outcomes({ status: v.outStatus, mine: S.role() === 'business_owner' && v.outStatus === 'mine' ? true : undefined }).filter(o => o.active !== false && (v.outStatus !== 'mine' || o.owner === S.user().id) && (v.outSource === 'all' || o.value_source === v.outSource)); // S262: inactive outcomes are skipped by every run and left out of the Dashboard, so they are left out here too (STRY0015705 / 5793 / 5797)
  const owners = {}; outs.forEach(o => { owners[o.owner] = owners[o.owner] || { n: 0, below: 0 }; owners[o.owner].n++; if (o.status === 'below_target') owners[o.owner].below++; });
  const filtered = v.family !== 'all' || v.phase !== 'all' || v.state !== 'active' || v.type !== 'all' || v.assigned !== 'all' || v.q || v.bubble;
  const oppPage = pageSlice(list, 'voOpps', 5), outcomePage = pageSlice(outList, 'voOutcomes', 5);
  return heading('PIVOT / VALUE', 'Value &amp; Opportunities', 'Business outcomes and the opportunities PIVOT raised to move them. Every opportunity comes from one of the six gap rules and is ranked by (value + impact) ÷ effort.', `<button class="btn" data-action="exportOpps">Export opportunities <i class="ic" data-icon="download" data-size="16" aria-hidden="true"></i></button>${gated('outcome.create', '<button class="btn primary" data-out="new"><i class="ic" data-icon="plus" data-size="16" aria-hidden="true"></i> New outcome</button>')}`)
    + `<div class="filters">${sel('voFamily', 'Product family', v.family, [['all', 'All product families']].concat(DATA.families.map(f => [f.value, f.label])))}${sel('voPhase', 'Roadmap', v.phase, [['all', 'Now, Next and Later'], ['now', 'Now'], ['next', 'Next'], ['later', 'Later']])}${sel('voState', 'State', v.state, [['active', 'Active (new, accepted, in progress)'], ['open', 'New'], ['accepted', 'Accepted'], ['in_progress', 'In progress'], ['done', 'Done'], ['rejected', 'Rejected'], ['all', 'All states']])}${sel('voType', 'Gap rule', v.type, [['all', 'All rules']].concat(Object.keys(L.type).map(k => [k, L.type[k]])))}${sel('voAssigned', 'Assigned', v.assigned, [['all', 'Anyone'], ['me', 'Assigned to me'], ['unassigned', 'Unassigned']])}<label class="field">Search<input id="voSearch" value="${esc(v.q)}" placeholder="Number, capability, text"></label></div>`
    + `<div class="kpis">${kpi('OUTCOME ATTAINMENT', att == null ? '—' : F.num(att, 1) + '%', (ob.improved + ob.on_target) + ' of ' + measured + ' measured outcomes improved or on target', '<i class="ic" data-icon="flag" data-size="20" aria-hidden="true"></i>', 'green')}${kpi('ACTIVE OPPORTUNITIES', all.length, all.filter(o => o.phase === 'now').length + ' in Now · ' + all.filter(o => !o.assigned_to).length + ' unassigned', '<i class="ic" data-icon="lightbulb" data-size="20" aria-hidden="true"></i>', 'purple')}${kpi('BELOW TARGET', ob.below_target + ' ' + PL(ob.below_target, 'outcome', 'outcomes') + '', 'Owner review needed', '<i class="ic" data-icon="triangle-alert" data-size="20" aria-hidden="true"></i>', 'orange')}${kpi('NOT MEASURED', nmCaps + ob.not_measured, nmCaps + ' ' + PL(nmCaps, 'capability', 'capabilities') + ' · ' + ob.not_measured + ' ' + PL(ob.not_measured, 'outcome', 'outcomes') + '', '<i class="ic" data-icon="circle-dashed" data-size="20" aria-hidden="true"></i>', '')}</div>`
    + `<div class="detail-grid" style="margin:12px 0"><section class="panel"><h3>Outcome review</h3><p class="record-desc">${outs.length} ${PL(outs.length, 'outcome is', 'outcomes are')} in scope. ${ob.improved} improved, ${ob.on_target} reached target, ${ob.below_target} ${PL(ob.below_target, 'is', 'are')} below target and ${ob.not_measured} have no measured value yet. Improvement = (actual − baseline) ÷ (target − baseline). Baselines are locked after the first measurement.</p></section><section class="panel"><h3>Opportunity decision rule</h3><p class="record-desc">Priority = (value + business impact) ÷ effort. Now at ${S.prop('priority_now')} or more, Next from ${S.prop('priority_next')} to below ${S.prop('priority_now')}, Later below ${S.prop('priority_next')}. Rejected and done opportunities are never reopened by later runs; a rejection needs a reason.</p></section></div>`
    + sectionHead('Prioritized improvement work', list.length + ' ' + PL(list.length, 'opportunity', 'opportunities') + ' · highest priority first. Select a row to accept, reject, assign or change scores.', `<button class="btn" data-action="scrollOutcomes">Outcome register</button>${filtered ? '<button class="btn" data-action="clearVo">Clear filters</button>' : ''}`)
    + `<div class="panel"><div class="table-wrap"><table class="table"><thead><tr><th scope="col">Opportunity</th><th scope="col">Linked outcome</th><th scope="col">Capability</th><th scope="col">Value · Impact · Effort</th><th scope="col">Priority</th><th scope="col">Roadmap</th><th scope="col">State</th></tr></thead><tbody>
 ${oppPage.items.map(o => { const oc = o.outcome ? S.outcome(o.outcome) : null; return `<tr class="rowlink" data-opp="${o.number}" tabindex="0"><td><b>${esc(o.typeLabel)}: ${esc(o.description)}</b><div class="cellsub">${esc(o.number)} · ${esc(o.assignedName || 'Unassigned')}${o.stale ? ' · ! stale data' : ''}</div></td><td>${oc ? esc(oc.kpi) : '<span class="muted">—</span>'}</td><td>${esc(o.capabilityName)}<div class="cellsub">${esc(famLabel(o.family))}</div></td><td>${o.value} · ${o.business_impact == null ? '—' : o.business_impact} · ${o.effort}</td><td><b>${F.pri(o.priority)}</b></td><td>${S.isActive(o.state) ? phasePill(o.phase) : '<span class="muted">—</span>'}</td><td>${statePill(o.state)}</td></tr>`; }).join('') || `<tr><td colspan="7"><div class="empty-state"><b>No opportunities match these filters.</b> <button class="btn" data-action="clearVo">Clear filters</button></div></td></tr>`}
 </tbody></table></div>${pagerMarkup('voOpps', oppPage, 'opportunities')}</div>`
    + `<div id="outcomeRegister">${sectionHead('Business outcomes', 'Objectives, KPIs and targets owned by the business. Status is calculated by each assessment run.', `<label class="field inline">Status<select id="voOutStatus">${[['all', 'All statuses'], ['improved', 'Improved'], ['on_target', 'On target'], ['below_target', 'Below target'], ['not_measured', 'Not measured']].concat(S.role() === 'business_owner' ? [['mine', 'My outcomes']] : []).map(([val, t]) => `<option value="${val}" ${v.outStatus === val ? 'selected' : ''}>${t}</option>`).join('')}</select></label><label class="field inline">Value source<select id="voOutSource">${[['all', 'All sources'], ['calculated', 'Calculated'], ['manual', 'Entered manually']].map(([val, t]) => `<option value="${val}" ${v.outSource === val ? 'selected' : ''}>${t}</option>`).join('')}</select></label><button class="btn" data-action="exportOutcomes">Export <i class="ic" data-icon="download" data-size="16" aria-hidden="true"></i></button>`)}</div>`
    + `<div class="panel"><div class="table-wrap"><table class="table"><thead><tr><th scope="col">Objective · KPI</th><th scope="col">Capability</th><th scope="col">Value source</th><th scope="col">Owner</th><th scope="col">Baseline</th><th scope="col">Current</th><th scope="col">Target</th><th scope="col">Improvement</th><th scope="col">Status</th><th scope="col">Important objective</th></tr></thead><tbody>${outcomePage.items.map(o => `<tr class="rowlink" data-out="${o.id}" tabindex="0"><td><b>${esc(o.objective)}</b><div class="cellsub">${esc(o.kpi)} · ${esc(L.direction[o.direction])}</div></td><td>${esc(o.capabilityName)}</td><td>${esc(L.measurement[o.value_source] || 'Calculated')}</td><td>${esc(o.ownerName)}</td><td>${F.num(o.baseline, 1)}</td><td>${F.num(o.current_value, 1)}</td><td>${F.num(o.target, 1)}</td><td>${impText(o)}</td><td>${outPill(o.status)}</td><td>${o.important_objective ? '<span class="pill blue">Yes</span>' : '—'}</td></tr>`).join('') || '<tr><td colspan="10"><div class="empty-state"><b>No outcomes match these filters.</b></div></td></tr>'}</tbody></table></div>${pagerMarkup('voOutcomes', outcomePage, 'outcomes')}</div>`
    + `<div class="detail-grid" style="margin-top:12px"><section class="panel"><h3>Outcome owners</h3><div class="detailfacts" style="margin-top:12px">${Object.keys(owners).map(u => `<span>${esc(F.user(u))}</span><b>${owners[u].n} outcome${owners[u].n > 1 ? 's' : ''}${' · ' + owners[u].below + ' below target'}</b>`).join('')}</div></section><section class="panel"><h3>The six gap rules</h3>${[['Shelfware', 'Licensed but not installed.'], ['Idle licences', 'Utilization below ' + S.prop('utilization_threshold') + '%.'], ['Low adoption', 'Score below ' + lo() + ', unless low volume is expected.'], ['Not measured', 'No measure or no target.'], ['Weak outcome', 'Score ' + hi() + ' or more but the outcome is below target.'], ['Adoption potential', 'Score below ' + lo() + ' on an important objective.']].map(r => `<div class="rule-row"><b>${r[0]}</b><span>${esc(r[1])}</span></div>`).join('')}</section></div>`;
}

/* =====================================================================
   MODALS
   ===================================================================== */
let modal = null; // { el, render, wire, live, opener }
const ai = {}; // AI answers per opportunity number, kept while the page is open
function openModal(o) {
  closeModal(true);
  // Anchored dialogs (Ask PIVOT) open as a header panel under their top-bar icon, like notifications.
  const anchor = o.anchor && o.anchor.offsetParent && $('panelTray') ? o.anchor : null;
  if (anchor) {
    closeDrawer(); toggleProfile(false);
    const el = document.createElement('section'); el.id = 'askPanel'; el.className = 'modal-pop'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'false'); el.setAttribute('aria-labelledby', 'modalTitle');
    el.innerHTML = '<div class="modal-body"></div>';
    modal = Object.assign({ el, opener: anchor, anchored: true }, o);
    openPanel(el, anchor); anchor.setAttribute('aria-expanded', 'true'); anchor.classList.add('is-open');
    drawModal(true); placePanels();
    return;
  }
  const wrap = document.createElement('div'); wrap.className = 'modal-backdrop'; wrap.innerHTML = `<div class="modal ${o.wide ? 'wide' : ''}" role="dialog" aria-modal="true" aria-labelledby="modalTitle"><div class="modal-body"></div></div>`;
  document.body.appendChild(wrap);
  // Dialogs open below the top bar, never over it.
  const tb = document.querySelector('.topbar'), tbr = tb && tb.getBoundingClientRect();
  if (tbr && tbr.bottom > 0) wrap.style.paddingTop = Math.round(Math.min(Math.max(tbr.bottom + 12, window.innerHeight * 0.05), window.innerHeight * 0.4)) + 'px';
  modal = Object.assign({ el: wrap, opener: document.activeElement }, o);
  wrap.addEventListener('mousedown', e => { if (e.target === wrap) closeModal(); });
  drawModal(true);
}
function drawModal(first) {
  if (!modal) return; const body = modal.el.querySelector('.modal-body'), scroll = body.scrollTop;
  const active = document.activeElement && document.activeElement.id;
  body.innerHTML = `<div class="modal-head"><div><div class="eyebrow">${modal.eyebrow ? modal.eyebrow() : ''}</div><h2 id="modalTitle">${modal.title()}</h2></div><button class="drawer-close" data-action="closeModal" aria-label="Close dialog"><i class="ic" data-icon="x" data-size="18" aria-hidden="true"></i></button></div>` + modal.render();
  if (modal.wire) modal.wire(body);
  body.scrollTop = scroll;
  if (first) { const f = body.querySelector('[autofocus]') || body.querySelector('.modal-head + * button, .modal-head + * input, .modal-head + * select, textarea, input, select, button:not([data-action="closeModal"])') || body.querySelector('button'); if (f) f.focus(); }
  else if (active && $(active)) $(active).focus();
}
function closeModal(silent) { if (!modal) return; const op = modal.opener, anchored = modal.anchored; modal.el.remove(); modal = null; if (anchored) { if (op) { op.setAttribute('aria-expanded', 'false'); op.classList.remove('is-open'); } placePanels(); } if (!silent && op && document.body.contains(op)) op.focus(); }
// An anchored panel closes on a press outside it, like the other header panels.
document.addEventListener('mousedown', e => { if (modal && modal.anchored && !modal.el.contains(e.target) && !(modal.opener && modal.opener.contains(e.target))) closeModal(true); });
document.addEventListener('keydown', e => {
  if (!modal) return;
  if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
  if (e.key === 'Tab' && !modal.anchored) {
    const f = [...modal.el.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex="0"]')].filter(x => x.offsetParent !== null);
    if (!f.length) return; const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});
function aiBlock(inner, label) { return `<div class="ai-block"><div class="ai-label">${esc(label || (AI.label + ' · ' + AI.stamp()))}</div>${inner}<div class="ai-foot">Review before use. AI never changes PIVOT numbers itself.</div></div>`; }
function aiWait(text) { return `<div class="ai-block" role="status" aria-live="polite"><div class="ai-label">Now Assist</div><p>${esc(text || 'Asking Now Assist…')}</p></div>`; }
function aiNote(label, body, suffix) { return '[' + label + ']' + (suffix ? ' ' + suffix : '') + '\n' + body + '\nReview before use. AI never changes PIVOT numbers itself.'; }
const AI_WAIT_MS = 15000; // 055.03 AC 1 – an answer within 15 seconds, otherwise "not available right now"
function aiRun(num, key, fn) {
  const A = ai[num] = ai[num] || {}; A.busy = key; A.err = ''; A[key] = null; drawModal(); // a new request replaces the old answer, so an old suggestion cannot be used while waiting
  const late = new Promise(res => setTimeout(() => res({ ok: false, error: key === 'explain' ? 'Explanation not available right now' : 'Not available right now. Try again in a moment.' }), AI_WAIT_MS));
  Promise.race([fn(num), late]).then(r => {
    if (A.busy !== key) return; A.busy = '';
    if (r && r.ok) A[key] = r; else { A[key] = null; A.err = String((r && r.error) || 'Not available right now').replace(/\.?$/, '.'); }
    if (modal && modal.num === num) drawModal();
  });
}

/* ----- opportunity ----- */
function openOpp(num) {
  const m = { reject: false, errors: {}, scores: null };
  openModal({
    wide: true, live: 'opportunity', num,
    eyebrow: () => { const x = S.opportunity(num); return esc(famLabel(x.family).toUpperCase()) + ' / OPPORTUNITY ' + esc(num); },
    title: () => { const x = S.opportunity(num); return esc(x.typeLabel) + ' · ' + esc(x.capabilityName); },
    render: () => {
      const x = S.opportunity(num), c = x.capabilityRecord, work = S.can('opportunity.work'), A = ai[num] || {};
      const sc = m.scores || { value: x.value, business_impact: x.business_impact, effort: x.effort }, pv = S.preview(sc);
      const active = S.isActive(x.state);
      const analysts = S.users().filter(u => u.role === 'analyst' || u.role === 'admin');
      return `<p class="record-desc" style="font-size:12px">${esc(x.description)}</p><div class="pillrow">${statePill(x.state)}${active ? phasePill(x.phase) : ''}<span class="pill">${esc(x.typeLabel)}</span></div>
 ${x.stale ? `<div class="opportunity"><i class="ic" data-icon="triangle-alert" data-size="14" aria-hidden="true"></i> ${esc(x.staleNote)}. Check the source data before acting on this finding.</div>` : ''}${x.state === 'rejected' ? `<div class="opportunity">Rejected: ${esc(x.rejection_reason)}</div>` : ''}
 <div class="detail-grid" style="margin-top:12px"><section class="panel"><h3>Priority</h3><div class="bigscore">${F.pri(x.priority)}<span> ${active ? '<i class="ic" data-icon="arrow-right" data-size="14" aria-hidden="true"></i> ' + esc(x.phaseLabel) : ''}</span></div><p class="record-desc">${esc(x.priority_reason)}</p>
 ${work && active ? `<form id="scoreForm" class="formgrid three" novalidate>${inField('Value (1–5)', 'value', sc.value, m.errors, { type: 'number' })}${inField('Business impact (0–5)', 'business_impact', sc.business_impact, m.errors, { type: 'number' })}${inField('Effort (1–5)', 'effort', sc.effort, m.errors, { type: 'number' })}<div class="wide preview-line" role="status" aria-live="polite">${pv ? 'Preview: ' + esc(pv.reason) + ' <i class="ic" data-icon="arrow-right" data-size="14" aria-hidden="true"></i> ' + esc(L.phase[pv.phase]) : 'Enter whole numbers to preview the priority.'}</div><div class="formactions wide"><button class="btn primary" type="submit">Save scores</button>${m.scores ? '<button class="btn" type="button" data-action="resetScores">Undo changes</button>' : ''}</div></form>` : `<div class="detailfacts"><span>Value</span><b>${x.value}</b><span>Business impact</span><b>${x.business_impact == null ? '— (no outcome data, not counted)' : x.business_impact}</b><span>Effort</span><b>${x.effort}</b></div>${!work ? `<p class="record-desc">${esc(why('opportunity.work'))}</p>` : ''}`}</section>
 <section class="panel"><h3>Record</h3><div class="detailfacts"><span>Capability</span><b><button class="linkbtn" data-cap-open="${c.id}">${esc(c.name)}</button></b><span>Score</span><b>${F.score(c.score)} (${esc(BAND[bandOf(c)].label)})</b><span>Utilization</span><b>${F.pct(c.utilization)}</b><span>Linked outcome</span><b>${x.outcomeRecord ? `<button class="linkbtn" data-out="${x.outcomeRecord.id}">${esc(x.outcomeRecord.kpi)}</button>` : '—'}</b>${x.groupName ? `<span>Assignment group</span><b>${esc(x.groupName)}</b>` : ''}<span>Assigned to</span><b>${esc(x.assignedName || 'Unassigned')}</b><span>Raised by</span><b><button class="linkbtn" data-asm="${esc(x.assessment)}">${esc(x.assessment)}</button></b><span>Updated</span><b>${esc(F.dateTime(x.updated))}</b></div>
 ${work && active ? `<div class="assign-row"><label class="field">Assign to<select id="assignSel"><option value="">Unassigned</option>${analysts.map(u => `<option value="${u.id}" ${x.assigned_to === u.id ? 'selected' : ''}>${esc(u.name)} · ${esc(u.title)}</option>`).join('')}</select></label><button class="btn" data-action="assign">Assign</button></div>` : ''}</section></div>
 ${work && active ? `<div class="actionbar">${x.state === 'open' ? '<button class="btn primary" data-action="accept">Accept</button>' : ''}${x.state === 'accepted' ? '<button class="btn primary" data-action="start">Start work</button><button class="btn" data-action="done">Close as done</button>' : ''}${x.state === 'in_progress' ? '<button class="btn primary" data-action="done">Close as done</button>' : ''}<button class="btn" data-action="toggleReject" aria-expanded="${m.reject}">Reject…</button></div>
 ${m.reject ? `<form id="rejectForm" class="reject-form" novalidate>${inField('Reason for rejecting (required, at least 10 characters)', 'rejection_reason', m.reason || '', m.errors, { area: true, wide: true, ph: 'e.g. Licences are reserved for the Q1 onboarding wave.' })}<div class="formactions"><button class="btn primary" type="submit">Reject opportunity</button><button class="btn" type="button" data-action="toggleReject">Cancel</button></div></form>` : ''}` : ''}${work && (x.state === 'done' || x.state === 'rejected') ? '<div class="actionbar"><button class="btn" data-action="reopen">Reopen</button><span class="muted">Done and rejected opportunities can only be reopened. Later runs never reopen them.</span></div>' : ''}
 ${AI.enabled() ? `<section class="panel" style="margin-top:12px"><div class="panelhead"><div><h3>AI assistance</h3><div class="paneldesc">Now Assist · suggestions only</div></div></div><div class="subnav"><button data-action="aiExplain" ${A.busy ? 'disabled' : ''}>Explain this finding</button>${gated('ai.suggest', `<button data-action="aiScores" ${A.busy ? 'disabled' : ''}>Suggest scores</button>`)}${gated('ai.suggest', `<button data-action="aiOwners" ${A.busy ? 'disabled' : ''}>Suggest owner</button>`)}${gated('ai.suggest', `<button data-action="aiPlan" ${A.busy ? 'disabled' : ''}>Draft action plan</button>`)}</div>${S.can('ai.suggest') ? '' : `<p class="record-desc">${esc(why('ai.suggest'))}</p>`}${A.busy ? aiWait() : ''}${A.err ? `<p class="record-desc" role="status">${esc(A.err)}</p>` : ''}
 ${A.explain ? aiBlock(`<p><b>What:</b> ${esc(A.explain.what)}</p><p><b>Why it matters:</b> ${esc(A.explain.why)}</p><p><b>Suggested next step:</b> ${esc(A.explain.next)}</p>${work ? '<button class="btn" data-action="explainNote">Add as a note</button>' : ''}`, A.explain.label) : ''}
 ${A.scores ? aiBlock(`<div class="detailfacts"><span>Value ${A.scores.value}</span><b>${esc(A.scores.reasons.value)}</b><span>Impact ${A.scores.business_impact}</span><b>${esc(A.scores.reasons.business_impact)}</b><span>Effort ${A.scores.effort}</span><b>${esc(A.scores.reasons.effort)}</b></div>${work && active ? '<button class="btn" data-action="useScores">Put these in the form</button>' : ''}`, A.scores.label) : ''}
 ${A.owners ? aiBlock(A.owners.owners.length ? `<div class="mini-list">${A.owners.owners.map(u => `<div class="owner-row"><span><b>${esc(u.name)}</b><span>${esc(u.reason)}</span></span>${work && active ? `<button class="btn" data-assign-to="${u.user}">Assign</button>` : ''}</div>`).join('')}</div>` : '<p>No other suitable owner found.</p>', A.owners.label) : ''}
 ${A.plan ? aiBlock(`<ol class="plan">${A.plan.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>${work ? '<button class="btn" data-action="planNote">Add plan as a note</button>' : ''}`, A.plan.label) : ''}</section>` : ''}
 <section class="panel" style="margin-top:12px"><h3>Activity</h3><div class="activity">${x.activity.slice().reverse().map(a => `<div class="activity-row ${a.note ? 'note' : ''}"><b>${esc(F.user(a.user))}</b><span>${esc(a.text)}</span><time>${esc(F.dateTime(a.ts))}</time></div>`).join('')}</div>
 ${work ? `<form id="noteForm" class="note-form"><label class="field wide">Add a note<textarea id="noteText" rows="2" placeholder="Visible to everyone who can read this opportunity"></textarea></label><button class="btn" type="submit">Add note</button></form>` : ''}</section>`;
    },
    wire: body => {
      const f = body.querySelector('#scoreForm');
      if (f) {
        f.addEventListener('input', () => { m.scores = { value: f.value.value, business_impact: f.business_impact.value, effort: f.effort.value }; const pv = S.preview(m.scores); f.querySelector('.preview-line').innerHTML = pv && +m.scores.effort <= 5 ? 'Preview: ' + esc(pv.reason) + ' <i class="ic" data-icon="arrow-right" data-size="14" aria-hidden="true"></i> ' + esc(L.phase[pv.phase]) : 'Enter whole numbers to preview the priority.'; });
        f.addEventListener('submit', e => { e.preventDefault(); const se = scoreErrors(f); if (Object.keys(se).length) { m.scores = { value: f.value.value, business_impact: f.business_impact.value, effort: f.effort.value }; m.errors = se; drawModal(); return; } S.editScores(num, { value: f.value.value, business_impact: f.business_impact.value, effort: f.effort.value }).then(r => { if (r.ok) { if (m.aiScores) { const s = m.aiScores, same = +f.value.value === s.value && String(f.business_impact.value) === String(s.business_impact == null ? '' : s.business_impact) && +f.effort.value === s.effort; AI.decide(s.logId, same ? 'accepted' : 'edited', 'Saved ' + f.value.value + ' / ' + (f.business_impact.value || 'empty') + ' / ' + f.effort.value); m.aiScores = null; } m.scores = null; m.errors = {}; notify('Scores saved. ' + S.opportunity(num).priority_reason); drawModal(); } else { m.errors = r.errors || {}; if (r.error) notify(r.error, 'error'); drawModal(); } }); });
      }
      const rf = body.querySelector('#rejectForm');
      if (rf) {
        rf.rejection_reason.addEventListener('input', e => { m.reason = e.target.value; });
        rf.addEventListener('submit', e => {
          e.preventDefault();
          const val = String(rf.rejection_reason.value || '').trim();
          if (val.length < 10) {
            m.reason = rf.rejection_reason.value;
            m.errors = { rejection_reason: 'Enter a reason of at least 10 characters. It is required to reject (UI policy).' };
            drawModal();
            const t = $('f-rejection_reason');
            if (t) t.focus();
            return;
          }
          S.reject(num, rf.rejection_reason.value).then(r => { if (r.ok) { m.reject = false; m.errors = {}; notify(r.note); drawModal(); } else { m.errors = r.errors || {}; if (r.error) notify(r.error, 'error'); drawModal(); const t = $('f-rejection_reason'); if (t) t.focus(); } });
        });
      }
      const nf = body.querySelector('#noteForm'); if (nf) nf.addEventListener('submit', e => { e.preventDefault(); result(S.addNote(num, $('noteText').value), 'Note added.'); });
      body.onclick = e => {
        const b = e.target.closest('button'); if (!b || b.disabled) return; const a = b.dataset.action;
        if (a === 'accept') result(S.accept(num), 'Accepted. It stays on the roadmap until it is closed as done.');
        else if (a === 'done') result(S.markDone(num), 'Closed as done.');
        else if (a === 'start') result(S.startWork(num), 'Work started. The opportunity is now In progress.');
        else if (a === 'reopen') result(S.reopen(num), 'Reopened. The opportunity is New again.');
        else if (a === 'toggleReject') { m.reject = !m.reject; m.errors = {}; drawModal(); if (m.reject && $('f-rejection_reason')) $('f-rejection_reason').focus(); }
        else if (a === 'assign') result(S.assign(num, $('assignSel').value), 'Assignment saved.');
        else if (b.dataset.assignTo) { const sug = (ai[num] && ai[num].owners) || {}, to = b.dataset.assignTo; S.assign(num, to).then(r => { if (r.ok) { notify('Assigned to ' + F.user(to) + '.'); AI.decide(sug.logId, 'accepted', 'Assigned to ' + F.user(to)); } else notify(r.error || 'The change was not saved.', 'error'); }); }
        else if (a === 'resetScores') { if (m.aiScores) AI.decide(m.aiScores.logId, 'rejected'); m.scores = null; m.aiScores = null; m.errors = {}; drawModal(); }
        else if (a === 'aiExplain') aiRun(num, 'explain', AI.explain);
        else if (a === 'aiScores') aiRun(num, 'scores', AI.suggestScores);
        else if (a === 'aiOwners') aiRun(num, 'owners', AI.suggestOwners);
        else if (a === 'aiPlan') aiRun(num, 'plan', AI.draftPlan);
        else if (a === 'useScores') { const s = ai[num].scores; m.scores = { value: s.value, business_impact: s.business_impact == null ? '' : s.business_impact, effort: s.effort }; m.aiScores = s; drawModal(); notify('Suggested scores are in the form. Save to apply them, or Undo changes.'); }
        else if (a === 'explainNote') { const x = ai[num].explain; S.addNote(num, aiNote(x.label, x.text)).then(r => { if (r.ok) { notify('Explanation added as a note.'); AI.decide(x.logId, 'accepted', 'Added as a note'); } else notify(r.error || 'The note was not saved.', 'error'); }); }
        else if (a === 'planNote') { const p = ai[num].plan; S.addNote(num, aiNote(p.label, p.steps.map((s, i) => (i + 1) + '. ' + s).join('\n'), '(AI draft, reviewed)')).then(r => { if (r.ok) { notify('Plan added as a note.'); AI.decide(p.logId, 'accepted', 'Added as a note'); } else notify(r.error || 'The note was not saved.', 'error'); }); }
      };
    }
  });
}

/* ----- business outcome (view, edit, create) ----- */
function openOutcome(id) {
  const isNew = id === 'new'; let draft = null, errors = {}, savedId = isNew ? null : id;
  openModal({
    wide: true, live: 'outcome',
    eyebrow: () => savedId ? 'BUSINESS OUTCOME' : 'NEW BUSINESS OUTCOME',
    title: () => savedId ? esc(S.outcome(savedId).objective) : 'Create a business outcome',
    render: () => {
      const o = savedId ? S.outcome(savedId) : null;
      const canEdit = o ? S.can('outcome.edit', o) : S.can('outcome.create'), admin = S.can('outcome.baseline');
      const d = draft || (o ? Object.assign({}, o) : { capability: '', objective: '', kpi: '', direction: 'higher_better', measurement_type: 'calculated', kpi_table: '', kpi_filter: '', kpi_aggregate: 'count', target: '', period: 'monthly', expected_benefit: '', important_objective: false, low_volume_expected: false, owner: S.user().id || '' });
      const capOpts = [['', 'Choose a capability…']].concat(S.capabilities({ view: 'active' }).map(c => [c.id, c.name]));
      const lockedBaseline = o && o.baselineLocked;
      // PIV-023.04 – owner: PIVOT users plus the current owner; inactive owners are flagged
      const ownerUsers = S.users().filter(u => u.role && u.active !== false).sort((a, b) => String(a.name).localeCompare(String(b.name)));
      const ownerOpts = ownerUsers.map(u => [u.id, u.name]);
      const ownerInactive = !!(o && o.owner && d.owner === o.owner && o.ownerActive === false);
      if (d.owner && !ownerOpts.some(x => x[0] === d.owner)) ownerOpts.unshift([d.owner, (o && d.owner === o.owner ? o.ownerName : F.user(d.owner)) + (ownerInactive ? ' (inactive)' : '')]);
      return `${o ? `<div class="pillrow">${outPill(o.status)}<span class="pill">${esc(L.direction[o.direction])}</span><span class="pill">Owner · ${esc(o.ownerName)}</span><span class="pill">Value source · ${esc(L.measurement[o.value_source] || 'Calculated')}</span></div>` : ''}
 ${o ? `<section class="panel" style="margin-top:12px"><h3>Value source</h3><div class="detailfacts"><span>Source</span><b>${esc(L.measurement[o.value_source] || 'Calculated')}</b>${o.value_source === 'manual' ? `<span>Value entered by</span><b>${esc(o.manual_value_by ? F.user(o.manual_value_by) : '—')}</b><span>Value date</span><b>${esc(o.manual_value_date ? F.date(o.manual_value_date) : '—')}</b>` : ''}</div></section>` : ''}
 ${o ? `<div class="metricstrip" style="margin:12px 0">${miniMetric('BASELINE', F.num(o.baseline, 1), o.baseline_date ? 'Locked since ' + esc(F.date(o.baseline_date)) : 'Set by the first measurement')}${miniMetric('CURRENT', F.num(o.current_value, 1), 'From ' + esc(S.latest().number))}${miniMetric('IMPROVEMENT', o.improvement == null ? '—' : F.num(o.improvement, 1) + '%', o.beaten ? 'Target beaten · ' + F.num(o.beaten, 0) + '% of the planned improvement' : 'Target ' + F.num(o.target, 1), o.improvement == null ? 0 : o.improvement)}</div>` : '<p class="record-desc">New outcomes show Not measured until the next assessment run reads the KPI. The first measured value becomes the baseline and is then locked.</p>'}
 ${!canEdit ? `<p class="record-desc"><b>Read-only.</b> ${o ? (S.role() === 'business_owner' ? 'You can only edit outcomes you own.' : 'Business owners edit their own outcomes; admins can edit all.') : esc(why('outcome.create'))}</p>` : ''}
 <form id="outForm" class="formgrid" novalidate>
 ${inField('Capability', 'capability', d.capability, errors, { disabled: !canEdit, select: capOpts })}${inField('Period', 'period', d.period, errors, { disabled: !canEdit, select: Object.keys(L.period).map(k => [k, L.period[k]]) })}
 ${inField('Objective — what the business wants', 'objective', d.objective, errors, { disabled: !canEdit, wide: true })}
 ${inField('Owner', 'owner', d.owner, errors, { disabled: !canEdit, select: ownerOpts, help: ownerInactive ? 'Owner is inactive – choose an active owner.' : 'Defaults to you. Pick a colleague to hand the outcome over.' })}${inField('KPI', 'kpi', d.kpi, errors, { disabled: !canEdit })}${inField('Direction', 'direction', d.direction, errors, { disabled: !canEdit, select: Object.keys(L.direction).map(k => [k, L.direction[k]]) })}
 ${inField('Measurement type', 'measurement_type', d.measurement_type, errors, { disabled: !canEdit, select: Object.keys(L.measurement).map(k => [k, L.measurement[k]]) })}${inField('Aggregate', 'kpi_aggregate', d.kpi_aggregate, errors, { disabled: !canEdit || d.measurement_type !== 'calculated', select: [['count', 'Count'], ['sum', 'Sum'], ['avg', 'Average']] })}
 ${inField('KPI table', 'kpi_table', d.kpi_table, errors, { disabled: !canEdit || d.measurement_type !== 'calculated', ph: 'e.g. incident' })}${inField('KPI filter (encoded query)', 'kpi_filter', d.kpi_filter, errors, { disabled: !canEdit || d.measurement_type !== 'calculated' })}
 ${d.measurement_type === 'calculated' && d.kpi_aggregate !== 'count' ? inField('Field to ' + (d.kpi_aggregate === 'sum' ? 'sum' : 'average'), 'kpi_field', d.kpi_field, errors, { disabled: !canEdit, ph: 'e.g. business_duration', wide: true }) : ''}
 ${d.measurement_type === 'manual' ? inField('Manual value', 'manual_value', d.manual_value, errors, { type: 'number', step: 'any', disabled: !canEdit, help: o && o.manual_value_by ? 'Entered by ' + F.user(o.manual_value_by) : 'Used by the next assessment run.' }) + inField('Value date', 'manual_value_date', d.manual_value_date, errors, { type: 'date', disabled: !canEdit, help: 'The date the value applies to. Not in the future.' }) : ''}
 ${inField('Baseline', 'baseline', d.baseline, errors, { type: 'number', step: 'any', disabled: !canEdit || (lockedBaseline && !admin), help: !o || !lockedBaseline ? 'Optional starting value. Leave empty and the first measurement sets it. Locked once set.' : admin ? 'Locked. As admin you can change it; the change is audited.' : 'Locked after the first measurement. Only admins can change it.' })}${inField('Target', 'target', d.target, errors, { type: 'number', step: 'any', disabled: !canEdit })}
 ${o && lockedBaseline && admin ? inField('Reason for change (required when you change the baseline)', 'baseline_change_reason', d.baseline_reason_new || '', errors, { wide: true, ph: 'e.g. Baseline measured before the new category was introduced' }) : ''}
 ${inField('Expected benefit', 'expected_benefit', d.expected_benefit, errors, { disabled: !canEdit, wide: true })}
 <label class="check"><input type="checkbox" name="important_objective" ${d.important_objective ? 'checked' : ''} ${canEdit ? '' : 'disabled'}> Important objective <small>(low usage then raises Adoption potential)</small></label><label class="check"><input type="checkbox" name="low_volume_expected" ${d.low_volume_expected ? 'checked' : ''} ${canEdit ? '' : 'disabled'}> Low volume expected <small>(skips the Low adoption rule)</small></label>
 ${canEdit ? `<div class="formactions wide"><button class="btn primary" type="submit">${savedId ? 'Save outcome' : 'Create outcome'}</button><button class="btn" type="button" data-action="closeModal">Cancel</button></div>` : ''}</form>
 ${o ? `<section class="panel" style="margin-top:12px"><h3>KPI by run</h3><div class="table-wrap"><table class="table"><thead><tr><th scope="col">Assessment</th><th scope="col">Date</th><th scope="col">Actual</th><th scope="col">Improvement</th><th scope="col">Status</th></tr></thead><tbody>${o.results.map(r => `<tr><td>${esc(r.assessment)}</td><td>${esc(F.date(r.date))}</td><td>${F.num(r.actual, 1)}</td><td>${impText(r)}</td><td>${outPill(r.status)}</td></tr>`).join('')}</tbody></table></div>${o.baseline_change_reason ? `<p class="record-desc">${esc(o.baseline_change_reason)} (audited)</p>` : ''}</section>` : ''}`;
    },
    wire: body => {
      const f = body.querySelector('#outForm'); if (!f) return;
      const read = () => ({ id: savedId || undefined, owner: f.owner ? f.owner.value : undefined, capability: f.capability.value, objective: f.objective.value, kpi: f.kpi.value, direction: f.direction.value, measurement_type: f.measurement_type.value, kpi_table: f.kpi_table.value, kpi_filter: f.kpi_filter.value, kpi_aggregate: f.kpi_aggregate.value, kpi_field: f.kpi_field ? f.kpi_field.value : undefined, manual_value: f.manual_value ? f.manual_value.value : undefined, manual_value_date: f.manual_value_date ? f.manual_value_date.value : undefined, baseline_change_reason: f.baseline_change_reason ? f.baseline_change_reason.value : undefined, baseline_reason_new: f.baseline_change_reason ? f.baseline_change_reason.value : undefined, baseline: f.baseline.disabled ? undefined : f.baseline.value, target: f.target.value, period: f.period.value, expected_benefit: f.expected_benefit.value, important_objective: f.important_objective.checked, low_volume_expected: f.low_volume_expected.checked });
      f.measurement_type.addEventListener('change', () => { draft = read(); drawModal(); });
      f.kpi_aggregate.addEventListener('change', () => { draft = read(); drawModal(); });
      if (f.owner) f.owner.addEventListener('change', () => { draft = read(); drawModal(); });
      f.addEventListener('submit', e => {
        e.preventDefault(); const v = read(); S.saveOutcome(v).then(r => {
        if (r.ok) { errors = {}; draft = null; savedId = r.id; notify(r.note); drawModal(); }
        else { draft = v; errors = r.errors || {}; if (r.error) notify(r.error, 'error'); drawModal(); const first = body.querySelector('[aria-invalid="true"]'); if (first) first.focus(); } });
      });
    }
  });
}

/* ----- assessment run ----- */
/* Live progress card for a queued or running assessment (Assessments page and the run dialog). */
const RUN_STEPS = ['Start', 'Discover', 'Measure', 'Score', 'Outcomes', 'Gaps', 'Priority', 'Roadmap', 'Notify', 'Complete'];
function runProgressCard(a, opts) {
  opts = opts || {};
  const log = (a && a.log) || [], last = log.length ? Math.min(10, Math.max(...log.map(l => l.step || 0))) : 0;
  const failed = a.status === 'failed', done = !opts.starting && (a.status === 'complete' || a.status === 'complete_with_warnings' || failed);
  const queued = !done && !last, pct = done ? 100 : queued ? 4 : Math.min(96, Math.round((last - 0.5) * 10));
  const secsTaken = a.duration ? Math.max(1, Math.round(a.duration / 1000)) : null;
  const title = opts.starting ? (a.number && a.number !== 'new' ? 'Starting ' + esc(a.number) : 'Starting a new assessment') : done ? esc(a.number) + (failed ? ' failed' : ' complete') : esc(a.number) + (queued ? ' is starting' : ' is running');
  const sub = opts.starting ? 'Sending the request…' : done
    ? (failed ? 'Stopped at step ' + last + ' · ' + RUN_STEPS[last - 1] : 'All 10 steps finished' + (secsTaken ? ' in ' + secsTaken + ' s' : '') + (a.overall_score != null ? ' · Platform Value Score ' + F.num(a.overall_score, 1) : ''))
    : queued ? 'Queued' : 'Step ' + last + ' of 10 · ' + RUN_STEPS[last - 1];
  const msg = opts.starting ? 'PIVOT is queuing the run. This card updates on its own.' : log.length ? log[log.length - 1].message : 'Waiting for the background job to pick it up…';
  const steps = RUN_STEPS.map((n, i) => {
    const k = i + 1, ok = done && !failed ? true : k < last, now = !done && k === last, bad = failed && k === last;
    const cls = bad ? 'fail' : ok ? 'done' : now ? 'now' : '';
    const mark = bad ? '<i class="ic" data-icon="x" data-size="12" aria-hidden="true"></i>' : ok ? '<i class="ic" data-icon="check" data-size="12" aria-hidden="true"></i>' : k;
    return `<li class="${cls}"><span class="run-step-mark" aria-hidden="true">${mark}</span><span class="run-step-name">${n}</span></li>`;
  }).join('');
  const head = done ? `<span class="run-done-mark ${failed ? 'fail' : ''}" aria-hidden="true"><i class="ic" data-icon="${failed ? 'x' : 'check'}" data-size="16" aria-hidden="true"></i></span>` : '<span class="run-spinner" aria-hidden="true"></span>';
  const foot = done
    ? `<small>${failed ? 'The run failed. Open it to see the error in the step log.' : 'Results, opportunities and the roadmap are updated. The run email was sent to you and ' + esc(S.prop('admin_group')) + '.'}</small><span class="run-actions"><button class="btn primary" data-asm="${esc(a.number)}">View assessment run</button><button class="btn" data-action="dismissRunCard">Dismiss</button></span>`
    : `<small>${opts.starting ? 'Runs in the background, you can keep working.' : 'Started by ' + esc(a.byName || '—') + ' · ' + esc(a.trigger || 'Run Now') + ' · runs in the background, you can keep working.'}</small>${opts.open && !opts.starting ? `<button class="btn" data-asm="${esc(a.number)}">Open run</button>` : ''}`;
  return `<section class="run-card ${done ? (failed ? 'is-failed' : 'is-done') : ''}" role="status" aria-live="polite" aria-label="${opts.starting ? 'New assessment' : esc(a.number)} progress"><div class="run-card-head">${head}<div class="run-card-title"><b>${title}</b><span>${sub}</span></div><strong class="run-pct">${pct}%</strong></div><div class="run-bar" aria-hidden="true"><i style="width:${pct}%"></i></div><ol class="run-steps" aria-label="Run steps">${steps}</ol><p class="run-msg">${esc(msg)}</p><div class="run-foot">${foot}</div></section>`;
}
function openAssessment(num, pending) {
  if (!S.assessment(num) && !pending) { notify(S.hasRun() ? 'Assessment ' + num + ' was not found.' : 'No assessment has run yet.', 'error'); return; }
  let pendingError = '';
  const m = { brief: null, results: null, resultsRequested: false, resultsLoading: false, resultsError: '', scoreDirection: 'desc', resultPage: 0 };
  const resultsMarkup = () => {
    if (!m.resultsRequested) return `<section class="panel" style="margin-top:12px"><div class="panelhead"><div><h3>Results</h3><div class="paneldesc">Review actual, target, score and the reason recorded for each capability.</div></div><button class="btn" data-action="loadResults">View results</button></div></section>`;
    if (m.resultsLoading) return `<section class="panel" style="margin-top:12px"><h3>Results</h3><p class="record-desc" role="status">Loading Result records…</p></section>`;
    if (m.resultsError) return `<section class="panel" style="margin-top:12px"><div class="panelhead"><div><h3>Results</h3><p class="record-desc" role="alert">${esc(m.resultsError)}</p></div><button class="btn" data-action="loadResults">Retry</button></div></section>`;
    const rows = (m.results && m.results.items ? m.results.items : []).slice().sort((a, b) => {
      const aNotMeasured = a.measurement_status === 'not_measured' || a.score == null;
      const bNotMeasured = b.measurement_status === 'not_measured' || b.score == null;
      if (aNotMeasured !== bNotMeasured) return aNotMeasured ? 1 : -1;
      if (!aNotMeasured) {
        const scoreOrder = m.scoreDirection === 'asc' ? a.score - b.score : b.score - a.score;
        if (scoreOrder) return scoreOrder;
      }
      return String(a.capability).localeCompare(String(b.capability));
    });
    const pageSize = 25, pageCount = Math.max(1, Math.ceil(rows.length / pageSize));
    m.resultPage = Math.min(m.resultPage, pageCount - 1);
    const start = m.resultPage * pageSize, visible = rows.slice(start, start + pageSize);
    const direction = m.scoreDirection === 'asc' ? 'ascending' : 'descending';
    return `<section class="panel" style="margin-top:12px"><div class="panelhead"><div><h3>Results</h3><div class="paneldesc">${rows.length} Result records · Not measured entries stay last in either score direction. Licence rows also show utilization (allocated ÷ purchased) under the reason.</div></div></div>${rows.length ? `<div class="table-wrap"><table class="table"><thead><tr><th scope="col">Capability</th><th scope="col">Actual</th><th scope="col">Target</th><th scope="col" aria-sort="${direction}"><button class="linkbtn" data-results-sort="score">Score ${m.scoreDirection === 'asc' ? '↑' : '↓'}</button></th><th scope="col">Score reason</th><th scope="col">Measurement status</th></tr></thead><tbody>${visible.map(r => `<tr><td><b>${esc(r.capability)}</b></td><td>${F.num(r.actual_value)}</td><td>${F.num(r.target_value)}</td><td><b>${F.score(r.score)}</b></td><td>${esc(r.reason || '—')}${r.utilization != null || r.entitled != null ? `<span class="result-util">Utilization ${F.pct(r.utilization)}${r.entitled != null ? ' · ' + F.num(r.allocated || 0) + ' of ' + F.num(r.entitled) + ' ' + PL(r.entitled, 'licence', 'licences') : ''}</span>` : ''}</td><td>${esc(r.measurement_status === 'not_installed' ? 'Licensed, not installed' : r.measurement_status === 'not_measured' ? 'Not measured' : 'Measured')}</td></tr>`).join('')}</tbody></table></div><div class="pager"><div class="pager-info">Showing ${start + 1}–${Math.min(start + pageSize, rows.length)} of ${rows.length} Results</div><div class="pager-actions"><button class="btn" data-results-page="prev" ${m.resultPage === 0 ? 'disabled' : ''}>Previous</button><span class="pager-info pager-page">${m.resultPage + 1} / ${pageCount}</span><button class="btn" data-results-page="next" ${m.resultPage >= pageCount - 1 ? 'disabled' : ''}>Next</button></div></div>` : '<p class="record-desc">This assessment has no Result records.</p>'}</section>`;
  };
  openModal({
    wide: true, live: 'run',
    eyebrow: () => 'ASSESSMENT RUN',
    title: () => esc(num),
    render: () => {
      const a = S.assessment(num);
      if (!a) return runProgressCard({ number: num, log: [], status: 'queued' }, { starting: true }) + (pendingError ? `<p class="record-desc" role="alert">${esc(pendingError)}</p>` : '<p class="record-desc" role="status">Waiting for the assessment details to load. Progress updates automatically.</p>');
      const steps = a.log.length ? Math.max(...a.log.map(l => l.step)) : 0;
      const warn = a.log.filter(l => l.level === 'warn').length, err = a.log.filter(l => l.level === 'error').length;
      return `<div class="pillrow">${runPill(a.status)}<span class="pill">${esc(a.trigger)}</span><span class="pill">Run by ${esc(a.byName)}</span></div>
 ${a.status === 'running' || a.status === 'queued' ? runProgressCard(a, { open: false }) : ''}
 <div class="metricstrip" style="margin:12px 0">${miniMetric('PLATFORM VALUE SCORE', F.num(a.overall_score, 1), a.previousScore != null && a.overall_score != null ? sign(a.overall_score - a.previousScore) + ' vs previous (' + F.num(a.previousScore, 1) + ')' : a.status === 'failed' ? 'No score — the run failed' : '—')}${miniMetric('CAPABILITIES', a.counts ? a.counts.capabilities : '—', a.counts ? a.counts.scored + ' scored · ' + a.counts.notMeasured + ' not measured · ' + a.counts.low + ' low' : 'Not calculated')}${miniMetric('STARTED', esc(F.dateTime(a.run_date)), 'Duration ' + esc(F.dur(a.duration)) + ' · ' + warn + ' ' + PL(warn, 'warning', 'warnings') + ' · ' + err + ' ' + PL(err, 'error', 'errors') + '')}</div>
 ${AI.enabled() && a.status === 'complete' ? (() => { const br = m.brief || a.briefing; return `<section class="panel" style="margin-top:12px"><div class="panelhead"><div><h3>Assessment briefing</h3><div class="paneldesc">Headline, what changed, top Now items and data warnings</div></div><button class="btn" data-action="brief" ${m.busy ? 'disabled' : ''}>${br ? 'Refresh briefing' : 'Generate assessment briefing'}</button></div>${m.busy ? aiWait('Writing the briefing…') : ''}${m.err ? `<p class="record-desc" role="status">${esc(m.err)}</p>` : ''}${br ? aiBlock(`<p><b>${esc(br.headline)}</b></p><p><b>What changed:</b></p><ul>${br.changed.map(t => `<li>${esc(t)}</li>`).join('')}</ul><p><b>Top Now items:</b></p><ul>${br.now.map(t => `<li>${esc(t)}</li>`).join('')}</ul><p><b>Data warnings:</b></p><ul>${br.warnings.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`, br.label) : m.busy ? '' : '<p class="record-desc">No briefing is stored for this run.</p>'}</section>`; })() : ''}
 ${resultsMarkup()}
 <section class="panel" style="margin-top:12px"><h3>Step log</h3><div class="table-wrap"><table class="table log"><thead><tr><th scope="col">Time</th><th scope="col">Step</th><th scope="col">Level</th><th scope="col">Message</th></tr></thead><tbody>${a.log.map(l => `<tr class="lvl-${l.level}"><td>${esc(F.time(l.ts))}</td><td>${l.step}</td><td><span class="pill ${l.level === 'error' ? 'bad' : l.level === 'warn' ? 'warn' : ''}">${esc(l.level)}</span></td><td>${esc(l.message)}</td></tr>`).join('')}</tbody></table></div></section>`;
    },
    wire: body => { body.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.resultsSort) { e.stopPropagation(); m.scoreDirection = m.scoreDirection === 'desc' ? 'asc' : 'desc'; m.resultPage = 0; drawModal(); return; }
      if (b.dataset.resultsPage) { e.stopPropagation(); m.resultPage += b.dataset.resultsPage === 'next' ? 1 : -1; drawModal(); return; }
      if (b.dataset.action === 'loadResults' && !m.resultsLoading) {
        e.stopPropagation(); m.resultsRequested = true; m.resultsLoading = true; m.resultsError = ''; drawModal();
        S.assessmentResults(num).then(r => {
          m.resultsLoading = false;
          if (r && Array.isArray(r.items)) m.results = r;
          else m.resultsError = 'Results could not be loaded for this assessment.';
          if (modal && modal.live === 'run') drawModal();
        }).catch(error => {
          m.resultsLoading = false; m.resultsError = error && error.message ? error.message : 'Results could not be loaded.';
          if (modal && modal.live === 'run') drawModal();
        });
        return;
      }
      if (b.dataset.action === 'brief' && !m.busy) { m.busy = true; m.err = ''; drawModal(); AI.briefing(num).then(r => { m.busy = false; if (r.ok) { m.brief = r.briefing; notify('Briefing saved on ' + num + '.'); } else m.err = r.error || 'Briefing not created.'; if (modal && modal.live === 'run') drawModal(); }); }
    }; }
  });
  if (pending && !S.assessment(num)) {
    S.refresh().then(r => {
      if (!r.ok) pendingError = 'Assessment accepted, but live progress could not be refreshed: ' + r.error;
      else if (!S.assessment(num)) pendingError = 'Assessment accepted, but its details are not available yet. Refresh the workspace to retry.';
      if (pendingError && modal && modal.live === 'run' && modal.title() === esc(num)) drawModal();
    });
  }
}
function confirmRunNow() {
  if (!S.can('assessment.run')) { notify(why('assessment.run'), 'error'); return; }
  let err = '';
  let starting = false;
  const confirmation = {};
  const isCurrentConfirmation = () => modal && modal.runNowConfirmation === confirmation;
  openModal({
    eyebrow: () => 'RUN NOW', title: () => 'Start an assessment now?', live: 'run', runNowConfirmation: confirmation,
    render: () => {
      const r = S.running(), group = String(S.prop('admin_group') || '').trim();
      const recipients = 'you (the admin who starts it)' + (group ? ' and active members of the "' + esc(group) + '" group' : '');
      const step = r && r.log && r.log.length ? Math.max(...r.log.map(l => l.step)) : 0;
      return `<p class="record-desc" style="font-size:12px">PIVOT runs 10 steps in the background: start, discover, measure (usage and licence utilization), score, outcomes, gaps (the six rules), priority, roadmap, notify and complete. Only one assessment can run at a time. When it finishes, the run email goes to ${recipients}.</p>${r ? `<div class="opportunity"><i class="ic" data-icon="info" data-size="14" aria-hidden="true"></i> ${esc(r.number)} is already running (${step ? 'step ' + step + ' of 10' : 'queued'}).</div>` : ''}${err ? `<div class="formerror" role="alert">${esc(err)}</div>` : ''}<div class="formactions"><button class="btn primary" data-action="startRun" autofocus ${r || starting ? 'disabled' : ''}>${starting ? 'Starting assessment…' : 'Start assessment'}</button><button class="btn" data-action="closeModal" ${starting ? 'disabled' : ''}>Cancel</button></div>`;
    },
    wire: body => { body.onclick = e => { const b = e.target.closest('button'); if (b && b.dataset.action === 'startRun' && !b.disabled) {
      starting = true;
      err = '';
      drawModal();
      S.runNow().then(r => {
        if (r.ok) {
          if (isCurrentConfirmation()) closeModal();
          st.runCard = { number: r.number };
          notify(r.number + ' started. Progress is shown live.');
          openAssessment(r.number, true);
        } else {
          starting = false;
          err = r.error || 'The assessment could not be started.';
          if (isCurrentConfirmation()) drawModal();
          S.refresh().then(refresh => {
            if (!refresh.ok) err += ' Live status could not be refreshed: ' + refresh.error;
            if (isCurrentConfirmation()) drawModal();
          });
        }
      }).catch(error => {
        starting = false;
        err = error && error.message ? error.message : 'The assessment could not be started.';
        if (isCurrentConfirmation()) drawModal();
      });
    } }; }
  });
}
function openSchedule() {
  const n = new Date(S.now()), next = new Date(S.now()); const day = n.getUTCDay(); next.setUTCDate(n.getUTCDate() + ((7 - day) % 7 || 7)); next.setUTCHours(0, 0, 0, 0); // Sunday 02:00 CEST
  openModal({ eyebrow: () => 'SCHEDULE', title: () => 'Weekly assessment', render: () => !S.engineAvailable() ? `<p class="record-desc">The weekly assessment job ("PIVOT weekly assessment", every Sunday at 02:00) is installed with the assessment engine in Sprint 4. Until then no runs are scheduled and the screens show the data already in the PIVOT tables.</p><div class="formactions"><button class="btn" data-action="closeModal">Close</button></div>` : `<div class="detailfacts"><span>Schedule</span><b>Every Sunday at 02:00 (scheduled job "PIVOT weekly assessment")</b><span>Next run</span><b>${esc(F.dateTime(next.getTime()))}</b><span>Emails</span><b>"PIVOT run complete" or "PIVOT run failed" to ${esc(S.prop('admin_group'))}</b><span>Overlap</span><b>A run is skipped while another one is running</b></div><p class="record-desc">The schedule is a ServiceNow scheduled job. Admins change it in the instance, not in this screen. Use Run Now for an extra run.</p><div class="formactions">${gated('assessment.run', '<button class="btn primary" data-action="runNow">Run now instead…</button>')}<button class="btn" data-action="closeModal">Close</button></div>` });
}

/* ----- evidence (results history of one capability) ----- */
function openEvidence(id) {
  openModal({ wide: true, eyebrow: () => 'EVIDENCE · ' + esc(S.capability(id).number), title: () => esc(S.capability(id).name), render: () => { const c = S.capability(id); return `<p class="record-desc">One result per assessment run: licensed, installed, actual usage, target, score and utilization at that time.</p><div class="table-wrap"><table class="table"><thead><tr><th scope="col">Assessment</th><th scope="col">Date</th><th scope="col">Licensed</th><th scope="col">Installed</th><th scope="col">Actual</th><th scope="col">Target</th><th scope="col">Score</th><th scope="col">Utilization</th></tr></thead><tbody>${c.results.map(r => `<tr><td><button class="linkbtn" data-asm="${esc(r.assessment)}">${esc(r.assessment)}</button></td><td>${esc(F.date(r.date))}</td><td>${r.licensed ? 'Yes' : 'No'}</td><td>${r.installed ? 'Yes' : 'No'}</td><td>${F.num(r.actual)}</td><td>${F.num(r.target)}</td><td><b>${F.score(r.score)}</b></td><td>${F.pct(r.utilization)}</td></tr>`).join('')}</tbody></table></div>`; } });
}

/* ----- needs mapping (admin) ----- */
function openMapping() {
  let err = '', chosen = new Set();
  openModal({
    wide: true, eyebrow: () => 'ADMIN · NEEDS MAPPING', title: () => 'Set product family', live: 'capability',
    render: () => { const list = S.capabilities({ view: 'needs_mapping' }); return list.length ? `<p class="record-desc">These active capabilities were found in the latest discovery and have no product family. Historical records marked Not found are retained for reference and are not included here. Select records with a verified family, then choose that family.</p><div class="table-wrap"><table class="table"><thead><tr><th scope="col"><input type="checkbox" id="mapAll" aria-label="Select all" ${chosen.size === list.length ? 'checked' : ''}></th><th scope="col">Capability</th><th scope="col">Source</th><th scope="col">Scope</th></tr></thead><tbody>${list.map(c => `<tr><td><input type="checkbox" class="mapChk" value="${c.id}" aria-label="Select ${esc(c.name)}" ${chosen.has(c.id) ? 'checked' : ''}></td><td><b>${esc(c.name)}</b><div class="cellsub">${esc(c.number)}</div></td><td>${esc(c.sourceLabel)}</td><td>${esc(c.scope)}</td></tr>`).join('')}</tbody></table></div><div class="assign-row"><label class="field">Product family<select id="mapFamily"><option value="">Choose…</option>${DATA.families.map(f => `<option value="${f.value}">${esc(f.label)}</option>`).join('')}</select></label><button class="btn primary" data-action="applyMap">Set family for ${chosen.size} selected</button></div>${err ? `<div class="formerror" role="alert">${esc(err)}</div>` : ''}` : '<div class="empty-state"><b>Every current capability has a product family.</b><p class="record-desc">Historical records marked Not found are retained for reference.</p></div>'; },
    wire: body => {
      body.onchange = e => { if (e.target.id === 'mapAll') { const l = S.capabilities({ view: 'needs_mapping' }); chosen = e.target.checked ? new Set(l.map(c => c.id)) : new Set(); drawModal(); } else if (e.target.classList.contains('mapChk')) { e.target.checked ? chosen.add(e.target.value) : chosen.delete(e.target.value); drawModal(); } };
      body.onclick = e => { const b = e.target.closest('button'); if (b && b.dataset.action === 'applyMap') { if (!chosen.size) { err = 'Select at least one capability.'; drawModal(); return; } const fam = $('mapFamily').value; S.mapFamily([...chosen], fam).then(r => { if (r.ok) { err = ''; notify(r.count + ' ' + PL(r.count, 'capability', 'capabilities') + ' mapped to ' + L.family[fam] + '.'); chosen = new Set(); drawModal(); } else { err = r.error; drawModal(); } }); } };
    }
  });
}

/* ----- global search ----- */
function openSearch(q) {
  openModal({
    wide: true, eyebrow: () => 'SEARCH', title: () => 'Results for “' + esc(q) + '”',
    render: () => {
      const t = q.toLowerCase(), caps = S.capabilities({ q, view: 'all' }), opps = S.opportunities({ q, state: 'all' }), outs = S.outcomes().filter(o => (o.objective + ' ' + o.kpi + ' ' + o.capabilityName).toLowerCase().includes(t)), runs = S.assessments().filter(a => a.number.toLowerCase().includes(t));
      const grp = (title, items) => items.length ? `<h3 class="search-h">${title} <span class="muted">${items.length}</span></h3><div class="mini-list">${items.join('')}</div>` : '';
      const html = grp('Capabilities', caps.slice(0, 8).map(c => `<button data-cap-open="${c.id}"><b>${esc(c.name)}</b><span>${esc(c.number)} · ${esc(famLabel(c.family))} · score ${F.score(c.score)}</span></button>`))
        + grp('Opportunities', opps.slice(0, 8).map(o => `<button data-opp="${o.number}"><b>${esc(o.number)} · ${esc(o.capabilityName)}</b><span>${esc(o.typeLabel)} · ${esc(o.stateLabel)} · priority ${F.pri(o.priority)}</span></button>`))
        + grp('Business outcomes', outs.slice(0, 8).map(o => `<button data-out="${o.id}"><b>${esc(o.kpi)}</b><span>${esc(o.objective)} · ${esc(o.statusLabel)}</span></button>`))
        + grp('Assessments', runs.slice(0, 8).map(a => `<button data-asm="${esc(a.number)}"><b>${esc(a.number)}</b><span>${esc(F.dateTime(a.run_date))} · ${esc(L.status[a.status])}</span></button>`));
      return html || `<div class="empty-state"><b>Nothing matches “${esc(q)}”.</b><p class="record-desc">Search by capability name, PVC/PVO/PVA number, scope, table or KPI.</p></div>`;
    }
  });
}

/* ----- Suggest owners for every unassigned roadmap item (PIV-057.04) ----- */
function openOwnersAll() {
  let res = null, pick = {}, busy = true, saving = false;
  openModal({
    wide: true, live: 'owners', eyebrow: () => 'ROADMAP · AI', title: () => 'Suggested owners for unassigned items',
    render: () => {
      if (busy) return aiWait('Finding owners…');
      if (!res || !res.ok) return `<p class="record-desc" role="status">${esc((res && res.error) || 'Not available right now.')}</p>`;
      if (!res.items.length) return '<p class="record-desc">Every active roadmap item has an owner.</p>';
      const acc = res.items.filter(i => pick[i.number] === 'accept').length, skip = res.items.filter(i => pick[i.number] === 'skip').length;
      return aiBlock(`<p>One suggestion per unassigned item (highest priority first). Accept or skip each one, then Finish. Nothing changes until you click Finish.</p><div class="table-wrap"><table class="table"><thead><tr><th scope="col">Opportunity</th><th scope="col">Suggested owner</th><th scope="col">Why</th><th scope="col">Decision</th></tr></thead><tbody>${res.items.map(i => `<tr><td><b>${esc(i.number)}</b><br><small>${esc(i.capability)} · ${esc(i.finding)} · priority ${F.pri(i.priority)}</small></td><td>${esc(i.name || '—')}</td><td>${esc(i.reason)}</td><td>${i.user ? `<div class="subnav"><button data-pick="${esc(i.number)}|accept" aria-pressed="${pick[i.number] === 'accept'}" class="${pick[i.number] === 'accept' ? 'active' : ''}">Accept</button><button data-pick="${esc(i.number)}|skip" aria-pressed="${pick[i.number] === 'skip'}" class="${pick[i.number] === 'skip' ? 'active' : ''}">Skip</button></div>` : '—'}</td></tr>`).join('')}</tbody></table></div><div class="actionbar"><button class="btn primary" data-finish="1" ${saving ? 'disabled' : ''}>Finish (${acc} to assign, ${res.items.length - acc} stay unassigned)</button><span class="muted">${skip} skipped</span></div>`, res.label);
    },
    wire: body => {
      body.onclick = e => {
        const b = e.target.closest('[data-pick], [data-finish]'); if (!b || b.disabled) return;
        if (b.dataset.pick) { const [n, d] = b.dataset.pick.split('|'); pick[n] = pick[n] === d ? undefined : d; drawModal(); return; }
        saving = true; drawModal();
        const todo = res.items.filter(i => i.user && pick[i.number] === 'accept');
        res.items.filter(i => i.user && pick[i.number] !== 'accept').forEach(i => AI.decide(i.logId, 'skipped'));
        let ok = 0, failed = 0;
        todo.reduce((p, i) => p.then(() => S.assign(i.number, i.user).then(r => { if (r.ok) { ok++; AI.decide(i.logId, 'accepted', 'Assigned to ' + i.name); } else failed++; })), Promise.resolve())
          .then(() => { closeModal(); notify(ok + ' owner' + (ok === 1 ? '' : 's') + ' set, ' + (res.items.length - ok) + ' left unassigned' + (failed ? ' (' + failed + ' could not be saved)' : '') + '.', failed ? 'error' : undefined); render(true); });
      };
    }
  });
  AI.suggestOwnersAll().then(r => { busy = false; res = r; if (modal && modal.live === 'owners') drawModal(); });
}

/* ----- Ask PIVOT (FR-AI) ----- */
function openAsk() {
  let answer = null, lastQ = '', busy = false;
  const at = $('assistantTrigger');
  if (modal && modal.anchored && modal.live === 'ask') { closeModal(); return; }
  openModal({
    anchor: at && !at.hidden && !at.disabled ? at : null,
    live: 'ask', eyebrow: () => 'ASK PIVOT', title: () => 'Ask a question about this instance',
    render: () => AI.enabled() ? `<form id="askForm" class="assign-row"><label class="field" style="flex:1">Question<input id="askInput" value="${esc(lastQ)}" placeholder="How are we doing?" autofocus></label><button class="btn primary" type="submit" ${busy ? 'disabled' : ''}>Ask</button></form><div class="chips">${AI.suggested.map(s => `<button class="chip" data-ask="${esc(s)}" ${busy ? 'disabled' : ''}>${esc(s)}</button>`).join('')}</div>${busy ? aiWait('Looking in PIVOT…') : ''}${answer ? (answer.ok ? aiBlock(`<p>${esc(answer.answer)}</p>${answer.items && answer.items.length ? `<div class="mini-list">${answer.items.map(i => /^view:/.test(i.ref) ? `<button data-view="${esc(i.ref.slice(5))}"><b>List</b><span>${esc(i.label)}</span></button>` : /^PVO/.test(i.ref) ? `<button data-opp="${esc(i.ref)}"><b>${esc(i.ref)}</b><span>${esc(i.label)}</span></button>` : `<button data-cap-open="${esc(i.ref)}"><b>Capability</b><span>${esc(i.label)}</span></button>`).join('')}</div>` : ''}${answer.confirm ? `<div class="actionbar"><button class="btn primary" data-ai-confirm="1">Confirm: ${esc(answer.confirm.text)}</button><button class="btn" data-ai-cancel="1">Cancel</button></div>` : ''}`, answer.label) : `<p class="record-desc" role="status">${esc(answer.answer || answer.error || 'Not available right now.')}</p>`) : ''}` : `<p class="record-desc">${esc(why('ai.use'))}</p>`,
    wire: body => {
      const askNow = q => { lastQ = q; busy = true; answer = null; drawModal(); Promise.race([AI.ask(q), new Promise(res => setTimeout(() => res({ ok: false, answer: 'Not available right now. Try again in a moment.' }), 20000))]).then(r => { busy = false; answer = r; if (modal && modal.live === 'ask') drawModal(); }); };
      const f = body.querySelector('#askForm'); if (f) f.addEventListener('submit', e => { e.preventDefault(); if (!busy) askNow($('askInput').value); });
      body.onclick = e => {
        const b = e.target.closest('[data-ask], [data-ai-confirm], [data-ai-cancel]'); if (!b || b.disabled) return;
        if (b.dataset.ask) askNow(b.dataset.ask);
        else if (b.dataset.aiConfirm && answer && answer.confirm) { const c = answer.confirm; answer.confirm = null; busy = true; drawModal(); AI.confirm(c).then(r => { busy = false; notify(r.ok ? r.note || 'Done.' : r.error || 'Not done.', r.ok ? undefined : 'error'); answer = Object.assign({}, answer, { answer: r.ok ? (r.note || 'Done.') : (r.error || 'Not done.'), items: [] }); if (modal && modal.live === 'ask') drawModal(); }); }
        else if (b.dataset.aiCancel && answer) { AI.decide(answer.logId, 'cancelled'); answer = Object.assign({}, answer, { confirm: null, answer: 'Cancelled. Nothing was changed.', items: [] }); drawModal(); }
      };
    }
  });
}
function openRules() {
  openModal({ wide: true, eyebrow: () => 'HOW PIVOT CALCULATES', title: () => 'Scores, outcomes and priority', render: () => `<div class="detailfacts"><span>Score</span><b>Actual ÷ target × 100, capped at 100</b><span>Licensed, not installed</span><b>Score 0</b><span>No measure or no target</span><b>Not measured — left empty, never 0, excluded from the platform score</b><span>Platform Value Score</span><b>Σ(score × weight) ÷ Σ(weight) over scored capabilities</b><span>Utilization</span><b>allocated ÷ entitled licences</b><span>Improvement</span><b>(actual − baseline) ÷ (target − baseline)</b><span>Outcome status</span><b>On target when the target is reached; Improved when moving the right way; otherwise Below target</b><span>Priority</span><b>(value × ${S.prop('priority_weight_value')} + business impact × ${S.prop('priority_weight_impact')}) ÷ effort; an empty business impact (no outcome data) is not counted</b><span>Roadmap</span><b>Now ≥ ${S.prop('priority_now')} · Next ${S.prop('priority_next')} to below ${S.prop('priority_now')} · Later below ${S.prop('priority_next')}</b><span>Defaults (value / effort)</span><b>Shelfware 4/3 · Idle licences 4/2 · Low adoption 3/3 · Not measured 2/1 · Weak outcome 4/3 · Adoption potential 4/3 (admins can change these in Settings)</b></div>` });
}

/* =====================================================================
   ROADMAP — Now / Next / Later, built by priority each run
   ===================================================================== */
function roadmapView() {
  const rm = S.roadmap(), r = st.road, canMove = S.can('roadmap.reorder');
  const keep = o => (r.owner === 'all' || (r.owner === 'none' ? !o.assigned_to : o.assigned_to === r.owner)) && (r.family === 'all' || o.family === r.family) && (r.state === 'all' || o.state === r.state);
  const done = S.opportunities({ state: 'done' });
  const maxP = Math.max(1, ...['now', 'next', 'later'].flatMap(p => rm[p].map(o => o.priority)));
  const cols = [
    { key: 'now', name: 'Now', sub: 'priority ≥ ' + S.prop('priority_now'), color: tok('chart-c98222'), cards: rm.now },
    { key: 'next', name: 'Next', sub: S.prop('priority_next') + ' to below ' + S.prop('priority_now'), color: tok('chart-2864e8'), cards: rm.next },
    { key: 'later', name: 'Later', sub: 'below ' + S.prop('priority_next'), color: tok('chart-7356d9'), cards: rm.later },
    { key: 'done', name: 'Closed as done', sub: 'not on the roadmap', color: tok('chart-168b69'), cards: done }
  ];
  const all = rm.now.concat(rm.next, rm.later), assigned = all.filter(o => o.assigned_to).length;
  const owners = [...new Set(all.map(o => o.assigned_to).filter(Boolean))];
  const filtered = r.owner !== 'all' || r.family !== 'all' || r.state !== 'all';
  return heading('PIVOT / ROADMAP', 'Roadmap', 'New, accepted and in-progress opportunities, highest priority first. Rejected ones never appear. Each assessment run rebuilds the order; analysts can change it until then.', `<button class="btn" data-action="exportRoadmap">Export roadmap <i class="ic" data-icon="download" data-size="16" aria-hidden="true"></i></button>${rm.manual ? gated('roadmap.reorder', '<button class="btn primary" data-action="resetRoadmap">Reset to priority order</button>') : ''}`)
    + `<div class="filters"><label class="field">Assigned to<select id="roadOwner"><option value="all">Anyone</option><option value="none" ${r.owner === 'none' ? 'selected' : ''}>Unassigned</option>${owners.map(u => `<option value="${u}" ${r.owner === u ? 'selected' : ''}>${esc(F.user(u))}</option>`).join('')}</select></label><label class="field">Product family<select id="roadFamily"><option value="all">All product families</option>${DATA.families.map(f => `<option value="${f.value}" ${r.family === f.value ? 'selected' : ''}>${esc(f.label)}</option>`).join('')}</select></label><label class="field">State<select id="roadState">${[['all', 'All active'], ['open', 'New'], ['accepted', 'Accepted'], ['in_progress', 'In progress']].map(([v, t]) => `<option value="${v}" ${r.state === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label>${filtered ? '<button class="btn" data-action="clearRoad" style="align-self:flex-end">Clear filters</button>' : ''}<span class="filters-meta">Built by ${esc(rm.assessment)}${rm.manual ? ' · order changed by hand' : ''}</span></div>`
    + `<div class="kpis">${kpi('IN NOW', rm.now.length, 'Do these first', '<i class="ic" data-icon="zap" data-size="20" aria-hidden="true"></i>', 'orange')}${kpi('IN NEXT', rm.next.length, 'Plan after Now', '<i class="ic" data-icon="hourglass" data-size="20" aria-hidden="true"></i>', '')}${kpi('IN LATER', rm.later.length, 'Low value for the effort', '<i class="ic" data-icon="clock" data-size="20" aria-hidden="true"></i>', 'purple')}${kpi('WITH AN OWNER', assigned + ' / ' + all.length, (all.length - assigned) + ' unassigned', '<i class="ic" data-icon="user-check" data-size="20" aria-hidden="true"></i>', 'green')}</div>`
    + sectionHead('Roadmap columns', canMove ? 'Use the arrows to change the order inside a column. The next assessment run puts everything back in priority order.' : esc(why('roadmap.reorder')) + ' You can open any item.', `<button class="btn" data-action="exportDecisions">Export decision log</button>`)
    + `<div class="roadmap-board">${cols.map(col => { const cards = col.cards.filter(keep), moreKey = 'road' + col.key[0].toUpperCase() + col.key.slice(1), shown = Math.min(cards.length, st.more[moreKey] || 5), visibleCards = cards.slice(0, shown); return `<section class="road-col" aria-label="${esc(col.name)}"><div class="road-colhead"><span style="color:${col.color}">${esc(col.name)} <small class="muted">· ${esc(col.sub)}</small></span><span class="road-count">${cards.length}</span></div>${visibleCards.map((o, i) => `<article class="road-card">${col.key === 'done' ? '<span class="pill">DONE</span>' : phasePill(col.key)} <span class="seq">#${o.sequence || ''}</span><h4><button class="linkbtn" data-opp="${o.number}">${esc(o.capabilityName)}</button></h4><p>${esc(o.typeLabel)} · ${esc(o.description)}</p><div class="road-meta"><span>${esc(famLabel(o.family))}</span><span>Priority ${F.pri(o.priority)}</span></div><div class="road-progress" title="Priority relative to the highest"><i style="width:${Math.min(100, o.priority / maxP * 100)}%;background:${col.color}"></i></div><div class="road-meta"><span>${esc(o.assignedName || 'Unassigned')} · ${esc(o.stateLabel)}</span>${col.key !== 'done' && canMove && !filtered ? `<span class="movebtns"><button class="iconbtn" data-move="up" data-num="${o.number}" aria-label="Move ${esc(o.capabilityName)} up" title="Move up" ${i === 0 ? 'disabled' : ''}><i class="ic" data-icon="arrow-up" data-size="14" aria-hidden="true"></i></button><button class="iconbtn" data-move="down" data-num="${o.number}" aria-label="Move ${esc(o.capabilityName)} down" title="Move down" ${i === cards.length - 1 ? 'disabled' : ''}><i class="ic" data-icon="arrow-down" data-size="14" aria-hidden="true"></i></button></span>` : ''}</div></article>`).join('') || `<div class="emptycol">${filtered ? 'No items match these filters' : (col.key === 'done' ? 'Nothing closed as done yet' : 'No items in ' + esc(col.name) + ' for this assessment')}</div>`}${loadMoreMarkup(moreKey, shown, cards.length, 'cards')}</section>`; }).join('')}</div>`
    + (filtered && canMove ? '<p class="record-desc">Clear the filters to change the order.</p>' : '')
    + `<div class="detail-grid" style="margin-top:14px"><section class="panel"><h3>How the roadmap is built</h3><div class="detailfacts" style="margin-top:12px"><span>Now</span><b>Priority ${S.prop('priority_now')} or more</b><span>Next</span><b>${S.prop('priority_next')} to below ${S.prop('priority_now')}</b><span>Later</span><b>Below ${S.prop('priority_next')}</b><span>Rebuilt</span><b>Every assessment run (step 9)</b><span>Manual order</span><b>Kept until the next run</b></div></section><section class="panel"><h3>Roadmap governance</h3><p class="record-desc">Every item should have an owner. Accept items you will work on; reject the ones you will not, with a reason, so later runs do not raise them again.</p><div class="subnav"><button data-action="showUnassigned">Show unassigned (${all.length - assigned})</button>${AI.enabled() ? gated('ai.suggest', '<button data-action="aiOwnersAll">Suggest owners</button>') : ''}<button data-view="Value & Opportunities">Work opportunities</button><button data-action="exportDecisions">Export decision log</button></div></section></div>`;
}

/* =====================================================================
   ASSESSMENTS
   ===================================================================== */
function assessmentsView() {
  const a = S.latest(), runs = S.assessments(), caps = S.capabilities({ view: 'active' });
  let running = S.running();
  const rc = st.runCard;
  let runCard = '';
  if (rc && !rc.number) runCard = runProgressCard({ number: 'new', log: [] }, { starting: true });
  else if (rc) {
    const x = S.assessment(rc.number);
    const active = x && (x.status === 'queued' || x.status === 'running');
    if (!x) runCard = runProgressCard({ number: rc.number, log: [], status: 'queued', trigger: 'Run Now' }, { open: false });
    else runCard = runProgressCard(active && running && running.number === rc.number ? running : x, { open: true });
    if (active && !running) running = x;
  } else if (running) runCard = runProgressCard(running, { open: true });
  if (rc && !rc.number && !running) running = { number: 'new' };
  const inst = caps.filter(c => c.installed), meas = inst.filter(c => c.score != null);
  const famCov = families().filter(f => inst.some(c => c.family === f)).map(f => { const i = inst.filter(c => c.family === f); return [L.family[f], i.filter(c => c.score != null).length, i.length]; });
  const warn = a.log.filter(l => l.level === 'warn'), errs = a.log.filter(l => l.level === 'error'), failed = runs.filter(r => r.status === 'failed');
  const runsPage = pageSlice(runs, 'assessments', 5);
  return heading('PIVOT / ASSESSMENTS', 'Assessments', 'Each run discovers capabilities, measures usage, scores them, reads outcome KPIs, applies the gap rules and rebuilds the roadmap. Weekly on Sunday 02:00, or Run Now.', `<button class="btn" data-action="exportRuns">Export results <i class="ic" data-icon="download" data-size="16" aria-hidden="true"></i></button>${runNowControl(running)}`)
    + runCard
    + `<div class="kpis">${kpi('LATEST ASSESSMENT', esc(F.dateShort(a.run_date)), esc(a.number) + ' · ' + esc(a.trigger), '<i class="ic" data-icon="history" data-size="20" aria-hidden="true"></i>', '', `data-asm="${esc(a.number)}" role="button" tabindex="0"`)}${kpi('MEASUREMENT COVERAGE', inst.length ? Math.round(meas.length / inst.length * 100) + '%' : '—', meas.length + ' of ' + inst.length + ' installed capabilities scored', '<i class="ic" data-icon="circle-check" data-size="20" aria-hidden="true"></i>', 'green')}${kpi('NOT MEASURED', a.counts.notMeasured, 'No measure or target — excluded, not 0', '<i class="ic" data-icon="circle-dashed" data-size="20" aria-hidden="true"></i>', 'orange')}${kpi('SCORE CHANGE', sign(a.previousScore == null ? null : a.overall_score - a.previousScore), 'Platform Value Score ' + F.num(a.overall_score, 1), '<i class="ic" data-icon="trending-up" data-size="20" aria-hidden="true"></i>', 'purple')}</div>`
    + `<div class="detail-grid" style="margin:12px 0"><section class="panel"><h3>Measurement coverage by family</h3><div class="detailfacts" style="margin-top:12px">${famCov.map(([n, m, t]) => `<span>${esc(n)}</span><b>${Math.round(m / t * 100)}% · ${m} of ${t}</b>`).join('')}</div></section><section class="panel"><h3>Exceptions in ${esc(a.number)}</h3><div class="detailfacts" style="margin-top:12px"><span>Warnings</span><b>${warn.length}</b><span>Errors</span><b>${errs.length}</b><span>Stale source data</span><b>${caps.filter(c => c.stale).map(c => esc(c.name)).join(', ') || 'None'}</b><span>Failed runs (history)</span><b>${failed.map(r => esc(r.number)).join(', ') || 'None'}</b></div>${warn.map(w => `<p class="record-desc"><i class="ic" data-icon="triangle-alert" data-size="14" aria-hidden="true"></i> Step ${w.step}: ${esc(w.message)}</p>`).join('')}</section></div>`
    + sectionHead('Assessment runs', runs.length + ' ' + PL(runs.length, 'run', 'runs') + ', newest first. Open a run for its 10-step log' + (AI.enabled() ? ' and AI briefing.' : '.'), `<button class="btn" data-action="schedule">Schedule</button>`)
    + `<div class="panel"><div class="table-wrap"><table class="table"><thead><tr><th scope="col">Assessment run</th><th scope="col">Trigger</th><th scope="col">Started</th><th scope="col">Run by</th><th scope="col">Duration</th><th scope="col">Score</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Open</span></th></tr></thead><tbody>${runsPage.items.map(r => `<tr><td><b>${esc(r.number)}</b></td><td>${esc(r.trigger)}</td><td>${esc(F.dateTime(r.run_date))}</td><td>${esc(r.byName)}</td><td>${esc(F.dur(r.duration))}</td><td><b>${F.num(r.overall_score, 1)}</b></td><td>${runPill(r.status)}</td><td><button class="btn" data-asm="${esc(r.number)}">Open</button></td></tr>`).join('')}</tbody></table></div>${pagerMarkup('assessments', runsPage, 'runs')}</div>`
    + `<div class="detail-grid" style="margin-top:12px"><section class="panel"><h3>Scoring principles</h3>${['Score = actual ÷ target × 100, capped at 100', 'Licensed but not installed counts as 0', 'No measure or no target = Not measured, never 0', 'Baselines lock after the first measurement', 'Rejected and done opportunities are never reopened'].map(t => `<div class="rule-row"><span><i class="ic" data-icon="check" data-size="14" aria-hidden="true"></i> ${esc(t)}</span></div>`).join('')}</section><section class="panel"><h3>After each run</h3><p class="record-desc">PIVOT emails "${S.prop('admin_group') === '' ? '' : 'PIVOT run complete'}" or "PIVOT run failed" to ${esc(S.prop('admin_group'))}. Analysts then review new opportunities and business owners check their outcomes.</p><div class="subnav"><button data-action="rules">How scores are calculated</button>${isAdmin() ? '<button data-view="Settings">Thresholds and recipients</button>' : ''}</div></section></div>`;
}

/* =====================================================================
   REPORTS (B12)
   ===================================================================== */
// PIV-041 / PIV-071.06: the Capability estate thumbnail shows at most max squares, sampled evenly after sorting
// by band so the colour mix stays true. Drawing one animated square per capability froze the page at 2,592 capabilities.
function gridSample(list, max) {
  const sorted = list.slice().sort((x, y) => BAND_ORDER.indexOf(bandOf(x)) - BAND_ORDER.indexOf(bandOf(y)));
  if (sorted.length <= max) return sorted;
  const out = []; for (let i = 0; i < max; i++) out.push(sorted[Math.floor(i * sorted.length / max)]); return out;
}
function reportsView() {
  const d = S.dashboard(), a = d.assessment, fam = st.reports.family;
  const caps = S.capabilities({ view: 'active' }).filter(c => fam === 'all' || c.family === fam);
  const cnt = b => caps.filter(c => bandOf(c) === b).length;
  const idle = caps.filter(c => c.utilization != null && c.utilization < S.prop('utilization_threshold'));
  const ob = d.outcomesByStatus, outs = d.outcomes.length, measuredOut = outs - ob.not_measured;
  const lic = caps.filter(c => c.licensed), utilCaps = caps.filter(c => c.utilization != null);
  const drivers = [['Licensed &amp; installed', lic.length ? lic.filter(c => c.installed).length / lic.length * 100 : null], ['Licence utilization', utilCaps.length ? utilCaps.reduce((t, c) => t + c.utilization, 0) / utilCaps.length : null], ['Installed &amp; measured', caps.filter(c => c.installed).length ? caps.filter(c => c.installed && c.score != null).length / caps.filter(c => c.installed).length * 100 : null], ['Outcomes on track', measuredOut ? (ob.improved + ob.on_target) / measuredOut * 100 : null]];
  const hist = completedRuns().slice(-6), allOpps = S.opportunities();
  const cell = (v, h, m) => v == null ? '<td class="prs-cell-none">—</td>' : `<td class="${v >= h ? 'prs-cell-high' : v >= m ? 'prs-cell-med' : 'prs-cell-low'}">${Math.round(v)}${typeof v === 'number' && h > 1 ? '' : ''}</td>`;
  const heat = caps.slice().sort((x, y) => (x.score == null ? 999 : x.score) - (y.score == null ? 999 : y.score));
  const heatPage = pageSlice(heat, 'reportsHeat', 5);
  const outStat = c => { const os = S.outcomes({ capability: c.id }); if (!os.length) return '—'; return os.map(o => o.statusLabel).join(', '); };
  const famRows = S.familySummary().filter(r => r.family && (fam === 'all' || r.family === fam));
  const fmax = Math.max(1, ...famRows.map(r => r.licensed));
  const topOpps = allOpps.slice(0, 5), pmax = Math.max(1, ...topOpps.map(o => o.priority));
  const insights = d.insights.map(i => ['<i class="ic" data-icon="info" data-size="18" aria-hidden="true"></i>', i.capability, i.text, i.capabilityId]).concat(S.capabilities({ view: 'active' }).filter(c => c.stale).map(c => ['<i class="ic" data-icon="triangle-alert" data-size="18" aria-hidden="true"></i>', c.name + ': stale source data', c.staleNote + '.', c.id]));
  const insightPage = pageSlice(insights, 'reportsInsights', 5);
  const outcomeRows = d.outcomes.filter(o => o.status !== 'not_measured');
  const outcomeChartPage = pageSlice(outcomeRows, 'reportsOutcomes', 5);
  // impact vs effort bubbles, grouped by (effort, value + impact)
  const groups = {}; allOpps.forEach(o => { const k = o.effort + '|' + (o.value + (o.business_impact || 0)); (groups[k] = groups[k] || []).push(o); });
  const bubbleGroups = Object.keys(groups).map(k => { const [e, vi] = k.split('|').map(Number); return { e, vi, g: groups[k] }; }).sort((a,b) => a.e-b.e || a.vi-b.vi);
  const perEffort = {}; bubbleGroups.forEach(b => { (perEffort[b.e] = perEffort[b.e] || []).push(b); });
  const bubbles = bubbleGroups.map(b => { const {e,vi,g}=b, bucket=perEffort[e], idx=bucket.indexOf(b), mid=(bucket.length-1)/2, spread=(idx-mid)*Math.min(13, 42/Math.max(1,bucket.length-1)), vertical=(idx%2===0?1:-1)*Math.ceil(idx/2)*8; const x=Math.max(4,Math.min(96,(e-1)/4*88+6+spread)); const y=Math.max(7,Math.min(90,vi/10*82+5+vertical)); const sz=Math.min(48,Math.max(28,22+Math.sqrt(g.length)*10)); const phase=g[0].phase; const cls=phase==='now'?'discovery':phase==='next'?'virtual':'hub'; return `<button class="bubble ${cls}" style="width:${sz}px;height:${sz}px;left:${x}%;bottom:${y}%;top:auto;--bubble-size:${sz}px" data-vo-filter="${e}|${vi}" title="${g.length} opportunit${g.length>1?'ies':'y'}: effort ${e}, value + impact ${vi} (${g.map(o=>o.number).join(', ')})" aria-label="${g.length} ${PL(g.length, 'opportunity', 'opportunities')} with effort ${e} and value plus impact ${vi}">${g.length}</button>`; }).join('');
  const logs = completedRuns().slice(-8).map(r => S.assessment(r.number).log), lv = { info: 0, warn: 0, error: 0 }; logs.forEach(l => l.forEach(x => lv[x.level] = (lv[x.level] || 0) + 1));
  const lvTotal = lv.info + lv.warn + lv.error;
  const gridCaps = S.capabilities({ view: 'active' });
  const bandShown = Math.min(gridCaps.length, st.more.reportsBands || 5), visibleBands = gridCaps.slice(0, bandShown);
  const queue = [].concat(S.capabilities({ view: 'active' }).filter(c => c.stale).map(c => [c.name + ' source data is stale', famLabel(c.family) + ' · ' + c.staleNote, 'Critical', `data-cap-open="${c.id}"`]), S.assessments().filter(r => r.status === 'failed').map(r => [r.number + ' failed', 'Run failed email sent · ' + F.date(r.run_date), 'Warning', `data-asm="${esc(r.number)}"`]), d.needsMapping ? [[d.needsMapping + ' ' + PL(d.needsMapping, 'capability', 'capabilities') + ' need a product family', 'Admin · Needs mapping', 'Warning', 'data-action="needsMapping"']] : [], d.outcomes.filter(o => o.status === 'below_target').map(o => [o.kpi + ' below target', o.capabilityName + ' · owner ' + o.ownerName, 'Warning', `data-out="${o.id}"`]));
  const reports = [
    ['<i class="ic" data-icon="presentation" data-size="22" aria-hidden="true"></i>', 'Executive value summary', 'Platform Value Score, licences installed, outcomes and roadmap counts for ' + a.number + '.', 'Sponsor', 'Executive value summary', `${miniAreaTrend(completedRuns().slice(-12).map(r => r.overall_score))}`, 'Score trend · last 12 runs'],
    ['<i class="ic" data-icon="blocks" data-size="22" aria-hidden="true"></i>', 'Capability estate', 'Every capability with licence, installation, utilization, score and band.', 'Admin', 'Capability estate', `<div class="mini-grid">${gridSample(gridCaps, 120).map((c,i) => `<i style="--chart-index:${i};background:${BAND_SOLID[bandOf(c)]}"></i>`).join('')}</div>`, gridCaps.length + ' ' + PL(gridCaps.length, 'capability', 'capabilities') + ''],
    ['<i class="ic" data-icon="flag" data-size="22" aria-hidden="true"></i>', 'Business outcomes', 'Baseline, current, target, improvement and status per KPI.', 'Business owner', 'Business outcomes', `<div class="mini-donut"><div class="donut" style="background:${conic([[BAND_SOLID.strong, ob.improved + ob.on_target], [tok('chart-ef9aa6'), ob.below_target], [tok('chart-e3e6ee'), ob.not_measured]])} !important"><div class="donutcenter"><b>${ob.improved + ob.on_target}</b><span>On track</span></div></div></div>`, (ob.improved + ob.on_target) + ' of ' + outs],
    ['<i class="ic" data-icon="lightbulb" data-size="22" aria-hidden="true"></i>', 'Opportunities', 'All opportunities with scores, priority reason, state and owner.', 'Analyst', 'Opportunities', miniLollipop(allOpps.slice(0, 7).map(o => o.priority)), 'Priority ranking · top 7'],
    ['<i class="ic" data-icon="history" data-size="22" aria-hidden="true"></i>', 'Assessment runs', 'Run history with trigger, duration, score and status.', 'Admin', 'Assessment runs', miniLineTrend(S.assessments().slice(0, 8).reverse().map(r => r.duration ? r.duration / 60000 : null)), 'Duration trend · minutes per run'],
    ['<i class="ic" data-icon="route" data-size="22" aria-hidden="true"></i>', 'Roadmap', 'Now, Next and Later in roadmap order with priority and owner.', 'Analyst', 'Roadmap', `<div class="mini-stack">${['now', 'next', 'later'].map((p,i) => `<span style="--chart-index:${i}"><b>${d.roadmap[p].length}</b>${L.phase[p]}</span>`).join('')}</div>`, 'Items per column']
  ];
  const generated = st.exports.map(x => [x.title, F.dateTime(x.ts), F.user(x.by), 'CSV · ' + x.rows + ' rows', `<button class="btn" data-export="${esc(x.redo)}">Download again</button>`])
    .concat(S.assessments().filter(r => r.status === 'complete' || r.status === 'complete_with_warnings' || r.status === 'failed').slice(0, 6).map(r => [r.status === 'failed' ? 'PIVOT run failed (email)' : 'PIVOT run complete (email)', F.dateTime(r.run_date + (r.duration || 0)), (r.trigger === 'Run Now' ? 'Run starter + ' : '') + S.prop('admin_group'), r.number, `<button class="btn" data-asm="${esc(r.number)}">Open run</button>`]));
  const generatedPage = pageSlice(generated, 'reportsGenerated', 5);
  return `<div class="headingrow reports-heading"><div><div class="eyebrow">PIVOT / REPORTS</div><h1 class="h1">Reports</h1><div class="subtitle">The B12 dashboard reports for sponsors, admins, analysts and business owners. Download any report as CSV.</div></div><div class="headactions reports-actions"><button class="btn" data-action="print">Print this page</button><button class="btn primary" data-export="Executive value summary">Export overview <i class="ic" data-icon="download" data-size="16" aria-hidden="true"></i></button></div></div>`
    + `<div class="signal-hero"><div class="signal-copy"><div class="signal-kicker"><span class="signal-live"></span> Reports · ${esc(a.number)}</div><div class="signal-title">See where the platform pays off, and where it does not yet.</div><div class="signal-text">Value and outcomes first, then scores and utilization, then opportunities and the roadmap. Every chart below is calculated from ${esc(a.number)} (${esc(F.dateTime(a.run_date))}).</div><div class="signal-footer"><span class="signal-tag">${caps.length} ${PL(caps.length, 'capability', 'capabilities')}</span><span class="signal-tag">${outs} business outcomes</span><span class="signal-tag">${allOpps.length} active opportunities</span></div></div><div class="signal-stats"><div class="signal-stat"><span>Priority actions</span><b>${String(d.roadmap.now.length).padStart(2, '0')}</b><em>In Now</em></div><div class="signal-stat"><span>Outcome status</span><b>${ob.improved + ob.on_target} / ${measuredOut}</b><em>On track</em></div></div></div>`
    + `<div class="filters"><label class="field">Product family<select id="repFamily"><option value="all">All product families</option>${DATA.families.map(f => `<option value="${f.value}" ${fam === f.value ? 'selected' : ''}>${esc(f.label)}</option>`).join('')}</select></label><span class="filters-meta">From ${esc(a.number)} · ${esc(F.dateTime(a.run_date))}</span></div>`
    + `<section class="platform-report-suite"><div class="prs-kpis">
 <div class="prs-kpi"><div class="prs-kpi-icon"><i class="ic" data-icon="blocks" data-size="20" aria-hidden="true"></i></div><div><strong>${caps.length}</strong><span>Capabilities assessed</span><em>${caps.filter(c => c.score != null).length} scored</em></div></div>
 <div class="prs-kpi"><div class="prs-kpi-icon"><i class="ic" data-icon="signal-high" data-size="20" aria-hidden="true"></i></div><div><strong>${cnt('strong')}</strong><span>Strong usage</span><em>Score ${hi()}+</em></div></div>
 <div class="prs-kpi"><div class="prs-kpi-icon"><i class="ic" data-icon="signal-medium" data-size="20" aria-hidden="true"></i></div><div><strong>${cnt('moderate')}</strong><span>Moderate usage</span><em>${lo()}–${hi() - 1}</em></div></div>
 <div class="prs-kpi"><div class="prs-kpi-icon"><i class="ic" data-icon="signal-low" data-size="20" aria-hidden="true"></i></div><div><strong>${cnt('low')}</strong><span>Low usage</span><em style="color:${tok('chart-b36a10')}">Below ${lo()}</em></div></div>
 <div class="prs-kpi"><div class="prs-kpi-icon"><i class="ic" data-icon="package-x" data-size="20" aria-hidden="true"></i></div><div><strong>${cnt('notinst')}</strong><span>Licensed, not installed</span><em style="color:${tok('chart-c23b50')}">Shelfware</em></div></div>
 <div class="prs-kpi"><div class="prs-kpi-icon"><i class="ic" data-icon="unplug" data-size="20" aria-hidden="true"></i></div><div><strong>${idle.length}</strong><span>Idle licence subscriptions</span><em>Below ${S.prop('utilization_threshold')}% used</em></div></div></div>`
    + `<div class="prs-grid-top"><section class="prs-panel"><div class="prs-panel-head"><div><h3>Capability health</h3><div class="prs-desc">Capabilities by usage band</div></div><span class="prs-mini-label">${caps.length} total</span></div><div class="prs-health-layout"><div class="prs-donut" style="background:${conic(BAND_ORDER.map(b => [{ strong: tok('chart-2ab96c'), moderate: tok('chart-ffc629'), low: tok('chart-ff9948'), notinst: tok('chart-ff6474'), nm: tok('chart-b8bfce') }[b], cnt(b)]))}" role="img" aria-label="${BAND_ORDER.map(b => BAND[b].label + ' ' + cnt(b)).join(', ')}"><div class="prs-donut-label"><b>${caps.length}</b><span>Total</span></div></div><div class="prs-legend">${BAND_ORDER.map(b => `<div class="prs-legend-row"><i style="background:${{ strong: tok('chart-2ab96c'), moderate: tok('chart-ffc629'), low: tok('chart-ff9948'), notinst: tok('chart-ff6474'), nm: tok('chart-b8bfce') }[b]}"></i><span>${BAND[b].label}</span><b>${cnt(b)}</b></div>`).join('')}</div></div></section>`
    + `<section class="prs-panel"><div class="prs-panel-head"><div><h3>Platform Value Score</h3><div class="prs-desc">Weighted score and the figures around it</div></div><span class="pill blue">${d.score >= hi() ? 'Strong' : d.score >= lo() ? 'Moderate' : 'Low'}</span></div><div class="prs-score-layout"><svg class="prs-gauge" viewBox="0 0 220 140" role="img" aria-label="Platform Value Score ${F.num(d.score, 1)} out of 100"><title>Platform Value Score ${F.num(d.score, 1)} out of 100</title><defs><linearGradient id="prsGauge"><stop stop-color="${tok('chart-ff8062')}"/><stop offset=".52" stop-color="${tok('chart-ffc52f')}"/><stop offset="1" stop-color="${tok('chart-5b82f4')}"/></linearGradient></defs><path d="M24 112 A86 86 0 0 1 196 112" fill="none" stroke="${tok('chart-e8edfa')}" stroke-width="18" stroke-linecap="round"/><path d="M24 112 A86 86 0 0 1 196 112" fill="none" stroke="url(#prsGauge)" stroke-width="18" stroke-linecap="round" pathLength="100" stroke-dasharray="${Math.round(d.score || 0)} 100"/><text x="110" y="92" text-anchor="middle" font-size="36" font-weight="800" fill="${tok('chart-142255')}">${d.score == null ? '—' : F.num(d.score, 1)}</text><text x="110" y="111" text-anchor="middle" font-size="10" fill="${tok('chart-6e7d9d')}">out of 100</text></svg><div class="prs-driver">${drivers.map(([n, v]) => `<div class="prs-driver-row"><span>${n}</span><div class="prs-track"><i style="width:${v == null ? 0 : Math.round(v)}%"></i></div><b>${v == null ? '—' : Math.round(v)}</b></div>`).join('')}</div></div></section>`
    + `<section class="prs-panel"><div class="prs-panel-head"><div><h3>Value trend</h3><div class="prs-desc">Platform Value Score, last ${hist.length} completed runs</div></div><span class="prs-mini-label">${esc(F.dateShort(hist[0].run_date))}–${esc(F.dateShort(hist[hist.length - 1].run_date))}</span></div>${hist.length < 2 ? '<p class="record-desc" style="padding:40px 0;text-align:center">Trend appears after the second assessment run.</p>' : lineChart(hist.map(h => F.dateShort(h.run_date)), hist.map(h => h.overall_score), null, 'Platform Value Score from ' + F.num(hist[0].overall_score, 1) + ' to ' + F.num(hist[hist.length - 1].overall_score, 1))}</section></div>`
    + `<div class="prs-grid-mid"><section class="prs-panel"><div class="prs-panel-head"><div><h3>Capability heatmap</h3><div class="prs-desc">Lowest scores first · utilization and score per capability</div></div><button class="prs-view-link" data-view="Element Map">Open Element Map <i class="ic" data-icon="arrow-right" data-size="16" aria-hidden="true"></i></button></div><div class="prs-heatmap-wrap"><table class="prs-heatmap"><thead><tr><th scope="col">Capability</th><th scope="col">Family</th><th scope="col">Licensed</th><th scope="col">Installed</th><th scope="col">Utilization %</th><th scope="col">Score</th><th scope="col">Outcome</th><th scope="col">Band</th></tr></thead><tbody>${heatPage.items.map(c => `<tr class="rowlink" data-cap-open="${c.id}" tabindex="0"><td>${esc(c.name)}</td><td>${esc(famLabel(c.family))}</td><td class="${c.licensed ? 'prs-cell-high' : 'prs-cell-none'}">${c.licensed ? 'Yes' : 'No'}</td><td class="${c.installed ? 'prs-cell-high' : 'prs-cell-low'}">${c.installed ? 'Yes' : 'No'}</td>${cell(c.utilization, 80, S.prop('utilization_threshold'))}${cell(c.score, hi(), lo())}<td>${esc(outStat(c))}</td><td class="prs-status">${esc(BAND[bandOf(c)].label)}</td></tr>`).join('')}</tbody></table></div>${pagerMarkup('reportsHeat', heatPage, 'capabilities')}</section>`
    + `<section class="prs-panel"><div class="prs-panel-head"><div><h3>Top insights</h3><div class="prs-desc">Usage versus outcome, and data quality</div></div><button class="prs-view-link" data-view="Value & Opportunities">View all <i class="ic" data-icon="arrow-right" data-size="16" aria-hidden="true"></i></button></div>${insightPage.items.map(i => `<button class="prs-insight" data-cap-open="${i[3]}"><span class="prs-insight-icon">${i[0]}</span><span><b>${esc(i[1])}</b><small>${esc(i[2])}</small></span></button>`).join('') || '<p class="record-desc">No insights in this run.</p>'}${pagerMarkup('reportsInsights', insightPage, 'insights')}</section></div>`
    + `<div class="prs-grid-bottom"><section class="prs-panel"><div class="prs-panel-head"><div><h3>Licensed vs installed</h3><div class="prs-desc">Licensed capabilities per family, and how many are installed</div></div></div><div class="prs-bars">${famRows.map(r => `<div class="prs-bar-row"><span>${esc(r.label)}</span><div class="prs-track" title="${r.installed} installed of ${r.count}"><i style="width:${r.count ? r.installed / Math.max(1, r.count) * 100 : 0}%"></i></div><b>${r.installed}/${r.count}</b></div>`).join('')}</div><div class="chartlegend"><span><i class="dot" style="background:${tok('chart-557bf0')}"></i>Installed share of the family's capabilities</span></div></section>`
    + `<section class="prs-panel"><div class="prs-panel-head"><div><h3>Top value opportunities</h3><div class="prs-desc">Highest priority = (value + impact) ÷ effort</div></div></div><div class="prs-bars">${topOpps.map(o => `<button class="prs-bar-row" data-opp="${o.number}"><span>${esc(o.capabilityName)}</span><span class="prs-track"><i style="width:${o.priority / pmax * 100}%"></i></span><b>${F.pri(o.priority)}</b></button>`).join('')}</div></section>`
    + `<section class="prs-panel"><div class="prs-panel-head"><div><h3>Recommended roadmap</h3><div class="prs-desc">Built by ${esc(d.roadmap.assessment)}</div></div><button class="prs-view-link" data-view="Roadmap">View roadmap <i class="ic" data-icon="arrow-right" data-size="16" aria-hidden="true"></i></button></div><div class="prs-roadmap">${['now', 'next', 'later'].map((p, i) => `<div class="prs-road-stage"><span class="prs-stage-dot">${i + 1}</span><div><div class="prs-stage-title">${L.phase[p].toUpperCase()} <span class="prs-stage-time">· ${d.roadmap[p].length} ${PL(d.roadmap[p].length, 'item', 'items')}</span></div><ul class="prs-stage-list">${d.roadmap[p].slice(0, 3).map(o => `<li>${esc(o.capabilityName)} — ${esc(o.typeLabel)}</li>`).join('') || '<li>Nothing here</li>'}</ul></div></div>`).join('')}<div class="prs-road-stage"><span class="prs-stage-dot"><i class="ic" data-icon="check" data-size="14" aria-hidden="true"></i></span><div><div class="prs-stage-title">DONE <span class="prs-stage-time">· ${S.opportunities({ state: 'done' }).length} ${PL(S.opportunities({ state: 'done' }).length, 'item', 'items')}</span></div><ul class="prs-stage-list">${S.opportunities({ state: 'done' }).slice(0, 2).map(o => `<li>${esc(o.capabilityName)} — ${esc(o.typeLabel)}</li>`).join('') || '<li>Nothing closed yet</li>'}</ul></div></div></div></section></div></section>`
    + `<div class="section-head"><div><h2>Portfolio &amp; operational charts</h2><p>Impact against effort, outcome progress and assessment health.</p></div></div>`
    + `<div class="reportcharts"><section class="reportchart"><h3>Impact vs effort</h3><div class="desc">Active opportunities grouped by effort (<i class="ic" data-icon="arrow-right" data-size="12" aria-hidden="true"></i>) and value + impact (<i class="ic" data-icon="arrow-up" data-size="12" aria-hidden="true"></i>). Bubble = number of opportunities.</div><div class="bubbleplot">${bubbles}</div><div class="plotfoot"><span>Effort 1 <i class="ic" data-icon="arrow-right" data-size="12" aria-hidden="true"></i> 5</span><span>Value + impact <i class="ic" data-icon="arrow-up" data-size="12" aria-hidden="true"></i> 0–10</span></div><div class="chartlegend"><span><i class="dot" style="background:${tok('chart-262d70')}"></i>Now</span><span><i class="dot" style="background:${tok('chart-304db5')}"></i>Next</span><span><i class="dot" style="background:${tok('chart-a9b9fa')}"></i>Later</span></div></section>`
    + `<section class="reportchart"><h3>Outcome progress</h3><div class="desc">Improvement from baseline towards target, per measured KPI</div>${lineChart(completedRuns().slice(-8).map(r => F.dateShort(r.run_date)), outcomeShareByRun(), null, 'Share of measured outcomes improved or on target per run')}<div class="chartlegend"><span><i class="dot" style="background:${tok('chart-2864e8')}"></i>% of measured outcomes improved or on target, by run</span></div><div class="outcome-bars">${outcomeChartPage.items.map(o => `<button class="outcome-row" data-out="${o.id}"><span title="${esc(o.kpi)}">${esc(o.kpi)}</span><span class="outcome-track"><i class="actual" style="width:${Math.max(0, Math.min(100, o.improvement || 0))}%"></i><i class="variance" style="width:${Math.max(0, 100 - Math.max(0, Math.min(100, o.improvement || 0)))}%"></i></span><b>${F.num(o.improvement, 0)}%</b></button>`).join('')}${pagerMarkup('reportsOutcomes', outcomeChartPage, 'outcomes')}</div><div class="desc" style="margin-top:10px">Direction-aware: for “lower is better” KPIs a fall counts as improvement.</div></section>`
    + `<section class="reportchart operational-wide"><h3>Operational health</h3><div class="desc">Assessment log levels, capability bands and the actions that need attention</div><div class="ops-grid"><div class="ops-subsection"><h4>Log entries <span style="font-weight:500;color:var(--muted)">· last ${logs.length} ${PL(logs.length, 'run', 'runs')}</span></h4><div style="display:flex;gap:18px;align-items:center"><div class="donut" style="width:112px;height:112px;flex:0 0 112px;background:${conic([[tok('chart-304db5'), lv.info], [tok('chart-a9b9fa'), lv.warn], [tok('chart-d74452'), lv.error]])} !important" role="img" aria-label="${lv.info} info, ${lv.warn} ${PL(lv.warn, 'warning', 'warnings')}, ${lv.error} ${PL(lv.error, 'error', 'errors')}"><div class="donutcenter"><b>${lvTotal}</b><span>Entries</span></div></div><div style="font-size:11px;line-height:2.1"><div><i class="dot" style="background:${tok('chart-304db5')}"></i> Info <b>${lv.info}</b></div><div><i class="dot" style="background:${tok('chart-a9b9fa')}"></i> Warning <b>${lv.warn}</b></div><div><i class="dot" style="background:${tok('chart-d74452')}"></i> Error <b>${lv.error}</b></div></div></div></div>`
    + `<div class="ops-subsection"><h4>Capability bands <span style="font-weight:500;color:var(--muted)">· ${bandShown} of ${gridCaps.length} shown</span></h4><div class="heatgrid">${visibleBands.map(c => `<button style="background:${BAND_SOLID[bandOf(c)]}" data-cap-open="${c.id}" title="${esc(c.name)} · ${esc(BAND[bandOf(c)].label)} · score ${F.score(c.score)}" aria-label="${esc(c.name)}, ${esc(BAND[bandOf(c)].label)}"></button>`).join('')}</div>${loadMoreMarkup('reportsBands', bandShown, gridCaps.length, 'capabilities')}<div style="display:flex;justify-content:space-between;color:var(--muted);font-size:11px;margin-top:9px"><span>Dark = strong usage</span><span>Light = low or not measured</span></div></div>`
    + `<div class="ops-subsection"><h4>Action queue <span style="font-weight:500;color:var(--muted)">· ${queue.length} ${PL(queue.length, 'item', 'items')}</span></h4><div class="alertlist">${queue.map(q => `<button class="alertrow" ${q[3]}><span><b>${esc(q[0])}</b><small>${esc(q[1])}</small></span><span class="severity ${q[2] === 'Warning' ? 'warn' : ''}">${q[2]}</span></button>`).join('')}</div></div></div></section></div>`
    + `<div class="report-grid">${reports.map(r => `<article class="report-card"><div class="report-card-heading"><div class="report-icon">${r[0]}</div><div class="report-card-copy"><h3>${esc(r[1])}</h3><p>${esc(r[2])}</p></div></div><div class="mini-chart">${r[5]}<span class="mini-caption">${esc(r[6])}</span></div><div class="report-card-footer"><span class="pill blue">${esc(r[3])}</span><button class="btn" data-export="${esc(r[4])}">Download CSV <i class="ic" data-icon="download" data-size="16" aria-hidden="true"></i></button></div></article>`).join('')}</div>`
    + sectionHead('Recently generated', 'Your exports and the run emails PIVOT sent to the person who started the run and the run email group.', '')
    + `<div class="panel"><div class="table-wrap"><table class="table"><thead><tr><th scope="col">Report</th><th scope="col">Generated</th><th scope="col">By / to</th><th scope="col">Format</th><th scope="col"><span class="sr-only">Action</span></th></tr></thead><tbody>${generatedPage.items.map(g => `<tr><td><b>${esc(g[0])}</b></td><td>${esc(g[1])}</td><td>${esc(g[2])}</td><td>${esc(g[3])}</td><td>${g[4]}</td></tr>`).join('')}</tbody></table></div>${pagerMarkup('reportsGenerated', generatedPage, 'generated reports')}</div>`;
}

/* =====================================================================
   SETTINGS (admin) — the PIVOT system properties
   ===================================================================== */
const SET_TABS = { 'Scoring & priority': ['utilization_threshold', 'low_score_threshold', 'gap.high_usage_threshold', 'priority_now', 'priority_next', 'priority_weight_value', 'priority_weight_impact', 'priority_weight_effort', 'default_days_back', 'slow_capability_seconds'], 'AI features': ['ai_enabled'], 'Data sources': [], 'Access': [], 'Notifications': ['admin_group'], 'Support': ['support_email', 'support_critical_email', 'privacy_email'] };
function settingsView() {
  const s = st.settings, edit = S.can('settings.edit'), props = S.properties(), pend = Object.keys(s.pending).length;
  const row = p => {
    const short = p.name.replace('x_enno_pivot.', ''), val = short in s.pending ? s.pending[short] : p.value, err = s.errors[short], note = s.notes[short];
    const ctl = typeof p.value === 'boolean' ? `<input class="switch" type="checkbox" id="set-${short}" data-prop="${short}" ${val ? 'checked' : ''} ${edit ? '' : 'disabled'} aria-label="${esc(p.label)}">`
      : `<span class="setctl"><input id="set-${short}" data-prop="${short}" type="${typeof p.value === 'number' ? 'number' : 'text'}" value="${esc(val)}" ${edit ? '' : 'disabled'} aria-label="${esc(p.label)}" ${err ? `aria-invalid="true" aria-describedby="err-set-${short}"` : ''}>${p.unit ? `<small>${esc(p.unit)}</small>` : ''}</span>`;
    return `<div class="setting-row"><div><b>${esc(p.label)}</b><p>${esc(p.help)} <span class="muted">(${esc(p.name)})</span></p>${err ? `<span class="fielderr" id="err-set-${short}">${esc(err)}</span>` : ''}${note ? `<span class="formnote">${esc(note)}</span>` : ''}</div>${ctl}</div>`;
  };
  const byTab = SET_TABS[s.tab].map(n => props.find(p => p.name === 'x_enno_pivot.' + n));
  let body = byTab.map(row).join('');
  if (s.tab === 'Scoring & priority') body = (S.engineAvailable() ? `<div class="setting-row"><div><b>Weekly schedule</b><p>Scheduled job "PIVOT weekly assessment" runs every Sunday at 02:00. Changed in the instance, not here.</p></div><span class="pill blue">Sunday 02:00</span></div>` : `<div class="setting-row"><div><b>Weekly schedule</b><p>Scheduled job "PIVOT weekly assessment" (Sunday 02:00) is installed with the assessment engine in Sprint 4.</p></div><span class="pill warn">Not installed yet</span></div>`) + body;
  if (s.tab === 'Data sources') { const all = S.capabilities({ view: 'all' }); body = [['Subscriptions', 'subscription', 'License entitlements and allocations in the instance.'], ['Store apps', 'store_app', 'Installed applications from the ServiceNow Store.'], ['Plugins', 'plugin', 'Active plugins.']].map(([t, k, h]) => `<div class="setting-row"><div><b>${t}</b><p>${h}</p></div><span class="pill">${all.filter(c => c.source === k).length} found</span></div>`).join('') + `<div class="setting-row"><div><b>Instance</b><p>PIVOT runs inside ${esc(DATA.instance.name)} and only reads tables in the instance. It never writes outside scope x_enno_pivot.</p></div><span class="pill blue">${esc(DATA.instance.name)}</span></div><div class="setting-row"><div><b>Data leaving the instance</b><p>None. There are no outbound integrations; AI features use Now Assist inside the instance.</p></div><span class="pill blue">None</span></div>`; }
  if (s.tab === 'Access') {
    const acts = [['Read dashboard and records', 'all'], ['Accept, reject, assign, close opportunities', 'opportunity.work'], ['Change value / impact / effort', 'opportunity.work'], ['Reorder the roadmap', 'roadmap.reorder'], ['Create outcomes; edit own outcomes', 'outcome.create'], ['Change a locked baseline', 'outcome.baseline'], ['Measurement settings and family mapping', 'capability.edit'], ['Run Now and properties', 'settings.edit']];
    const allowed = (r, a) => a === 'all' ? true : a === 'opportunity.work' || a === 'roadmap.reorder' ? (r === 'analyst' || r === 'admin') : a === 'outcome.create' ? (r === 'business_owner' || r === 'admin') : r === 'admin';
    body = `<div class="table-wrap"><table class="table"><thead><tr><th scope="col">What</th>${Object.keys(L.role).map(r => `<th scope="col">${L.role[r]}</th>`).join('')}</tr></thead><tbody>${acts.map(([t, a]) => `<tr><td>${t}</td>${Object.keys(L.role).map(r => `<td>${allowed(r, a) ? '<i class="ic" data-icon="check" data-size="14" aria-hidden="true"></i><span class="sr-only">Allowed</span>' : '<i class="ic" data-icon="x" data-size="14" aria-hidden="true"></i><span class="sr-only">Not allowed</span>'}</td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="setting-row"><div><b>Preview as</b><p>Switch role to check what each user group sees. Your real PIVOT roles (x_enno_pivot.viewer, analyst, business_owner, admin) still decide what the server lets you change. Users without a PIVOT role see nothing.</p></div><select id="roleSelect" aria-label="Preview as role">${S.previewRoles().map(r => `<option value="${r}" ${S.role() === r ? 'selected' : ''}>${L.role[r]}</option>`).join('')}</select></div>`;
  }
  if (s.tab === 'Notifications') body += `<div class="setting-row"><div><b>PIVOT run complete</b><p>Sent after every successful run with the score and the number of new opportunities.</p></div><span class="pill blue">Always sent</span></div><div class="setting-row"><div><b>PIVOT run failed</b><p>Sent when a run stops with an error, with a link to its log.</p></div><span class="pill blue">Always sent</span></div>`;
  if (s.tab === 'AI features') {
    const t = s.aiTest, u = AI.usage();
    body += `<div class="setting-row"><div><b>AI provider</b><p>${S.aiAvailable() ? 'Generative AI Controller is installed. PIVOT uses the provider approved in it (Now LLM Service by default). Test sends one short prompt.' : 'AI is not set up on this instance: Generative AI Controller is not installed.'}</p>${t && !t.busy ? `<span class="${t.ok ? 'formnote' : 'fielderr'}" role="status">${esc(t.ok ? t.note + ' Answer: ' + t.response : t.error)}</span>` : ''}</div>${edit && S.aiAvailable() ? `<button class="btn" data-action="aiTest" ${t && t.busy ? 'disabled' : ''}>${t && t.busy ? 'Testing…' : 'Test AI'}</button>` : `<span class="pill ${S.aiAvailable() ? 'blue' : 'warn'}">${S.aiAvailable() ? 'Installed' : 'Not set up'}</span>`}</div>`;
    if (u && u.ok) body += `<div class="setting-row"><div><b>AI usage, last ${u.days} days</b><p>Every AI answer and what people did with it. Accept rate = accepted or edited ÷ (accepted + edited + rejected). Full list: PIVOT › AI usage.</p>${u.skills.length ? `<div class="table-wrap"><table class="table"><thead><tr><th scope="col">Skill</th><th scope="col">Shown</th><th scope="col">Accepted</th><th scope="col">Edited</th><th scope="col">Rejected</th><th scope="col">Failed</th><th scope="col">Accept rate</th></tr></thead><tbody>${u.skills.map(r => `<tr><td>${esc(r.label)}</td><td>${r.total}</td><td>${r.accepted}</td><td>${r.edited}</td><td>${r.rejected}</td><td>${r.failed}</td><td>${r.acceptRate == null ? '—' : r.acceptRate + '%'}</td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">No AI use yet.</p>'}</div></div>`;
  }
  const hasProps = SET_TABS[s.tab].length > 0;
  return heading('PIVOT / ADMINISTRATION', 'Settings', 'PIVOT system properties. Threshold changes apply from the next assessment run; priority limits re-sort the roadmap straight away.', hasProps && edit ? `<button class="btn" data-action="discardSettings" ${pend ? '' : 'disabled'}>Discard changes</button><button class="btn primary" data-action="saveSettings" ${pend ? '' : 'disabled'}>Save settings${pend ? ' (' + pend + ')' : ''}</button>` : '')
    + `<div class="settings-layout"><nav class="settings-nav" aria-label="Settings sections">${Object.keys(SET_TABS).map(t => `<button class="${s.tab === t ? 'active' : ''}" data-settingtab="${t}" aria-current="${s.tab === t}">${t}</button>`).join('')}</nav><section class="panel"><div class="panelhead"><div><h3>${esc(s.tab)}</h3><div class="paneldesc">${edit ? (hasProps ? 'Change values, then Save. Invalid values are refused with a message.' : 'Read-only information.') : esc(why('settings.edit'))}</div></div><span class="pill blue">${hasProps ? 'System properties' : 'Information'}</span></div>${body}</section></div>`;
}

/* =====================================================================
   HELP & SUPPORT
   ===================================================================== */
function helpView() {
  return heading('PIVOT / SUPPORT', 'Help &amp; Support', 'How to read PIVOT and what each role does with it.', `<button class="btn" data-action="rules">How scores work</button>${gated('ai.use', '<button class="btn primary" data-action="ask">Ask PIVOT</button>')}`)
    + `<div class="help-layout"><article class="help-card"><div class="report-icon"><i class="ic" data-icon="compass" data-size="22" aria-hidden="true"></i></div><h3>Getting started</h3><p>Start on the Dashboard: the Platform Value Score, outcomes and the Now column. Then open the records behind them.</p><button class="help-link" data-view="Dashboard">Open Dashboard <i class="ic" data-icon="arrow-right" data-size="16" aria-hidden="true"></i></button></article><article class="help-card"><div class="report-icon"><i class="ic" data-icon="grid-3x3" data-size="22" aria-hidden="true"></i></div><h3>Reading the Element Map</h3><p>Columns are product families; colour is the usage band. Hatched tiles are licensed but not installed, or not measured. The tag shows the roadmap column of the top opportunity.</p><button class="help-link" data-view="Element Map">Open Element Map <i class="ic" data-icon="arrow-right" data-size="16" aria-hidden="true"></i></button></article><article class="help-card"><div class="report-icon"><i class="ic" data-icon="clipboard-check" data-size="22" aria-hidden="true"></i></div><h3>Assessments</h3><p>Every Sunday at 02:00, or with Run Now (admin), PIVOT runs 10 steps and logs each one. Open a run to see warnings and errors.</p><button class="help-link" data-view="Assessments">Review assessments <i class="ic" data-icon="arrow-right" data-size="16" aria-hidden="true"></i></button></article><article class="help-card"><div class="report-icon"><i class="ic" data-icon="lightbulb" data-size="22" aria-hidden="true"></i></div><h3>Working opportunities</h3><p>Analysts accept, reject with a reason, assign and close opportunities, and can change value, impact and effort. Business owners keep their outcomes up to date.</p><button class="help-link" data-view="Value & Opportunities">Open Value &amp; Opportunities <i class="ic" data-icon="arrow-right" data-size="16" aria-hidden="true"></i></button></article></div>`
    + sectionHead('Guides', 'PIVOT ' + esc(S.appVersion ? S.appVersion() : '') + ' – the guides match this version.')
    + `<div class="subnav"><a class="btn" href="x_enno_pivot_user_guide.do" target="_blank" rel="noopener">User guide <i class="ic" data-icon="external-link" data-size="14" aria-hidden="true"></i></a>${isAdmin() ? '<a class="btn" href="x_enno_pivot_admin_guide.do" target="_blank" rel="noopener">Admin guide <i class="ic" data-icon="external-link" data-size="14" aria-hidden="true"></i></a>' : ''}</div>`
    + sectionHead('Frequently asked questions', 'Short answers to common questions.')
    + `<div class="panel">${[
      ['Why is a capability hatched?', 'It is licensed but not installed (score 0), or it has no measure table or target (Not measured). Open the capability to see which.'],
      ['Does Not measured mean zero?', 'No. A Not measured capability stays empty and is left out of the Platform Value Score. Only licensed-but-not-installed counts as 0.'],
      ['How is priority calculated?', 'Priority = (value + business impact) ÷ effort. Now at ' + S.prop('priority_now') + ' or more, Next from ' + S.prop('priority_next') + ', Later below ' + S.prop('priority_next') + '. Analysts can change the three numbers.'],
      ['Why can I not change a baseline?', 'The baseline is locked after the first measurement so improvement stays honest. Admins can change it; the change is audited.'],
      ['Will a rejected opportunity come back?', 'No. Rejected and done opportunities are never reopened by later runs. That is why a rejection needs a reason.'],
      ['What do the AI features do?', 'They explain findings, write a briefing for each run, suggest scores, owners and action plans, and answer questions in Help & Support › Ask PIVOT. Every AI text is labelled, numbers are checked against the records, nothing changes until you confirm, and admins can switch them off in Settings.'],
      ['Does any data leave the instance?', 'No. PIVOT reads tables in the instance and writes only to its own scope.']
    ].map((x, i) => `<details class="faq" name="pivot-faq" ${i === 0 ? 'open' : ''}><summary>${esc(x[0])}</summary><p>${esc(x[1])}</p></details>`).join('')}</div>`;
}

/* =====================================================================
   CONTACT SUPPORT and PRIVACY POLICY (certification: Contact Support module, privacy policy)
   ===================================================================== */
const SUPPORT_TOPICS = [
  ['assessment', 'clipboard-check', 'Assessments &amp; scores', 'Runs, scores, Not measured or unexpected counts'],
  ['discovery', 'scan-search', 'Discovery &amp; capabilities', 'Missing apps, plugins, licences or families'],
  ['access', 'shield-check', 'Roles &amp; access', 'Permissions, PIVOT roles, sign-in'],
  ['documentation', 'file-text', 'Documentation', 'User and admin guides, best practices']
];
const SUPPORT_TYPES = [['', 'Select issue type'], ['assessment', 'Assessments & scores'], ['discovery', 'Discovery & capabilities'], ['access', 'Roles & access'], ['documentation', 'Documentation'], ['other', 'Other']];
const SUPPORT_PRIORITIES = [['', 'Select priority'], ['critical', 'Critical – production outage'], ['high', 'High – a feature does not work'], ['medium', 'Medium – something looks wrong'], ['low', 'Low – question or request']];
const SUPPORT_EXT = ['jpg', 'jpeg', 'png', 'pdf', 'log', 'txt', 'csv', 'zip'], SUPPORT_MAX_FILES = 3, SUPPORT_MAX_BYTES = 5 * 1024 * 1024;
const supportState = () => {
  if (!st.support) { const u = S.user(); st.support = { draft: { full_name: u.name || '', email: u.email || '', issue_type: '', priority: '', subject: '', description: '' }, files: [], errors: {}, busy: false, sent: null }; }
  return st.support;
};
const fileSize = b => b < 1024 ? b + ' B' : b < 1048576 ? Math.round(b / 1024) + ' KB' : (Math.round(b / 104857.6) / 10) + ' MB';
function mailLink(addr) { return `<a class="sup-mail" href="mailto:${esc(addr)}">${esc(addr)}</a>`; }

function contactView() {
  const s = supportState(), d = s.draft, e = s.errors, crit = S.prop('support_critical_email') || 'appsupport@enablenow.com', main = S.prop('support_email') || 'contact@enablenow.com';
  const hero = `<section class="sup-hero"><div class="sup-hero-in"><div class="sup-brand"><span class="brandmark" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>PIVOT</div><div class="eyebrow">PIVOT / SUPPORT</div><h1 class="h1">Contact Support</h1><p>Our dedicated team is here to help with any PIVOT question – assessments, scores, discovery or access. Get expert assistance within hours, not days.</p>
    <div class="sup-stats"><div><b>&lt;2h</b><span>Avg Response Time</span></div><div><b>98%</b><span>Satisfaction Rate</span></div><div><b>24/7</b><span>Enterprise Support</span></div></div></div></section>`;
  const topics = sectionHead('Support Topics', 'Pick a topic to fill in the issue type.') + `<div class="sup-topics">${SUPPORT_TOPICS.map(([k, ic, t, p]) => `<button type="button" class="sup-topic ${d.issue_type === k ? 'active' : ''}" data-support-topic="${k}" aria-pressed="${d.issue_type === k}"><span class="sup-ico"><i class="ic" data-icon="${ic}" data-size="18" aria-hidden="true"></i></span><b>${t}</b><small>${p}</small></button>`).join('')}</div>`;
  let form;
  if (s.sent) form = `<section class="sup-form sup-done" aria-live="polite"><div class="sup-formhead"><i class="ic" data-icon="circle-check" data-size="18" aria-hidden="true"></i> Request sent</div><div class="sup-formbody"><h3>${esc(s.sent.number)}</h3><p>${esc(s.sent.note)}</p><p class="muted">Sent to ${esc(s.sent.sentTo)}. A copy is kept in PIVOT${isAdmin() ? ' (PIVOT › Support Requests)' : ''}.</p><button type="button" class="btn primary" data-action="supportAgain">Send another request</button></div></section>`;
  else {
    const fe = n => e[n] ? `aria-invalid="true" aria-describedby="err-${n}"` : '';
    const sel = (n, opts) => `<select name="${n}" id="f-${n}" ${fe(n)} ${s.busy ? 'disabled' : ''}>${opts.map(([v, t]) => `<option value="${v}" ${d[n] === v ? 'selected' : ''} ${v === '' ? 'disabled' : ''}>${esc(t)}</option>`).join('')}</select>`;
    const inp = (n, ph, type) => `<input name="${n}" id="f-${n}" type="${type || 'text'}" value="${esc(d[n])}" placeholder="${esc(ph)}" ${fe(n)} ${s.busy ? 'disabled' : ''} ${n === 'email' ? 'autocomplete="email"' : n === 'full_name' ? 'autocomplete="name"' : ''}>`;
    const lab = (n, t, ctl, wide) => `<label class="field ${wide ? 'wide' : ''}"><span>${t} <span class="req" aria-hidden="true">*</span></span>${ctl}${fieldErr(e, n)}</label>`;
    const total = s.files.reduce((a, f) => a + f.size, 0);
    form = `<form class="sup-form" id="supportForm" novalidate aria-labelledby="supFormTitle"><div class="sup-formhead" id="supFormTitle"><span class="sup-ico light"><i class="ic" data-icon="headset" data-size="16" aria-hidden="true"></i></span> Submit a Support Request</div><div class="sup-formbody"><div class="sup-grid">
      ${lab('full_name', 'Full Name', inp('full_name', 'Your full name'))}${lab('email', 'Email Address', inp('email', 'name@company.com', 'email'))}
      ${lab('issue_type', 'Issue Type', sel('issue_type', SUPPORT_TYPES))}${lab('priority', 'Priority Level', sel('priority', SUPPORT_PRIORITIES))}
      ${lab('subject', 'Subject', inp('subject', 'Brief description of your issue'), true)}
      ${lab('description', 'Detailed Description', `<textarea name="description" id="f-description" rows="6" ${fe('description')} ${s.busy ? 'disabled' : ''} placeholder="Please provide as much detail as possible, including error messages, the PVA / PVO number, steps to reproduce, and expected vs actual behaviour…">${esc(d.description)}</textarea>`, true)}
      <div class="field wide"><span>Attachments <span class="muted">(Optional)</span></span><input type="file" id="supportFiles" class="sr-only" multiple accept=".jpg,.jpeg,.png,.pdf,.log,.txt,.csv,.zip" ${s.busy || s.files.length >= SUPPORT_MAX_FILES ? 'disabled' : ''} ${fe('attachments')}><label class="sup-drop" for="supportFiles"><i class="ic" data-icon="upload" data-size="16" aria-hidden="true"></i> Click to upload screenshots, logs or documents</label>
        <small class="fieldhelp">Supported formats: JPG, PNG, PDF, LOG, TXT, CSV, ZIP · up to ${SUPPORT_MAX_FILES} files, 5 MB in total${s.files.length ? ' · ' + fileSize(total) + ' chosen' : ''}</small>${fieldErr(e, 'attachments')}
        ${s.files.length ? `<ul class="sup-files">${s.files.map((f, i) => `<li><i class="ic" data-icon="paperclip" data-size="14" aria-hidden="true"></i><span>${esc(f.name)}</span><small>${fileSize(f.size)}</small><button type="button" class="iconbtn" data-support-remove="${i}" aria-label="Remove ${esc(f.name)}" ${s.busy ? 'disabled' : ''}><i class="ic" data-icon="x" data-size="14" aria-hidden="true"></i></button></li>`).join('')}</ul>` : ''}</div>
      </div><button type="submit" class="btn primary sup-submit" ${s.busy ? 'disabled' : ''}>${s.busy ? 'Sending…' : 'Submit Support Request <i class="ic" data-icon="arrow-right" data-size="16" aria-hidden="true"></i>'}</button></div></form>`;
  }
  const side = `<aside class="sup-side"><section class="sup-card navy"><span class="sup-ico light"><i class="ic" data-icon="clock" data-size="18" aria-hidden="true"></i></span><h3>Expected Response Time</h3><p>Our support team typically responds to tickets within 2 hours during business hours.</p><small><i class="ic" data-icon="circle-check" data-size="14" aria-hidden="true"></i> Enterprise Priority Support</small></section>
    <section class="sup-card alert"><h3><i class="ic" data-icon="circle-alert" data-size="16" aria-hidden="true"></i> Critical Issue?</h3><p>For production outages or critical failures affecting your PIVOT assessments.</p><p class="sup-mailrow"><i class="ic" data-icon="mail" data-size="14" aria-hidden="true"></i> ${mailLink(crit)}</p></section>
    <section class="sup-card"><h3><i class="ic" data-icon="mail" data-size="16" aria-hidden="true"></i> Prefer email?</h3><p>Write to ${mailLink(main)}. Include the PIVOT version (${esc(S.appVersion ? S.appVersion() : '')}) and the PVA or PVO number.</p><button type="button" class="linkbtn sup-privacy" data-view="Privacy Policy">How we handle your data <i class="ic" data-icon="arrow-right" data-size="14" aria-hidden="true"></i></button></section></aside>`;
  return `<div class="sup-page">${hero}${topics}<div class="sup-layout">${form}${side}</div></div>`;
}

function readSupportFiles(list) {
  const s = supportState(); s.errors = Object.assign({}, s.errors); delete s.errors.attachments;
  const files = Array.from(list || []);
  const add = files.slice(0, Math.max(0, SUPPORT_MAX_FILES - s.files.length));
  if (files.length > add.length) s.errors.attachments = 'Attach up to ' + SUPPORT_MAX_FILES + ' files.';
  const bad = add.find(f => SUPPORT_EXT.indexOf(String(f.name.split('.').pop()).toLowerCase()) < 0 || f.name.indexOf('.') < 0);
  if (bad) { s.errors.attachments = '"' + bad.name + '" is not an allowed file type. Use JPG, PNG, PDF, LOG, TXT, CSV or ZIP.'; render(true); return; }
  const total = s.files.concat(add).reduce((a, f) => a + f.size, 0);
  if (total > SUPPORT_MAX_BYTES) { s.errors.attachments = 'Attachments are larger than 5 MB in total.'; render(true); return; }
  Promise.all(add.map(f => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok({ name: f.name, type: f.type || 'application/octet-stream', size: f.size, data: String(r.result).split(',')[1] || '' }); r.onerror = () => no(r.error); r.readAsDataURL(f); })))
    .then(read => { s.files = s.files.concat(read); render(true); const dz = document.querySelector('.sup-drop'); if (dz) dz.focus(); })
    .catch(() => { s.errors.attachments = 'A file could not be read. Try again.'; render(true); });
}
function supportCheck(d, files) {
  const e = {};
  if (!String(d.full_name || '').trim()) e.full_name = 'Enter your full name.';
  if (!String(d.email || '').trim()) e.email = 'Enter your email address.';
  else if (!/^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[A-Za-z]{2,}$/.test(String(d.email).trim())) e.email = 'Enter a valid email address, for example name@company.com.';
  if (!d.issue_type) e.issue_type = 'Choose an issue type.';
  if (!d.priority) e.priority = 'Choose a priority level.';
  if (!String(d.subject || '').trim()) e.subject = 'Enter a short subject.';
  if (String(d.description || '').trim().length < 20) e.description = 'Describe the issue in at least 20 characters.';
  return e;
}
function submitSupport() {
  const s = supportState(); if (s.busy) return;
  s.errors = supportCheck(s.draft, s.files);
  if (Object.keys(s.errors).length) { render(true); const f = document.querySelector('#supportForm [aria-invalid="true"]'); if (f) f.focus(); notify('Check the highlighted fields.', 'error'); return; }
  s.busy = true; render(true);
  S.supportRequest(Object.assign({}, s.draft, { attachments: s.files.map(f => ({ name: f.name, type: f.type, data: f.data })) })).then(r => {
    s.busy = false;
    if (r.ok) { s.sent = { number: r.number, note: r.note, sentTo: r.sentTo }; s.files = []; s.errors = {}; const u = S.user(); s.draft = { full_name: s.draft.full_name || u.name || '', email: s.draft.email, issue_type: '', priority: '', subject: '', description: '' }; notify(r.note); }
    else { s.errors = r.errors || {}; if (r.error) notify(r.error, 'error'); else notify('Check the highlighted fields.', 'error'); }
    render(true);
    const f = document.querySelector('#supportForm [aria-invalid="true"]') || document.querySelector('.sup-done h3'); if (f) { if (!f.hasAttribute('tabindex') && f.tagName === 'H3') f.setAttribute('tabindex', '-1'); f.focus(); }
  });
}

const PRIVACY_SECTIONS = [
  ['pp-intro', 'Introduction', 'shield'],
  ['pp-collect', 'Data We Collect', 'database'],
  ['pp-use', 'How We Use Your Data', 'eye'],
  ['pp-security', 'Data Security', 'lock'],
  ['pp-retention', 'Data Retention', 'clock'],
  ['pp-incident', 'Security Incident Response', 'circle-alert'],
  ['pp-contact', 'Contact Us', 'mail']
];
const PRIVACY_VERSION = '1.0', PRIVACY_DATE = '7 December 2026';
function privacyView() {
  const email = S.prop('privacy_email') || 'contact@enablenow.com', support = S.prop('support_email') || 'contact@enablenow.com', active = st.privacy || 'pp-intro';
  const h2 = (id, t, ic) => `<h2 id="${id}-h"><span class="pp-ico" aria-hidden="true"><i class="ic" data-icon="${ic}" data-size="16" aria-hidden="true"></i></span>${t}</h2>`;
  const item = (t, p) => `<h3>${t}</h3><p>${p}</p>`;
  const sec = (i, body) => { const [id, t, ic] = PRIVACY_SECTIONS[i]; return `<section class="pp-sec ${id === 'pp-contact' ? 'pp-contactbox' : ''}" id="${id}" aria-labelledby="${id}-h">${h2(id, t, ic)}${body}</section>`; };
  return `<article class="pp-page"><header class="pp-head"><button type="button" class="pp-back" data-view="Dashboard"><i class="ic" data-icon="arrow-left" data-size="14" aria-hidden="true"></i> Back to Dashboard</button><div class="eyebrow">PIVOT / SUPPORT</div><h1 class="h1">Privacy Policy</h1><p>This document describes how PIVOT handles data collected in the course of measuring the value of your ServiceNow platform. We are committed to transparency, data minimization, and the security of your information.</p></header>
  <div class="pp-body"><nav class="pp-toc" aria-label="Privacy Policy contents"><div class="pp-toclabel">CONTENTS</div>${PRIVACY_SECTIONS.map(([id, t]) => `<button type="button" data-toc="${id}" class="${active === id ? 'active' : ''}" ${active === id ? 'aria-current="true"' : ''}>${t}</button>`).join('')}</nav>
  <div class="pp-content">
  ${sec(0, `<p>EnableNow is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use PIVOT (Platform Value Navigator), our ServiceNow application that shows how much value your organization gets from the ServiceNow products it owns.</p><p>This policy applies to all users of PIVOT, including PIVOT admins, analysts, business owners, viewers, and any personnel granted access to the application within your organization.</p><p>By using PIVOT, you agree to the collection and use of information in accordance with this policy.</p>`)}
  ${sec(1, `<p>PIVOT runs entirely inside your ServiceNow instance. It collects the following categories of information in connection with your use of PIVOT.</p>${item('Account &amp; Role Data', 'Name, user ID, email address and PIVOT role, read from your ServiceNow user record. PIVOT does not store passwords; sign-in is handled by your ServiceNow instance.')}${item('Platform Inventory &amp; Usage Counts', 'Licences, installed Store applications and plugins, and record counts per capability (for example, the number of incidents created in the last 90 days). PIVOT stores counts, scores and dates, not the content of the records it counts.')}${item('Work Recorded in PIVOT', 'Opportunities, roadmap order, business outcomes, notes and decisions you enter, with who made each change and when.')}${item('Support Requests', 'When you contact support: your name, email address, the details you enter and any files you attach.')}${item('AI Features (Optional)', 'If your admins switch on the AI features (Now Assist), the question or record facts sent to the AI and whether the answer was accepted are kept in the PIVOT AI Log. AI requests go through your instance\'s Generative AI Controller and its approved provider.')}`)}
  ${sec(2, `${item('Service Delivery', 'To run assessments, show scores, opportunities and the roadmap, send run emails to PIVOT admins, and control what each role can see and change.')}${item('Support', 'To answer your support requests. A request is stored in your instance and emailed to EnableNow support at ' + mailLink(support) + '. Nothing else leaves your instance with it.')}${item('Platform Improvement', 'To improve PIVOT using feedback and support requests you choose to send us. PIVOT does not send usage telemetry from your instance to EnableNow.')}`)}
  ${sec(3, `${item('Encryption in Transit &amp; at Rest', 'All PIVOT data stays in your ServiceNow instance. Data between your browser and the instance is encrypted using TLS 1.2 or higher, and data at rest is protected by the encryption of your ServiceNow instance. PIVOT has no external servers or databases.')}${item('Access Controls', 'Role-based access controls (RBAC) – PIVOT viewer, analyst, business owner and admin – restrict what each user can read and change; every PIVOT table is protected by access control rules. Administrative functions are limited to PIVOT admins. Multi-factor authentication (MFA) and single sign-on follow your instance\'s settings.')}${item('Audit', 'Changes to assessments, opportunities and business outcomes are recorded in the instance\'s audit history.')}`)}
  ${sec(4, `<p>PIVOT keeps assessment history, opportunities, outcomes, the AI Log and support requests in your instance until a PIVOT admin deletes them or the application is uninstalled. Support emails received by EnableNow are kept only as long as needed to resolve the request.</p>`)}
  ${sec(5, `<p>In the event of a security incident affecting your data, EnableNow will:</p><ol class="pp-list"><li>Contain and investigate the incident promptly upon discovery.</li><li>Notify affected customers within 72 hours of confirming a breach that poses a risk to personal data.</li><li>Provide a detailed incident report including the nature of the breach, data categories affected, likely consequences, and remediation steps taken.</li></ol><p>To report a security concern, contact: ${mailLink(email)}</p>`)}
  ${sec(6, `<p>If you have questions, concerns, or requests related to this Privacy Policy or the handling of your data, please contact our team. You can also visit our <button type="button" class="linkbtn" data-view="Contact Support">Contact Support</button> page to submit an inquiry or find additional ways to reach us.</p><div class="pp-mailcard"><span>GENERAL PRIVACY</span>${mailLink(email)}</div>`)}
  <footer class="pp-foot"><span>Policy version ${PRIVACY_VERSION} · Effective ${PRIVACY_DATE}</span><button type="button" class="linkbtn" data-action="privacyTop"><i class="ic" data-icon="arrow-up" data-size="14" aria-hidden="true"></i> Back to top</button></footer>
  </div></div></article>`;
}
function privacySpy() {
  if (st.view !== 'Privacy Policy') return;
  if (st.privacyClick && Date.now() - st.privacyClick < 1200) return; // a TOC click sets the active item itself
  let cur = PRIVACY_SECTIONS[0][0];
  PRIVACY_SECTIONS.forEach(([id]) => { const el = $(id); if (el && el.getBoundingClientRect().top < 160) cur = id; });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = PRIVACY_SECTIONS[PRIVACY_SECTIONS.length - 1][0];
  if (cur === st.privacy) return; st.privacy = cur;
  document.querySelectorAll('.pp-toc [data-toc]').forEach(b => { const on = b.dataset.toc === cur; b.classList.toggle('active', on); if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
}
window.addEventListener('scroll', privacySpy, { passive: true });
// S263: marks the page as scrolled so the sticky top bar can cover the content passing behind it
const markScrolled = () => document.documentElement.classList.toggle('pv-scrolled', window.scrollY > 0);
window.addEventListener('scroll', markScrolled, { passive: true }); markScrolled();

/* =====================================================================
   TOP BAR — notifications, avatar menu with "Preview as"
   ===================================================================== */
function notifications() {
  const n = [], a = S.latest(), run = S.running(), dash = S.dashboard();
  if (run) n.push({ k: 'run-' + run.number + '-' + run.log.length, sym: '<i class="ic" data-icon="loader-circle" data-size="16" aria-hidden="true"></i>', cls: 'roadmap', t: run.number + ' is running', p: 'Step ' + Math.max(...run.log.map(l => l.step)) + ' of 10 · ' + run.log[run.log.length - 1].message, time: 'now · Assessments', go: `data-asm="${esc(run.number)}"` });
  n.push({ k: 'done-' + a.number, sym: '<i class="ic" data-icon="circle-check" data-size="16" aria-hidden="true"></i>', cls: 'outcome', t: 'PIVOT run complete · ' + a.number, p: 'Platform Value Score ' + F.num(a.overall_score, 1) + (a.previousScore != null ? ' (' + sign(a.overall_score - a.previousScore) + ')' : '') + '. ' + a.opportunities + ' ' + PL(a.opportunities, 'opportunity', 'opportunities') + ' raised or updated.', time: F.rel(a.run_date + (a.duration || 0)) + ' · Assessments', go: `data-asm="${esc(a.number)}"` });
  S.capabilities({ view: 'active' }).filter(c => c.stale).forEach(c => n.push({ k: 'stale-' + c.id, sym: '<i class="ic" data-icon="triangle-alert" data-size="16" aria-hidden="true"></i>', cls: 'evidence', t: 'Stale source data · ' + c.name, p: c.staleNote + '. Its score may be out of date.', time: F.rel(a.run_date) + ' · Capability', go: `data-cap-open="${c.id}"` }));
  const below = dash.outcomes.filter(o => o.status === 'below_target'); if (below.length) n.push({ k: 'below-' + a.number, sym: '<i class="ic" data-icon="flag" data-size="16" aria-hidden="true"></i>', cls: 'outcome', t: below.length + ' ' + PL(below.length, 'outcome', 'outcomes') + ' below target', p: below.map(o => o.kpi).join('; '), time: F.rel(a.run_date) + ' · Outcomes', go: 'data-view="Value & Opportunities"' });
  if (isAdmin() && dash.needsMapping) n.push({ k: 'map-' + dash.needsMapping, sym: '<i class="ic" data-icon="tags" data-size="16" aria-hidden="true"></i>', cls: 'roadmap', t: dash.needsMapping + ' ' + PL(dash.needsMapping, 'capability', 'capabilities') + ' need a product family', p: 'Map them so they appear in family reports.', time: 'Admin', go: 'data-action="needsMapping"' });
  return n;
}
function renderTopbar() {
  const list = notifications(), unread = list.filter(x => !st.read.has(x.k)).length;
  const dr = $('notificationDrawer'); if (!dr) return;
  dr.querySelector('.drawer-summary').innerHTML = `<span class="drawer-live-dot"></span><span><b>${unread ? unread + ' item' + (unread > 1 ? 's' : '') + ' need attention' : 'All caught up'}</b><small>From ${esc(S.latest().number)} and live runs</small></span><button type="button" class="mark-read" id="markNotificationsRead" ${unread ? '' : 'disabled'}>Mark read</button>`;
  dr.querySelector('.notification-list').innerHTML = list.map(x => `<button class="notification-item ${st.read.has(x.k) ? '' : 'unread'}" ${x.go} data-note="${esc(x.k)}"><span class="notification-symbol ${x.cls}">${x.sym}</span><span><span class="notification-title">${esc(x.t)}</span><p>${esc(x.p)}</p><time>${esc(x.time)}</time></span>${st.read.has(x.k) ? '' : '<span class="unread-dot"></span>'}</button>`).join('');
  $('notificationTrigger').querySelector('.notification-dot').classList.toggle('is-hidden', !unread);
  $('notificationTrigger').setAttribute('aria-label', 'Notifications, ' + unread + ' unread');
  const at = $('assistantTrigger'); if (at) { at.hidden = !S.aiAvailable(); const okAi = S.can('ai.use'); at.disabled = !okAi; at.title = okAi ? 'Ask PIVOT (AI assistant)' : why('ai.use'); }
  const u = S.user(), av = document.querySelector('.profile-trigger'); av.textContent = u.initials; av.title = u.name + ' · ' + L.role[S.role()];
  $('roleChip').innerHTML = `Preview as <b>${esc(L.role[S.role()])}</b> <i class="ic" data-icon="chevron-down" data-size="14" aria-hidden="true"></i>`; $('roleChip').hidden = S.previewRoles().length < 2;
  document.querySelectorAll('.navbtn[data-view="Settings"]').forEach(b => { b.hidden = !S.can('settings.view'); });
}
/* Header panels (notifications, profile menu) open in a shared tray that starts directly under the
   top bar, right-aligned to the button that opened them. The tray floats over the page (the page is
   not pushed down) but never over the top bar itself. The panel's height is limited to the space left
   in the window, and longer content scrolls inside it. One shared function places every panel. */
let panelAnchor = null;
function openPanel(panel, trigger) {
  const tray = $('panelTray'); if (!tray || !panel) return;
  if (modal && modal.anchored && modal.el !== panel) closeModal(true);
  if (panel.parentNode !== tray) tray.appendChild(panel);
  panel.dataset.anchor = trigger && trigger.id ? trigger.id : '';
  panel.dataset.reveal = '1';
  placePanels();
}
/* Keep a newly opened panel in view: on phones the stacked menu bar is sticky at the top of the
   page, so scroll the panel out from under it (and never under the screen edge). */
function revealPanel(p) {
  const sb = document.querySelector('.sidebar'); let top = 8;
  if (sb) { const r = sb.getBoundingClientRect(), pos = getComputedStyle(sb).position; if ((pos === 'sticky' || pos === 'fixed') && r.width >= window.innerWidth * 0.8 && r.top <= 0 + 1) top += r.bottom; }
  const pr = p.getBoundingClientRect();
  if (pr.top < top) { p.style.scrollMarginTop = Math.round(top) + 'px'; p.scrollIntoView({ block: 'start' }); }
}
function placePanels() {
  const tray = $('panelTray'); if (!tray) return;
  // S262: a plain loop – the UI page loads Prototype.js, whose Array.prototype.find fails on an HTMLCollection (it broke the profile menu, notifications and Ask PIVOT panels)
  let p = null; for (let i = 0; i < tray.children.length && !p; i++) if (!tray.children[i].hidden) p = tray.children[i];
  tray.classList.toggle('is-open', !!p); if (!p) return;
  const trig = (p.dataset.anchor && $(p.dataset.anchor)) || (p.id === 'profileMenu' ? document.querySelector('.profile-trigger') : $('notificationTrigger'));
  p.style.marginRight = '0px';
  p.style.maxHeight = Math.max(220, Math.min(520, Math.floor(window.innerHeight - Math.max(0, tray.getBoundingClientRect().top) - 24))) + 'px';
  if (!trig || !trig.offsetParent) { if (p.dataset.reveal) { delete p.dataset.reveal; revealPanel(p); } return; }
  const cs = getComputedStyle(tray), tr = tray.getBoundingClientRect(), r = trig.getBoundingClientRect();
  const inner = tr.right - parseFloat(cs.paddingRight), room = inner - (tr.left + parseFloat(cs.paddingLeft)) - p.offsetWidth;
  p.style.marginRight = Math.max(0, Math.min(Math.round(inner - r.right), Math.floor(room))) + 'px';
  if (p.dataset.reveal) { delete p.dataset.reveal; revealPanel(p); }
}
function toggleProfile(open, from) {
  // Two menus share one panel: the avatar opens the profile menu (name, role, sign out);
  // the "Preview as" chip opens the role preview menu.
  let m = $('profileMenu'); const trig = document.querySelector('.profile-trigger');
  if (open === false || (m && open === undefined)) { if (m) { m.remove(); trig.setAttribute('aria-expanded', 'false'); const rc = $('roleChip'); if (rc) rc.setAttribute('aria-expanded', 'false'); placePanels(); } return; }
  const u = S.user(), roles = S.previewRoles(), myRole = roles[0] || S.role(), previewing = S.role() !== myRole;
  const preview = !!(from && (from.id === 'roleChip' || from.dataset.previewMenu)) && roles.length > 1;
  m = document.createElement('section'); m.id = 'profileMenu'; m.className = 'menu-pop' + (preview ? ' menu-preview' : ' menu-profile');
  m.setAttribute('role', 'dialog'); m.setAttribute('aria-label', preview ? 'Preview as role' : 'Profile');
  if (preview) {
    m.innerHTML = `<div class="menu-label">Preview as</div><div role="radiogroup" aria-label="Preview as role">${roles.map(r => `<button role="radio" aria-checked="${S.role() === r}" class="menu-item ${S.role() === r ? 'active' : ''}" data-role="${r}"><span>${L.role[r]}</span><small>${r === roles[0] ? 'Your role' : 'Preview only'}</small></button>`).join('')}</div><p class="menu-note">Preview hides controls only. What you can change is always decided by your PIVOT roles.</p>`;
  } else {
    const back = /^\/x_enno_pivot(\/|$|\?)/.test(location.pathname + location.search) ? '/x_enno_pivot' : '/x_enno_pivot_workspace.do';
    m.innerHTML = `<div class="menu-user"><span class="avatar">${esc(u.initials)}</span><span><b>${esc(u.name)}</b><small>${esc(u.title)} · ${esc(L.role[myRole])}</small></span></div>${previewing ? `<p class="menu-note">Previewing as ${esc(L.role[S.role()])}. <button type="button" class="menu-link" data-role="${myRole}">Back to ${esc(L.role[myRole])}</button></p>` : ''}${roles.length > 1 ? '<button class="menu-item" data-preview-menu="1"><span>Preview as another role</span><small>›</small></button>' : ''}${S.can('settings.view') ? '<button class="menu-item" data-view="Settings">Settings</button>' : ''}<button class="menu-item" data-view="Help &amp; Support">Help &amp; Support</button><div class="menu-sep"></div><a class="menu-item menu-signout" href="/logout.do?sysparm_goto_url=${encodeURIComponent(back)}"><span>Sign out</span><i class="ic" data-icon="log-out" data-size="16" aria-hidden="true"></i></a>`;
  }
  const src = preview && $('roleChip') && $('roleChip').offsetParent ? $('roleChip') : trig; openPanel(m, src); src.setAttribute('aria-expanded', 'true');
  const first = m.querySelector('.menu-item.active') || m.querySelector('.menu-item'); if (first) first.focus({ preventScroll: true });
}

/* =====================================================================
   RENDER + EVENTS
   ===================================================================== */
/* Reliable chart motion: use the Web Animations API so each chart visibly animates
   after render and can replay independently on hover. */
const PIVOT_CHART_SELECTOR = '.mini-chart,.reportchart,.panel:has(.linechart,.bar-chart,.donut,.bubble,.mini-grid,.bars,.heatmap),.prs-panel';
function animateOne(el, frames, options) {
  if (!el || !el.animate) return;
  try { el.getAnimations().forEach(a => a.cancel()); el.animate(frames, options); } catch (_) { /* CSS remains the fallback */ }
}
function animateChart(chart, replay) {
  if (!chart) return;
  chart.classList.remove('chart-enter','chart-hover');
  chart.classList.add(replay ? 'chart-hover' : 'chart-enter');
  // PIV-071.06: animate at most 80 items per chart and cap the stagger, so large charts cannot lock the page
  const delay = i => Math.min((replay ? 25 : 55) * i, 1200);
  const lim = sel => Array.prototype.slice.call(chart.querySelectorAll(sel), 0, 80);
  lim('.mini-priority-svg .priority-column rect,.mini-bars i,.bars .barstack').forEach((el,i) => {
    animateOne(el,[{transform:'scaleY(.04)',opacity:.25},{transform:'scaleY(1)',opacity:1}],{duration:replay?520:760,delay:delay(i),easing:'cubic-bezier(.2,.75,.2,1)',fill:'both'});
    el.style.transformOrigin = 'center bottom';
  });
  lim('.mini-grid i,.heatgrid button').forEach((el,i) => animateOne(el,[{transform:'scale(.12)',opacity:.2},{transform:'scale(1)',opacity:1}],{duration:replay?300:420,delay:delay(i),easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'}));
  lim('.mini-donut .donut,.donut:not(.donutcenter)').forEach(el => animateOne(el,[{transform:'rotate(-65deg) scale(.78)',opacity:.25},{transform:'rotate(0) scale(1)',opacity:1}],{duration:replay?520:850,easing:'cubic-bezier(.2,.7,.2,1)',fill:'both'}));
  lim('.mini-area-svg .draw-line,.mini-line-svg path, .linechart polyline, .linechart path').forEach(el => {
    if (el.tagName.toLowerCase()==='path' && (el.getAttribute('fill')||'none')!=='none' && !el.classList.contains('draw-line')) return;
    let len=220; try { if (el.getTotalLength) len=Math.max(1,el.getTotalLength()); } catch (_) {}
    el.style.strokeDasharray=String(len); el.style.strokeDashoffset=String(len);
    animateOne(el,[{strokeDashoffset:len},{strokeDashoffset:0}],{duration:replay?650:1050,easing:'ease-out',fill:'both'});
  });
  lim('.mini-area-svg .area-fill').forEach(el=>animateOne(el,[{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],{duration:replay?400:650,delay:120,easing:'ease-out',fill:'both'}));
  lim('.mini-line-svg circle,.mini-area-svg circle,.linechart circle,.chart-point').forEach((el,i)=>animateOne(el,[{opacity:0,transform:'scale(.25)'},{opacity:1,transform:'scale(1)'}],{duration:300,delay:(replay?100:360)+delay(i),easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'}));
  lim('.lollipop-track>i,.duration-track>i,.prs-track>i,.progressline i').forEach((el,i)=>{
    const target=el.style.width || getComputedStyle(el).width;
    animateOne(el,[{width:'0%'},{width:target}],{duration:replay?450:700,delay:delay(i),easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'});
  });
  lim('.mini-stack span,.bubble').forEach((el,i)=>animateOne(el,[{opacity:0,transform:'translateY(10px) scale(.92)'},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:replay?300:440,delay:delay(i),easing:'ease-out',fill:'both'}));
  lim('.prs-gauge path:nth-of-type(2)').forEach(el=>{
    const target=el.getAttribute('stroke-dasharray')||'70 100';
    animateOne(el,[{strokeDasharray:'0 100'},{strokeDasharray:target}],{duration:900,easing:'ease-out',fill:'both'});
  });
}
function initChartMotion() {
  document.querySelectorAll(PIVOT_CHART_SELECTOR).forEach((chart,i)=>{
    Array.prototype.slice.call(chart.querySelectorAll('.mini-bars i,.mini-grid i,.bars i,.heatgrid button'), 0, 80).forEach((el,j)=>el.style.setProperty('--chart-index',j));
    requestAnimationFrame(()=>setTimeout(()=>animateChart(chart,false),Math.min(i*35,350)));
  });
}
document.addEventListener('pointerenter', e => {
  const chart=e.target.closest && e.target.closest(PIVOT_CHART_SELECTOR);
  if (!chart || chart.dataset.motionHovering==='1') return;
  chart.dataset.motionHovering='1'; animateChart(chart,true);
}, true);
document.addEventListener('pointerleave', e => {
  const chart=e.target.closest && e.target.closest(PIVOT_CHART_SELECTOR);
  if (chart) delete chart.dataset.motionHovering;
}, true);

const NEEDS_RUN = ['Dashboard', 'Analytics Studio', 'Reports'];
function noRunYet(view) {
  const caps = S.capabilities({ view: 'all' }), outs = S.outcomes(), opps = S.opportunities({ state: 'all' });
  const eyebrow = { 'Dashboard': 'PIVOT / OVERVIEW', 'Analytics Studio': 'PIVOT / ANALYTICS', 'Reports': 'PIVOT / REPORTS' }[view];
  const needsMapping = view === 'Dashboard' && isAdmin() ? caps.filter(c => !c.family).length : 0;
  return heading(eyebrow, esc(view), 'Built from the results of an assessment run.', `${needsMapping ? `<button class="btn primary" data-action="needsMapping">${needsMapping} ${PL(needsMapping, 'capability', 'capabilities')} need a product family</button>` : ''}<button class="btn" data-view="Capability Library">Open Capability Library <i class="ic" data-icon="arrow-right" data-size="16" aria-hidden="true"></i></button>`)
    + `<section class="panel empty-run"><div class="empty-state"><b>No assessment has completed yet</b><p class="record-desc">This view shows scores, usage bands, trends and outcomes from the latest completed assessment run. ${S.running() ? esc(S.running().number) + ' is running; this view fills in when it completes.' : 'An admin can start one now, or wait for the weekly run on Sunday at 02:00.'}</p>${isAdmin() && S.engineAvailable() ? `<button class="btn primary" data-action="runNow" ${S.running() ? 'disabled' : ''}><i class="ic" data-icon="play" data-size="16" aria-hidden="true"></i> Run assessment now</button>` : ''}</div>`
    + `<div class="metricstrip">${miniMetric('CAPABILITIES', caps.length, caps.filter(c => c.active).length + ' active')}${miniMetric('OPPORTUNITIES', opps.length, opps.filter(o => S.isActive(o.state)).length + ' active')}${miniMetric('BUSINESS OUTCOMES', outs.length || '—', outs.length ? 'Not measured until the first run' : 'No business outcomes yet')}</div>`
    + `<div class="formactions"><button class="btn" data-view="Capability Library">Capabilities</button><button class="btn" data-view="Value &amp; Opportunities">Value &amp; Opportunities</button><button class="btn" data-view="Assessments">Assessments</button></div></section>`;
}
function noCapabilities() {
  return heading('PIVOT / ELEMENT MAP', 'Element Map', 'Every active capability as a tile, grouped by product family.', '')
    + `<section class="panel"><div class="empty-state"><b>No active capabilities yet.</b><p class="record-desc">Discovery fills the capability table from subscriptions, Store apps and plugins (assessment engine, Sprint 4). PIVOT admins can also add capabilities under PIVOT &gt; Administration &gt; Capabilities.</p></div></section>`;
}
const RENDER = { 'Dashboard': dashboardHome, 'Analytics Studio': analyticsStudio, 'Element Map': elementMap, 'Capability Library': capabilityLibrary, 'Value & Opportunities': valueOpportunities, 'Roadmap': roadmapView, 'Assessments': assessmentsView, 'Reports': reportsView, 'Settings': settingsView, 'Help & Support': helpView, 'Contact Support': contactView, 'Privacy Policy': privacyView };
function render(keepScroll) {
  if (st.view === 'Settings' && !S.can('settings.view')) st.view = 'Dashboard';
  const y = window.scrollY, focusId = document.activeElement && document.activeElement.id, sel = focusId && document.activeElement.selectionStart;
  $('crumb').textContent = st.view;
  document.querySelectorAll('.navbtn[data-view]').forEach(b => { const on = b.dataset.view === st.view; b.classList.toggle('active', on); if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
  $('main').innerHTML = NEEDS_RUN.includes(st.view) && !S.hasRun() ? noRunYet(st.view) : st.view === 'Element Map' && !S.capabilities({ view: 'active' }).length ? noCapabilities() : RENDER[st.view]();
  initChartMotion();
  document.title = 'PIVOT — ' + st.view;
  renderTopbar();
  if (keepScroll) window.scrollTo(0, y);
  if (focusId && $(focusId) && $(focusId) !== document.body) { const el = $(focusId); el.focus(); if (sel != null && el.setSelectionRange && /text|search/.test(el.type || 'text')) try { el.setSelectionRange(sel, sel); } catch (e) { /* number inputs */ } }
}
function viewSlug(v) { return String(v || '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
function viewFromParam(p) { if (!p) return ''; const want = viewSlug(p); return Object.keys(RENDER).find(k => viewSlug(k) === want || viewSlug(k).replace(/-and-/g, '-') === want) || ''; }
function syncViewParam(view, push) { try { const u = new URL(window.location.href); if (u.searchParams.get('view') === viewSlug(view)) return; u.searchParams.set('view', viewSlug(view)); if (push) window.history.pushState(window.history.state, '', u.toString()); else window.history.replaceState(window.history.state, '', u.toString()); } catch (e) { /* address not writable here */ } }
// PIV-062.05 AC2: each view change is a browser history entry, so Back returns to the previous view (filters are kept in st per view).
function go(view, fromHistory) { if (!RENDER[view]) view = 'Dashboard'; st.view = view; syncViewParam(view, !fromHistory); closeModal(true); toggleProfile(false); closeDrawer(); render(); window.scrollTo({ top: 0 }); const h = document.querySelector('#main .h1'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
function openCapability(id) { const l = st.lib; l.q = ''; l.family = 'all'; l.errors = {}; l.note = ''; const c = S.capability(id); l.view = c && !c.active ? 'not_found' : 'active'; if (c && !c.family && isAdmin()) l.view = 'needs_mapping'; const list = libList(); l.page = Math.max(0, list.findIndex(x => x.id === id)); if (list.findIndex(x => x.id === id) < 0) { l.view = 'all'; l.page = Math.max(0, libList().findIndex(x => x.id === id)); } go('Capability Library'); }
function closeDrawer() { const d = $('notificationDrawer'), t = $('notificationTrigger'); if (d && !d.hidden) { d.hidden = true; t.setAttribute('aria-expanded', 'false'); t.classList.remove('is-open'); placePanels(); } }
window.addEventListener('resize', () => placePanels());

document.addEventListener('click', e => {
  const t = e.target.closest('button, [data-view], [data-opp], [data-out], [data-asm], [data-cap-open], [data-action], tr[data-opp], tr[data-out]');
  // outside clicks close the popovers
  if (!e.target.closest('#notificationDrawer') && !e.target.closest('#notificationTrigger')) closeDrawer();
  if (!e.target.closest('#profileMenu') && !e.target.closest('.profile-trigger') && !e.target.closest('#roleChip')) toggleProfile(false);
  if (!t || t.disabled) return;
  const ds = t.dataset;
  if (ds.supportTopic) { const sp = supportState(); sp.draft.issue_type = ds.supportTopic; delete sp.errors.issue_type; render(true); const f = $('f-subject'); if (f) f.focus(); return; }
  if (ds.supportRemove != null && ds.supportRemove !== '') { const sp = supportState(); sp.files.splice(+ds.supportRemove, 1); delete sp.errors.attachments; render(true); const dz = document.querySelector('.sup-drop'); if (dz) dz.focus(); return; }
  if (ds.action === 'supportAgain') { st.support.sent = null; render(true); const f = $('f-issue_type'); if (f) f.focus(); return; }
  if (ds.toc) { const el = $(ds.toc); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); const h = $(ds.toc + '-h'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } } st.privacy = ds.toc; st.privacyClick = Date.now(); document.querySelectorAll('.pp-toc [data-toc]').forEach(b => { const on = b === t; b.classList.toggle('active', on); if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); return; }
  if (ds.action === 'privacyTop') { window.scrollTo({ top: 0, behavior: 'smooth' }); const h = document.querySelector('#main .h1'); if (h) h.focus({ preventScroll: true }); return; }
  if (ds.page) { const infoKey = ds.page, current = st.pages[infoKey] || 0; if (ds.step === 'first') st.pages[infoKey] = 0; else if (ds.step === 'prev') st.pages[infoKey] = Math.max(0, current - 1); else if (ds.step === 'next') st.pages[infoKey] = current + 1; else if (ds.step === 'last') st.pages[infoKey] = 999999; render(true); return; }
  if (ds.more) { if (ds.more.startsWith('map:')) st.more[ds.more] = (st.more[ds.more] || 5) + 10; else if (ds.more.startsWith('road')) st.more[ds.more] = (st.more[ds.more] || 5) + 5; else if (ds.more === 'reportsBands') st.more.reportsBands = (st.more.reportsBands || 5) + 5; render(true); return; }
  if (ds.note && !st.read.has(ds.note)) { st.read.add(ds.note); if (S.markRead) S.markRead([ds.note]); }
  if (t.id === 'notificationTrigger') { const d = $('notificationDrawer'), open = d.hidden; toggleProfile(false); if (open) openPanel(d, t); d.hidden = !open; placePanels(); t.setAttribute('aria-expanded', String(open)); t.classList.toggle('is-open', open); if (open) { const f = d.querySelector('button'); if (f) f.focus({ preventScroll: true }); } return; }
  if (t.id === 'notificationClose') { closeDrawer(); $('notificationTrigger').focus(); return; }
  if (t.id === 'markNotificationsRead') { const keys = notifications().map(x => x.k).filter(k => !st.read.has(k)); keys.forEach(k => st.read.add(k)); if (S.markRead && keys.length) S.markRead(keys); renderTopbar(); return; }
  if (t.id === 'viewAllNotifications') { go('Assessments'); return; }
  if (t.classList.contains('profile-trigger') || t.id === 'roleChip') { closeDrawer(); const pm = $('profileMenu'); if (pm && (pm.classList.contains('menu-preview') !== (t.id === 'roleChip'))) toggleProfile(false); toggleProfile(undefined, t); return; }
  if (t.dataset.previewMenu) { toggleProfile(false); toggleProfile(true, t); return; }
  if (ds.role) { S.setRole(ds.role); toggleProfile(false); notify(ds.role === S.previewRoles()[0] ? 'Back to your own role.' : 'Previewing as ' + L.role[ds.role] + '.'); return; }
  if (ds.view) { go(ds.view); return; }
  if (ds.opp) { toggleProfile(false); closeDrawer(); openOpp(ds.opp); return; }
  if (ds.out) { toggleProfile(false); closeDrawer(); if (ds.out === 'new' && !S.can('outcome.create')) return; openOutcome(ds.out); return; }
  if (ds.asm) { toggleProfile(false); closeDrawer(); openAssessment(ds.asm); return; }
  if (ds.capOpen) { openCapability(ds.capOpen); return; }
  if (ds.export) { EXPORTS[ds.export](); if (st.view === 'Reports') render(true); return; }
  if (ds.tile) { st.map.sel = ds.tile; render(true); const b = document.querySelector(`[data-tile="${ds.tile}"]`); if (b) b.focus({ preventScroll: true }); return; }
  if (ds.mode) { st.map.mode = ds.mode; render(true); return; }
  if (ds.detailtab) { st.map.tab = ds.detailtab; render(true); const b = document.querySelector(`[data-detailtab="${ds.detailtab}"]`); if (b) b.focus({ preventScroll: true }); return; }
  if (ds.studioBand) { st.studio.band = st.studio.band === ds.studioBand ? 'all' : ds.studioBand; render(true); return; }
  if (ds.settingtab) { st.settings.tab = ds.settingtab; st.settings.errors = {}; st.settings.notes = {}; render(true); return; }
  if (ds.move) { S.moveRoadmap(ds.num, ds.move).then(r => { if (!r.ok) notify(r.error, 'error'); else { notify(r.note); const b = document.querySelector(`[data-move="${ds.move}"][data-num="${ds.num}"]`); if (b && !b.disabled) b.focus({ preventScroll: true }); else { const o = document.querySelector(`[data-num="${ds.num}"]:not([disabled])`); if (o) o.focus({ preventScroll: true }); } } }); return; }
  if (ds.voFilter) { const [ef, vi] = ds.voFilter.split('|').map(Number); const m = S.opportunities().filter(o => o.effort === ef && o.value + (o.business_impact || 0) === vi); if (m.length === 1) openOpp(m[0].number); else { st.vo = Object.assign({}, st.vo, { family: 'all', phase: 'all', state: 'active', type: 'all', assigned: 'all', q: '', bubble: ds.voFilter }); st.pages.voOpps = 0; go('Value & Opportunities'); notify(m.length + ' ' + PL(m.length, 'opportunity', 'opportunities') + ' with effort ' + ef + ' and value + impact ' + vi + ': ' + m.map(o => o.number).join(', ')); } return; }
  const a = ds.action; if (!a) return;
  const L2 = st.lib;
  switch (a) {
    case 'closeModal': closeModal(); break;
    case 'runNow': closeModal(true); confirmRunNow(); break;
    case 'dismissRunCard': st.runCard = null; render(true); break;
    case 'schedule': openSchedule(); break;
    case 'rules': openRules(); break;
    case 'ask': openAsk(); break;
    case 'needsMapping': if (isAdmin()) openMapping(); else notify(why('capability.edit'), 'error'); break;
    case 'evidence': openEvidence(t.dataset.cap); break;
    case 'print': st.printing = true; render(true); window.print(); st.printing = false; render(true); break;
    case 'exportCaps': EXPORTS['Capability estate'](); break;
    case 'exportOpps': EXPORTS['Opportunities'](); break;
    case 'exportOutcomes': EXPORTS['Business outcomes'](); break;
    case 'exportRoadmap': EXPORTS['Roadmap'](); break;
    case 'exportRuns': EXPORTS['Assessment runs'](); break;
    case 'exportDecisions': EXPORTS['Decision log'](); break;
    case 'resetMap': st.map.q = ''; st.map.mode = 'family'; st.map.band = ''; render(true); break;
    case 'mapBand': st.map.band = st.map.band === ds.band ? '' : ds.band; render(true); break;
    case 'mapViewAll': { const l = st.lib; l.q = ''; l.page = 0; l.errors = {}; l.note = ''; if (ds.family === '__unmapped') { l.view = 'needs_mapping'; l.family = 'all'; } else { l.view = 'active'; l.family = ds.family; } go('Capability Library'); break; }
    case 'firstPage': L2.page = 0; L2.errors = {}; L2.note = ''; render(true); break;
    case 'prevPage': L2.page = Math.max(0, L2.page - 1); L2.errors = {}; L2.note = ''; render(true); break;
    case 'nextPage': L2.page++; L2.errors = {}; L2.note = ''; render(true); break;
    case 'lastPage': L2.page = libList().length - 1; L2.errors = {}; L2.note = ''; render(true); break;
    case 'clearLibrary': Object.assign(L2, { q: '', view: 'active', family: 'all', page: 0, errors: {}, note: '' }); render(true); break;
    case 'clearVo': st.vo = Object.assign({}, st.vo, { family: 'all', phase: 'all', state: 'active', type: 'all', assigned: 'all', q: '', bubble: '' }); render(true); break; // S262: keeps the outcome register filters (outSource was lost, so the register showed no rows)
    case 'scrollOutcomes': { const el = $('outcomeRegister'); if (el) el.scrollIntoView({ behavior: 'smooth' }); break; }
    case 'clearRoad': st.road = { owner: 'all', family: 'all', state: 'all' }; render(true); break;
    case 'showUnassigned': st.road.owner = 'none'; render(true); break;
    case 'aiOwnersAll': openOwnersAll(); break;
    case 'aiTest': st.settings.aiTest = { busy: true }; render(true); AI.test().then(r => { st.settings.aiTest = r; if (st.view === 'Settings') render(true); }); break;
    case 'resetRoadmap': result(S.resetRoadmap(), 'Roadmap back in priority order.'); break;
    case 'saveSettings': {
      const s = st.settings; s.errors = {}; s.notes = {}; let ok = 0;
      Object.keys(s.pending).reduce((p, k) => p.then(() => S.setProp('x_enno_pivot.' + k, s.pending[k], { reload: false }).then(r => { if (r.ok) { ok++; s.notes[k] = r.note; delete s.pending[k]; } else s.errors[k] = r.error; })), Promise.resolve())
        .then(() => S.refresh()).then(() => {
          render(true); const bad = Object.keys(s.errors).length;
          notify(bad ? bad + ' value' + (bad > 1 ? 's' : '') + ' not saved. See the messages.' : ok + ' setting' + (ok > 1 ? 's' : '') + ' saved.', bad ? 'error' : '');
          if (bad) { const f = $('set-' + Object.keys(s.errors)[0]); if (f) f.focus(); }
        });
      break;
    }
    case 'discardSettings': st.settings.pending = {}; st.settings.errors = {}; st.settings.notes = {}; render(true); notify('Changes discarded.'); break;
  }
});
document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('tr[tabindex], .kpi[tabindex]')) { e.preventDefault(); e.target.click(); }
  if (e.key === 'Escape') { if ($('profileMenu')) { toggleProfile(false); document.querySelector('.profile-trigger').focus(); } const d = $('notificationDrawer'); if (d && !d.hidden) { closeDrawer(); $('notificationTrigger').focus(); } }
  if (e.target.id === 'globalSearch' && e.key === 'Enter') { e.preventDefault(); const q = e.target.value.trim(); if (q) setTimeout(() => openSearch(q), 0); }
});
document.addEventListener('input', e => {
  const id = e.target.id, v = e.target.value;
  if (e.target.form && e.target.form.id === 'supportForm' && e.target.name) { const sp = supportState(); sp.draft[e.target.name] = v; if (sp.errors[e.target.name]) { delete sp.errors[e.target.name]; e.target.removeAttribute('aria-invalid'); const er = $('err-' + e.target.name); if (er) er.remove(); } return; }
  if (id === 'mapSearch') { st.map.q = v; render(true); }
  else if (id === 'librarySearchInput') { st.lib.q = v; st.lib.page = 0; render(true); }
  else if (id === 'voSearch') { st.vo.q = v; st.pages.voOpps = 0; st.pages.voOutcomes = 0; render(true); }
  else if (e.target.dataset.prop && e.target.type !== 'checkbox') { st.settings.pending[e.target.dataset.prop] = v; delete st.settings.errors[e.target.dataset.prop]; const btns = document.querySelectorAll('[data-action="saveSettings"],[data-action="discardSettings"]'); btns.forEach(b => b.disabled = false); const sb = document.querySelector('[data-action="saveSettings"]'); if (sb) sb.textContent = 'Save settings (' + Object.keys(st.settings.pending).length + ')'; }
});
document.addEventListener('change', e => {
  const id = e.target.id, v = e.target.value;
  if (id === 'supportFiles') { readSupportFiles(e.target.files); e.target.value = ''; return; }
  if (e.target.form && e.target.form.id === 'supportForm' && e.target.name) { const sp = supportState(); sp.draft[e.target.name] = v; if (sp.errors[e.target.name]) { delete sp.errors[e.target.name]; render(true); } return; }
  const map = { studioRun: () => st.studio.run = +v, studioFamily: () => st.studio.family = v, studioBand: () => st.studio.band = v, libraryView: () => { st.lib.view = v; st.lib.page = 0; }, libraryFamily: () => { st.lib.family = v; st.lib.page = 0; }, voFamily: () => st.vo.family = v, voPhase: () => st.vo.phase = v, voState: () => st.vo.state = v, voType: () => st.vo.type = v, voAssigned: () => st.vo.assigned = v, voOutStatus: () => st.vo.outStatus = v, voOutSource: () => st.vo.outSource = v, roadOwner: () => st.road.owner = v, roadFamily: () => st.road.family = v, roadState: () => st.road.state = v, repFamily: () => { st.reports.family = v; ['reportsHeat', 'reportsInsights', 'reportsOutcomes'].forEach(k => st.pages[k] = 0); st.more.reportsBands = 5; } };
  if (map[id]) { map[id](); if (/^vo/.test(id)) { st.pages.voOpps = 0; st.pages.voOutcomes = 0; } else if (/^road/.test(id)) ['roadNow', 'roadNext', 'roadLater', 'roadDone'].forEach(k => st.more[k] = 5); render(true); return; } // PIV-064.01: a filter change returns to page 1
  if (id === 'roleSelect') { S.setRole(v); notify('Previewing as ' + L.role[v] + '.'); return; }
  if (e.target.dataset.prop && e.target.type === 'checkbox') { st.settings.pending[e.target.dataset.prop] = e.target.checked; render(true); }
});
document.addEventListener('submit', e => {
  if (e.target.id === 'supportForm') { e.preventDefault(); submitSupport(); return; }
  if (e.target.id === 'capForm') {
    e.preventDefault(); const f = e.target, id = f.dataset.cap;
    S.updateCapability(id, { measure_table: f.measure_table.value.trim(), measure_filter: f.measure_filter.value, date_field: f.date_field.value.trim(), days_back: f.days_back.value, target: f.target.value, weight: f.weight.value, family: f.family.value, linked_app: f.linked_app ? f.linked_app.value : undefined }).then(r => {
    if (r.ok) { st.lib.errors = {}; st.lib.note = r.note; notify(r.note); render(true); } else { st.lib.errors = r.errors || {}; st.lib.note = ''; if (r.error) notify(r.error, 'error'); render(true); const first = document.querySelector('#capForm [aria-invalid="true"]'); if (first) first.focus(); } });
  }
});

S.subscribe(ev => {
  if (ev.type === 'role') { closeModal(true); toggleProfile(false); st.settings.pending = {}; st.settings.errors = {}; render(true); return; }
  if (ev.type === 'run') {
    if (ev.done) {
      const a = S.assessment(ev.number);
      if (st.runCard && st.runCard.number === ev.number) st.runCard = null;
      if (a && a.status === 'failed') notify(ev.number + ' failed. The run email was sent to you and ' + S.prop('admin_group') + '.', 'error');
      else notify(ev.number + ' complete. “PIVOT run complete” email sent to ' + (S.prop('admin_group') || 'PIVOT Admins') + '.');
    }
    const live = ['Dashboard', 'Assessments', 'Analytics Studio', 'Reports'].includes(st.view) || ev.done;
    if (live && !document.activeElement.matches('input, textarea, select')) render(true); else renderTopbar();
    if (modal && (modal.live === 'run' || ev.done)) drawModal();
    return;
  }
  if (ev.type === 'settings' || ev.type === 'capability') st.lib.errors = st.lib.errors || {};
  render(true);
  if (modal) drawModal();
});

try { const startView = viewFromParam(new URL(window.location.href).searchParams.get('view')); if (startView) st.view = startView; } catch (e) { /* no address */ }
try { window.addEventListener('popstate', () => { const v = viewFromParam(new URL(window.location.href).searchParams.get('view')) || 'Dashboard'; if (v !== st.view) go(v, true); }); } catch (e) { /* no history */ }
try { const saved = JSON.parse(window.localStorage.getItem('x_enno_pivot.exports.' + S.user().id) || '[]'); if (Array.isArray(saved)) st.exports = saved; } catch (e) { /* storage off */ }
render();
try { const runNum = new URL(window.location.href).searchParams.get('run'); if (runNum && /^[A-Z]{2,5}\d{4,10}$/.test(runNum)) { if (st.view !== 'Assessments') { st.view = 'Assessments'; render(); } openAssessment(runNum); const u = new URL(window.location.href); u.searchParams.delete('run'); window.history.replaceState(window.history.state, '', u.toString()); } } catch (e) { /* no address */ }
try { const oppNum = new URL(window.location.href).searchParams.get('opp'); if (oppNum && /^PVO\d{4,10}$/.test(oppNum) && S.opportunity(oppNum)) { openOpp(oppNum); const u = new URL(window.location.href); u.searchParams.delete('opp'); window.history.replaceState(window.history.state, '', u.toString()); } } catch (e) { /* no address */ }
}
