// Contact Support (certification: Contact Support module). A PIVOT user sends a support request from the
// workspace: it is stored in x_enno_pivot_support_request (with attachments) and event
// x_enno_pivot.support_request emails it to the EnableNow support address (property support_email;
// critical requests also go to support_critical_email).
import { gs, GlideRecord, GlideSysAttachment } from '@servicenow/glide'
import { SCOPE } from './rules.ts'

const TABLE = SCOPE + '_support_request'
export const EVENT_SUPPORT = SCOPE + '.support_request'
export const ISSUE_TYPES = ['assessment', 'discovery', 'access', 'documentation', 'other']
export const PRIORITIES = ['critical', 'high', 'medium', 'low']
export const ALLOWED_EXT = ['jpg', 'jpeg', 'png', 'pdf', 'log', 'txt', 'zip', 'csv']
export const MAX_FILES = 3
export const MAX_BYTES = 5 * 1024 * 1024 // all files together
const EMAIL_RE = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[A-Za-z]{2,}$/

type Result = { ok: boolean; [k: string]: any }
const blank = (v: unknown) => v === undefined || v === null || String(v).trim() === ''
const text = (v: unknown, max: number) => String(v === undefined || v === null ? '' : v).trim().slice(0, max)

export function isEmail(v: unknown): boolean { return EMAIL_RE.test(String(v || '').trim()) }

/** Size in bytes of a base64 string (without data: prefix). */
export function base64Bytes(b64: string): number {
    const s = String(b64 || '').replace(/\s/g, '')
    const pad = s.endsWith('==') ? 2 : s.endsWith('=') ? 1 : 0
    return Math.max(0, Math.floor(s.length * 3 / 4) - pad)
}

/** Field checks shared with the tests. Returns field → message. */
export function validateSupport(f: any): { [k: string]: string } {
    const e: { [k: string]: string } = {}
    if (blank(f.full_name)) e.full_name = 'Enter your full name.'
    if (blank(f.email)) e.email = 'Enter your email address.'
    else if (!isEmail(f.email)) e.email = 'Enter a valid email address, for example name@company.com.'
    if (ISSUE_TYPES.indexOf(String(f.issue_type || '')) < 0) e.issue_type = 'Choose an issue type.'
    if (PRIORITIES.indexOf(String(f.priority || '')) < 0) e.priority = 'Choose a priority level.'
    if (blank(f.subject)) e.subject = 'Enter a short subject.'
    if (String(f.description || '').trim().length < 20) e.description = 'Describe the issue in at least 20 characters.'
    const files = Array.isArray(f.attachments) ? f.attachments : []
    if (files.length > MAX_FILES) e.attachments = 'Attach up to ' + MAX_FILES + ' files.'
    else {
        let total = 0
        for (let i = 0; i < files.length; i++) {
            const name = String((files[i] && files[i].name) || ''), ext = name.split('.').pop()!.toLowerCase()
            if (!name || name.indexOf('.') < 0 || ALLOWED_EXT.indexOf(ext) < 0) { e.attachments = '"' + name + '" is not an allowed file type. Use ' + ALLOWED_EXT.join(', ').toUpperCase() + '.'; break }
            total += base64Bytes(files[i].data)
        }
        if (!e.attachments && total > MAX_BYTES) e.attachments = 'Attachments are larger than 5 MB in total.'
    }
    return e
}

function prop(short: string, def: string) { return String(gs.getProperty(SCOPE + '.' + short, def) || def) }

/** Creates the support request, stores the attachments and queues the email. */
export function submitSupport(f: any): Result {
    if (!gs.hasRole(SCOPE + '.viewer')) return { ok: false, error: 'You need a PIVOT role to contact support.' }
    const e = validateSupport(f || {})
    if (Object.keys(e).length) return { ok: false, errors: e }
    const gr = new GlideRecord(TABLE)
    gr.initialize()
    gr.setValue('full_name', text(f.full_name, 100))
    gr.setValue('email', text(f.email, 100))
    gr.setValue('issue_type', String(f.issue_type))
    gr.setValue('priority', String(f.priority))
    gr.setValue('subject', text(f.subject, 160))
    gr.setValue('description', text(f.description, 4000))
    gr.setValue('opened_by', gs.getUserID())
    const to = [prop('support_email', 'contact@enablenow.com')]
    if (String(f.priority) === 'critical') to.push(prop('support_critical_email', 'appsupport@enablenow.com'))
    const recipients = to.filter((x, i) => x && to.indexOf(x) === i).join(',')
    gr.setValue('sent_to', recipients)
    const id = gr.insert()
    if (!id) return { ok: false, error: 'The request was not saved. Try again, or email ' + to[0] + '.' }
    const files = Array.isArray(f.attachments) ? f.attachments : []
    let attached = 0
    for (let i = 0; i < files.length; i++) {
        try {
            const a = new GlideSysAttachment()
            const r = a.writeBase64(gr, String(files[i].name).slice(0, 100), String(files[i].type || 'application/octet-stream'), String(files[i].data || ''))
            if (r) attached++
        } catch (ex) { gs.warn('PIVOT support request ' + gr.getValue('number') + ': attachment not stored: ' + ex) }
    }
    gs.eventQueue(EVENT_SUPPORT, gr, recipients, String(f.email || ''))
    const number = String(gr.getValue('number') || '')
    const lost = files.length - attached
    return {
        ok: true, number, sentTo: recipients,
        note: 'Request ' + number + ' sent to EnableNow support. They reply to ' + text(f.email, 100) + '.' + (lost ? ' ' + lost + ' attachment' + (lost > 1 ? 's were' : ' was') + ' not stored.' : ''),
    }
}
