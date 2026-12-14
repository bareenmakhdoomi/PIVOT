(function runMailScript(current, template, email, email_action, event) {
    // PIVOT run complete / failed email in the workspace look: navy header like the sidebar, white cards, navy button.
    // Table layout with inline styles so it renders the same in Outlook, Gmail and mobile mail.
    var esc = function (s) { return String(s === null || s === undefined ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
    var FONT = "Inter,'Segoe UI',Arial,Helvetica,sans-serif";
    var INK = '#172744', MUTED = '#65748d', LINE = '#e1e6f3', NAVY = '#26358a';
    var num = current.getValue('number'), st = current.getValue('status'), failed = st == 'failed';
    var sc = current.getValue('overall_score'), has = sc !== null && sc !== '' && !failed;
    var score = has ? String(Math.round(parseFloat(sc) * 10) / 10) : 'Not available';
    var change = 'First run', delta = null;
    var prev = new GlideRecord('x_enno_pivot_assessment');
    prev.addQuery('status', 'IN', 'complete,complete_with_warnings');
    prev.addQuery('sys_id', '!=', current.getUniqueValue());
    prev.addQuery('sys_created_on', '<=', current.getValue('sys_created_on'));
    prev.orderByDesc('sys_created_on');
    prev.setLimit(1);
    prev.query();
    if (!has) change = 'Not available';
    else if (prev.next() && prev.getValue('overall_score')) {
        delta = Math.round((parseFloat(sc) - parseFloat(prev.getValue('overall_score'))) * 10) / 10;
        change = (delta === 0 ? 'Unchanged' : (delta > 0 ? 'Up ' : 'Down ') + Math.abs(delta)) + ' since ' + prev.getValue('number');
    }
    var log = [];
    try { log = JSON.parse(current.getValue('log') || '[]'); } catch (e) { log = []; }
    var warns = 0, err = '', upd = '0', failStep = '';
    for (var i = 0; i < log.length; i++) {
        var l = log[i] || {};
        if (l.level == 'warn') warns++;
        if (l.level == 'error') { err = l.message; if (!failed) warns++; }
        var m = /^gaps: \d+ opportunities \((\d+) updated/.exec(l.message || '');
        if (m) upd = m[1];
        var f = /^Step (\w+) failed/.exec(l.message || '');
        if (f) failStep = f[1];
    }
    var created = current.getValue('opportunities_created') || '0';
    var secs = parseInt(current.getValue('duration_seconds'), 10);
    var trigger = current.getDisplayValue('trigger'), runBy = current.getDisplayValue('run_by');
    email.setSubject('PIVOT run ' + (failed ? 'failed' : 'complete') + ': ' + num + (has ? ', score ' + score : ''));
    var base = gs.getProperty('glide.servlet.uri') || '';
    var link = base + 'x_enno_pivot?id=x_enno_pivot_home&view=assessments&run=' + encodeURIComponent(num);
    var group = gs.getProperty('x_enno_pivot.admin_group', 'PIVOT Admins');

    // ---- building blocks
    var pill = function (text, bg, fg) { return '<span style="display:inline-block;padding:4px 10px;border-radius:999px;background:' + bg + ';color:' + fg + ';font-size:12px;font-weight:700;font-family:' + FONT + '">' + esc(text) + '</span>'; };
    var tile = function (label, value, note, color) {
        return '<td valign="top" width="50%" style="padding:6px;width:50%"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ' + LINE + ';border-radius:10px;background:#ffffff">'
            + '<tr><td style="padding:14px 16px;font-family:' + FONT + '">'
            + '<div style="font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:' + MUTED + '">' + esc(label) + '</div>'
            + '<div style="font-size:24px;font-weight:800;color:' + (color || INK) + ';margin-top:6px;line-height:1.2">' + esc(value) + '</div>'
            + (note ? '<div style="font-size:12px;color:' + MUTED + ';margin-top:4px">' + esc(note) + '</div>' : '')
            + '</td></tr></table></td>';
    };
    var section = function (inner) { return '<tr><td style="padding:0 24px 16px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ' + LINE + ';border-radius:12px;background:#ffffff"><tr><td style="padding:18px 20px;font-family:' + FONT + ';color:' + INK + '">' + inner + '</td></tr></table></td></tr>'; };

    // ---- header (sidebar navy) + title
    var statusPill = failed ? pill('Failed', '#fde8e8', '#b42318') : warns ? pill('Completed with warnings', '#fff4e0', '#9a5b00') : pill('Complete', '#e3f5ec', '#0f6b4c');
    var h = '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef1f8"><tr><td align="center" style="padding:24px 12px">'
        + '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#f6f7fc;border-radius:14px;overflow:hidden;border:1px solid ' + LINE + '">'
        + '<tr><td bgcolor="#1b276b" style="background:#1b276b;background-image:linear-gradient(135deg,#1b276b,#26358a 55%,#303a91);padding:20px 24px">'
        + '<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>'
        + '<td style="font-family:' + FONT + '"><div style="font-size:22px;font-weight:800;color:#ffffff;letter-spacing:-.02em">PIVOT</div><div style="font-size:10px;font-weight:700;letter-spacing:.16em;color:#c3c9ea;margin-top:2px">DECISION INTELLIGENCE</div></td>'
        + '<td align="right" valign="middle">' + statusPill + '</td></tr></table></td></tr>'
        + '<tr><td style="padding:22px 24px 8px;font-family:' + FONT + '">'
        + '<div style="font-size:11px;font-weight:700;letter-spacing:.14em;color:#4f5bd5">ASSESSMENT RUN</div>'
        + '<div style="font-size:22px;font-weight:800;color:' + INK + ';margin-top:6px">' + esc(num) + (failed ? ' failed' : ' complete') + '</div>'
        + '<div style="font-size:13px;color:' + MUTED + ';margin-top:6px">' + (failed ? 'The run stopped' + (failStep ? ' in step ' + esc(failStep) : '') + '. Nothing after that step was updated.' : 'All 10 steps finished' + (secs ? ' in ' + secs + ' s' : '') + '. Scores, opportunities and the roadmap are up to date.') + '</div>'
        + '<div style="font-size:12px;color:' + MUTED + ';margin-top:4px">' + esc(trigger) + (runBy ? ' · started by ' + esc(runBy) : '') + ' · ' + esc(current.getDisplayValue('sys_updated_on')) + '</div>'
        + '</td></tr>';

    // ---- figures
    h += '<tr><td style="padding:8px 18px 10px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>'
        + tile('Platform Value Score', score, has ? 'out of 100' : 'No score for a failed run', has ? NAVY : MUTED)
        + tile('Change', has && delta !== null ? (delta === 0 ? '±0' : (delta > 0 ? '+' : '−') + Math.abs(delta)) : '—', change, delta > 0 ? '#0f6b4c' : delta < 0 ? '#b42318' : INK)
        + '</tr><tr>'
        + tile('Opportunities', failed ? '—' : created + ' new', failed ? 'Not updated' : upd + ' updated', INK)
        + tile('Warnings', String(warns), warns ? 'See the run log' : 'Nothing to check', warns ? '#9a5b00' : INK)
        + '</tr></table></td></tr>';

    // ---- error (failed run)
    if (failed) {
        h += '<tr><td style="padding:0 24px 16px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #f4c7c3;border-left:4px solid #b42318;border-radius:10px;background:#fff6f5"><tr><td style="padding:14px 16px;font-family:' + FONT + ';font-size:13px;color:#7a1a12">'
            + '<b>Error</b><br>' + esc(err || 'See the run log.') + '</td></tr></table></td></tr>';
    }

    // ---- AI briefing (PIV-056.04), when one was saved
    var b = null;
    try { b = failed ? null : JSON.parse(current.getValue('briefing') || 'null'); } catch (e2) { b = null; }
    if (b && b.headline) {
        var list = function (title, a) {
            if (!a || !a.length) return '';
            var o = '';
            for (var j = 0; j < a.length; j++) o += '<li style="margin:3px 0">' + esc(a[j]) + '</li>';
            return '<div style="font-size:13px;font-weight:700;margin-top:12px">' + title + '</div><ul style="margin:4px 0 0;padding-left:18px;font-size:13px;line-height:1.5">' + o + '</ul>';
        };
        h += section('<div style="font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#5b4bb0">' + esc(b.label || 'AI-generated') + '</div>'
            + '<div style="font-size:15px;font-weight:700;margin-top:8px">' + esc(b.headline) + '</div>'
            + list('What changed', b.changed) + list('Top Now items', b.now) + list('Data warnings', b.warnings)
            + '<div style="font-size:12px;color:' + MUTED + ';margin-top:12px">Review before use. AI never changes PIVOT numbers itself.</div>');
    }

    // ---- button + footer
    h += '<tr><td align="center" style="padding:6px 24px 24px"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td bgcolor="#26358a" style="border-radius:10px;background:#26358a;background-image:linear-gradient(135deg,#1b276b,#303a91)">'
        + '<a href="' + esc(link) + '" style="display:inline-block;padding:12px 26px;font-family:' + FONT + ';font-size:14px;font-weight:700;color:#ffffff;text-decoration:none">Open ' + esc(num) + ' in PIVOT</a></td></tr></table></td></tr>'
        + '<tr><td style="padding:14px 24px 20px;border-top:1px solid ' + LINE + ';font-family:' + FONT + ';font-size:11px;line-height:1.5;color:' + MUTED + '">'
        + 'You get this email because you started this run or you are a member of ' + esc(group) + '. Sent by PIVOT on ' + esc(gs.getProperty('instance_name')) + '.'
        + '</td></tr></table></td></tr></table>';
    template.print(h);
})(current, template, email, email_action, event);
