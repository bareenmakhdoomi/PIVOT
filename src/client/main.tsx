// PIVOT workspace entry point (UI page x_enno_pivot_workspace.do).
// Loads the approved Concept 27 shell, reads the PIVOT data through the workspace REST API
// (platform session, ACLs applied on the server) and starts the workspace.
import { CSS } from './pivot/styles.js'
import { SHELL } from './pivot/shell.js'
import { createPV, createApi } from './pivot/live-store.js'
import { startWorkspace } from './pivot/workspace.js'
import { watchIcons } from './pivot/icons.js'

const API_BASE = '/api/x_enno_pivot/v1/workspace'

function escapeHtml(s: string) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string)
}

function boot() {
    const style = document.createElement('style')
    style.textContent = CSS
    document.head.appendChild(style)
    const root = document.getElementById('root') || document.body
    watchIcons(document.body) // every <i data-icon> placeholder becomes a Lucide SVG (pivot/icons.js), dialogs and toasts included
    root.innerHTML = SHELL
    const main = document.getElementById('main') as HTMLElement
    main.innerHTML = '<section class="panel"><div class="empty-state" role="status"><b>Loading PIVOT…</b><p class="record-desc">Reading capabilities, assessments, opportunities and outcomes.</p></div></section>'
    const api = createApi(API_BASE)
    api.load()
        .then((snapshot: any) => startWorkspace(createPV(snapshot, api)))
        .catch((err: Error & { noAccess?: boolean }) => {
            // PIV-008.02 AC 3: no PIVOT role → a clear message and no data (the API returned 403 and nothing else)
            const title = err && err.noAccess ? 'You do not have access to PIVOT' : 'PIVOT could not load.'
            main.innerHTML =
                '<section class="panel"><div class="empty-state" role="alert"><b>' + title + '</b><p class="record-desc">' +
                escapeHtml((err && err.message) || 'Unknown error.') +
                '</p>' + (err && err.noAccess ? '' : '<button class="btn primary" id="pivotRetry" type="button">Try again</button>') + '</div></section>'
            const retry = document.getElementById('pivotRetry')
            if (retry) retry.addEventListener('click', () => window.location.reload())
        })
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot)
else boot()
