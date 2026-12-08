import '@servicenow/sdk/global'
import { Table, StringColumn, ChoiceColumn, ReferenceColumn, MultiLineTextColumn, DomainIdColumn, Acl, Property, Record, EmailNotification } from '@servicenow/sdk/core'
import { viewer, admin } from '../roles/roles.now'
import { pivotMenu } from '../navigation/menu.now'

// Contact Support and Privacy Policy (certification: Contact Support module, privacy policy).
// A support request sent from the workspace view "Contact Support" is stored here with its attachments and
// emailed to EnableNow support (event x_enno_pivot.support_request).
export const x_enno_pivot_support_request = Table({
    name: 'x_enno_pivot_support_request',
    label: 'Support Request',
    display: 'number',
    audit: true,
    autoNumber: { prefix: 'PSR', number: 1000, numberOfDigits: 7 },
    schema: {
        number: StringColumn({ label: 'Number', maxLength: 40, readOnly: true, default: 'javascript:global.getNextObjNumberPadded();' }),
        full_name: StringColumn({ label: 'Full name', maxLength: 100, mandatory: true }),
        email: StringColumn({ label: 'Email address', maxLength: 100, mandatory: true }),
        issue_type: ChoiceColumn({ dropdown: 'dropdown_without_none',
            label: 'Issue type', default: 'other',
            choices: {
                assessment: { label: 'Assessments & scores', sequence: 10 }, discovery: { label: 'Discovery & capabilities', sequence: 20 },
                access: { label: 'Roles & access', sequence: 30 }, documentation: { label: 'Documentation', sequence: 40 }, other: { label: 'Other', sequence: 50 },
            },
        }),
        priority: ChoiceColumn({ dropdown: 'dropdown_without_none',
            label: 'Priority', default: 'medium',
            choices: { critical: { label: 'Critical', sequence: 10 }, high: { label: 'High', sequence: 20 }, medium: { label: 'Medium', sequence: 30 }, low: { label: 'Low', sequence: 40 } },
        }),
        subject: StringColumn({ label: 'Subject', maxLength: 160, mandatory: true }),
        description: MultiLineTextColumn({ label: 'Detailed description', maxLength: 4000 }),
        state: ChoiceColumn({ dropdown: 'dropdown_without_none',
            label: 'State', default: 'new',
            choices: { new: { label: 'New', sequence: 10 }, in_progress: { label: 'In progress', sequence: 20 }, resolved: { label: 'Resolved', sequence: 30 }, closed: { label: 'Closed', sequence: 40 } },
        }),
        opened_by: ReferenceColumn({ label: 'Opened by', referenceTable: 'sys_user', default: 'javascript:gs.getUserID()' }),
        sent_to: StringColumn({ label: 'Sent to', maxLength: 255, hint: 'Support addresses the email went to' }),
        sys_domain: DomainIdColumn({ label: 'Domain' }),
    },
})

// Access: every PIVOT user sends requests and reads their own; PIVOT admins read and update all.
Acl({ $id: Now.ID['acl-support-create-viewer'], type: 'record', table: 'x_enno_pivot_support_request', operation: 'create', decisionType: 'allow', roles: [viewer], adminOverrides: true, active: true, description: 'Every PIVOT role can send a support request.' })
Acl({ $id: Now.ID['acl-support-read-own-viewer'], type: 'record', table: 'x_enno_pivot_support_request', operation: 'read', decisionType: 'allow', roles: [viewer], adminOverrides: true, active: true, script: 'answer = current.opened_by == gs.getUserID() || current.isNewRecord();', description: 'PIVOT users read the requests they opened.' })
Acl({ $id: Now.ID['acl-support-read-admin'], type: 'record', table: 'x_enno_pivot_support_request', operation: 'read', decisionType: 'allow', roles: [admin], adminOverrides: true, active: true, description: 'PIVOT admins read every support request.' })
Acl({ $id: Now.ID['acl-support-read-fields-viewer'], type: 'record', table: 'x_enno_pivot_support_request', field: '*', operation: 'read', decisionType: 'allow', roles: [viewer], adminOverrides: true, active: true, description: 'Fields of a readable request.' })
Acl({ $id: Now.ID['acl-support-write-admin'], type: 'record', table: 'x_enno_pivot_support_request', operation: 'write', decisionType: 'allow', roles: [admin], adminOverrides: true, active: true, description: 'PIVOT admins update support requests (state).' })
Acl({ $id: Now.ID['acl-support-write-fields-admin'], type: 'record', table: 'x_enno_pivot_support_request', field: '*', operation: 'write', decisionType: 'allow', roles: [admin], adminOverrides: true, active: true, description: 'PIVOT admins update every field.' })
Acl({ $id: Now.ID['acl-support-delete-admin'], type: 'record', table: 'x_enno_pivot_support_request', operation: 'delete', decisionType: 'allow', roles: [admin], adminOverrides: true, active: true, description: 'Only PIVOT admins can delete.' })

// Support addresses shown on Contact Support and Privacy Policy (Settings › Support).
const access = { read: [viewer], write: [admin] }
Property({ $id: Now.ID['prop-support-email'], name: 'x_enno_pivot.support_email', type: 'string', value: 'contact@enablenow.com', roles: access,
    description: 'EnableNow support address. Support requests from Contact Support are emailed here.' })
Property({ $id: Now.ID['prop-support-critical-email'], name: 'x_enno_pivot.support_critical_email', type: 'string', value: 'appsupport@enablenow.com', roles: access,
    description: 'Address for critical issues. Shown on Contact Support; Critical requests are also emailed here.' })
Property({ $id: Now.ID['prop-privacy-email'], name: 'x_enno_pivot.privacy_email', type: 'string', value: 'contact@enablenow.com', roles: access,
    description: 'Privacy contact shown on the Privacy Policy page.' })

// Event + email: parm1 = support addresses (comma separated), parm2 = the sender's email (shown in the body).
Record({
    $id: Now.ID['event-support-request'],
    table: 'sysevent_register',
    data: {
        event_name: 'x_enno_pivot.support_request',
        suffix: 'support_request',
        table: 'x_enno_pivot_support_request',
        description: 'A PIVOT user sent a support request. parm1: support email addresses. parm2: the sender\'s email address.',
        fired_by: 'PIVOT workspace, Contact Support',
    },
})
Record({
    $id: Now.ID['mail-script-support-email'],
    table: 'sys_script_email',
    data: { name: 'pivot_support_email', new_lines_to_html: false, script: Now.include('./pivot-support-email.js') },
})
EmailNotification({
    $id: Now.ID['email-support-request'],
    table: 'x_enno_pivot_support_request',
    name: 'PIVOT support request',
    description: 'Sends a support request from the PIVOT workspace to EnableNow support.',
    active: true,
    triggerConditions: { generationType: 'event', eventName: 'x_enno_pivot.support_request' },
    recipientDetails: { eventParm1WithRecipient: true, sendToCreator: false },
    emailContent: { subject: 'PIVOT support request', messageHtml: '${mail_script:pivot_support_email}', includeAttachments: true },
})

// Menu: support requests for PIVOT admins.
Record({
    $id: Now.ID['pivot-module-support-requests'],
    table: 'sys_app_module',
    data: { title: 'Support Requests', application: pivotMenu, link_type: 'FILTER', name: 'x_enno_pivot_support_request', filter: 'ORDERBYDESCsys_created_on', hint: 'Requests sent from Contact Support', roles: ['x_enno_pivot.admin'], active: true, order: 390 },
})

// Store certification: "App Privacy Policy" in the PIVOT application menu, for every PIVOT role.
// Opens the workspace on the Privacy Policy view (deep link ?view=privacy-policy).
Record({
    $id: Now.ID['pivot-module-app-privacy-policy'],
    table: 'sys_app_module',
    data: { title: 'App Privacy Policy', application: pivotMenu, link_type: 'DIRECT', query: 'x_enno_pivot_workspace.do?view=privacy-policy', hint: 'How PIVOT handles your data', roles: ['x_enno_pivot.viewer'], active: true, order: 120 },
})
