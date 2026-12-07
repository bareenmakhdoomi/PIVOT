(function runMailScript(current, template, email, email_action, event) {
    var esc = function (s) { return String(s === null || s === undefined ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
    var num = current.getValue('number'), pri = current.getDisplayValue('priority');
    email.setSubject('PIVOT support request ' + num + ' [' + pri + ']: ' + current.getValue('subject'));
    var from = current.getValue('email');
    if (from) email.setReplyTo(from);
    var row = function (k, v) { return '<tr><td style="padding:4px 12px 4px 0;color:#5d6b84;white-space:nowrap">' + k + '</td><td style="padding:4px 0">' + v + '</td></tr>'; };
    var html = '<div style="font-family:Arial,sans-serif;font-size:14px;color:#192844">'
        + '<p>A PIVOT user sent a support request from ' + esc(gs.getProperty('instance_name')) + '.</p>'
        + '<table style="border-collapse:collapse">'
        + row('Number', esc(num))
        + row('From', esc(current.getValue('full_name')) + ' &lt;' + esc(from) + '&gt;')
        + row('Issue type', esc(current.getDisplayValue('issue_type')))
        + row('Priority', esc(pri))
        + row('Subject', esc(current.getValue('subject')))
        + row('PIVOT version', esc((function () { var s = new GlideRecord('sys_scope'); return s.get('scope', 'x_enno_pivot') ? s.getValue('version') : ''; })()))
        + '</table><p style="margin-top:16px;white-space:pre-wrap">' + esc(current.getValue('description')) + '</p>'
        + '<p style="color:#5d6b84">Attachments sent with the request are attached to this email. Reply to this email to answer the user.</p></div>';
    template.print(html);
})(current, template, email, email_action, event);
