(function runMailScript(current, template, email, email_action, event) {
    // PIVOT support request email in the workspace look (navy header, white card). Table layout with inline styles.
    var esc = function (s) { return String(s === null || s === undefined ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
    var FONT = "Inter,'Segoe UI',Arial,Helvetica,sans-serif";
    var INK = '#172744', MUTED = '#65748d', LINE = '#e1e6f3';
    var num = current.getValue('number'), pri = current.getDisplayValue('priority'), priV = String(current.getValue('priority') || '').toLowerCase();
    email.setSubject('PIVOT support request ' + num + ' [' + pri + ']: ' + current.getValue('subject'));
    var from = current.getValue('email');
    if (from) email.setReplyTo(from);
    var version = (function () { var s = new GlideRecord('sys_scope'); return s.get('scope', 'x_enno_pivot') ? s.getValue('version') : ''; })();
    var priColors = priV.indexOf('critical') === 0 ? ['#fde8e8', '#b42318'] : priV.indexOf('high') === 0 ? ['#fff4e0', '#9a5b00'] : ['#e8ecfb', '#26358a'];
    var pill = '<span style="display:inline-block;padding:4px 10px;border-radius:999px;background:' + priColors[0] + ';color:' + priColors[1] + ';font-size:12px;font-weight:700;font-family:' + FONT + '">' + esc(pri) + ' priority</span>';
    var row = function (k, v) {
        return '<tr><td valign="top" style="padding:8px 16px 8px 0;border-bottom:1px solid ' + LINE + ';font-size:12px;color:' + MUTED + ';white-space:nowrap;font-family:' + FONT + '">' + k + '</td>'
            + '<td style="padding:8px 0;border-bottom:1px solid ' + LINE + ';font-size:14px;color:' + INK + ';font-weight:600;font-family:' + FONT + '">' + v + '</td></tr>';
    };
    var h = '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef1f8"><tr><td align="center" style="padding:24px 12px">'
        + '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#f6f7fc;border-radius:14px;overflow:hidden;border:1px solid ' + LINE + '">'
        + '<tr><td bgcolor="#1b276b" style="background:#1b276b;background-image:linear-gradient(135deg,#1b276b,#26358a 55%,#303a91);padding:20px 24px">'
        + '<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>'
        + '<td style="font-family:' + FONT + '"><div style="font-size:22px;font-weight:800;color:#ffffff;letter-spacing:-.02em">PIVOT</div><div style="font-size:10px;font-weight:700;letter-spacing:.16em;color:#c3c9ea;margin-top:2px">DECISION INTELLIGENCE</div></td>'
        + '<td align="right" valign="middle">' + pill + '</td></tr></table></td></tr>'
        + '<tr><td style="padding:22px 24px 8px;font-family:' + FONT + '">'
        + '<div style="font-size:11px;font-weight:700;letter-spacing:.14em;color:#4f5bd5">SUPPORT REQUEST</div>'
        + '<div style="font-size:22px;font-weight:800;color:' + INK + ';margin-top:6px">' + esc(current.getValue('subject')) + '</div>'
        + '<div style="font-size:13px;color:' + MUTED + ';margin-top:6px">' + esc(num) + ' · sent from ' + esc(gs.getProperty('instance_name')) + ' · ' + esc(current.getDisplayValue('sys_created_on')) + '</div>'
        + '</td></tr>'
        + '<tr><td style="padding:8px 24px 16px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ' + LINE + ';border-radius:12px;background:#ffffff"><tr><td style="padding:6px 20px 10px">'
        + '<table role="presentation" width="100%" cellpadding="0" cellspacing="0">'
        + row('From', esc(current.getValue('full_name')) + ' <span style="font-weight:400;color:' + MUTED + '">&lt;' + esc(from) + '&gt;</span>')
        + row('Issue type', esc(current.getDisplayValue('issue_type')))
        + row('Priority', esc(pri))
        + row('PIVOT version', esc(version))
        + '</table></td></tr></table></td></tr>'
        + '<tr><td style="padding:0 24px 16px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ' + LINE + ';border-radius:12px;background:#ffffff"><tr><td style="padding:16px 20px;font-family:' + FONT + '">'
        + '<div style="font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:' + MUTED + '">Description</div>'
        + '<div style="margin-top:8px;font-size:14px;line-height:1.55;color:' + INK + ';white-space:pre-wrap">' + esc(current.getValue('description')) + '</div>'
        + '</td></tr></table></td></tr>'
        + '<tr><td style="padding:14px 24px 20px;border-top:1px solid ' + LINE + ';font-family:' + FONT + ';font-size:11px;line-height:1.5;color:' + MUTED + '">'
        + 'Attachments sent with the request are attached to this email. Reply to this email to answer ' + esc(current.getValue('full_name') || 'the user') + ' directly.'
        + '</td></tr></table></td></tr></table>';
    template.print(h);
})(current, template, email, email_action, event);
