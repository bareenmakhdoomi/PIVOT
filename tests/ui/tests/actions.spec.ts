import { test, expect } from '@playwright/test'
import { signIn, openWorkspace, goTo, adminApi, makeTestOpportunity, removeTestRecords, credentials } from './helpers'

// PIV-071.02 – the browser tests CI runs after each merge. The tests make their own [UI TEST] records through the
// Table API as the admin and remove them afterwards, so no real opportunity is changed.

test.describe('Opportunity actions as analyst @smoke', () => {
    let ids: { capId: string; oppId: string; number: string }
    test.beforeEach(async () => { ids = await makeTestOpportunity(await adminApi()) })
    test.afterEach(async () => { await removeTestRecords(await adminApi(), ids) })

    test('reject without a reason shows the error, with a reason sets Rejected', async ({ page }) => {
        test.skip(!credentials('analyst'), 'analyst credentials not set')
        await signIn(page, 'analyst')
        await page.goto('/x_enno_pivot_workspace.do?opp=' + ids.number)
        await page.locator('[data-action="toggleReject"]').first().click()
        await page.locator('#rejectForm button[type="submit"]').click()
        await expect(page.locator('#err-rejection_reason')).toContainText('Please enter a rejection reason')
        await page.locator('#f-rejection_reason').fill('UI test: not relevant for this capability')
        await page.locator('#rejectForm button[type="submit"]').click()
        await expect(page.getByText('Rejected. It will not be reopened automatically by later runs.')).toBeVisible()
        const api = await adminApi()
        const r = await api.get('/api/now/table/x_enno_pivot_opportunity/' + ids.oppId + '?sysparm_fields=state')
        expect((await r.json()).result.state).toBe('rejected')
    })

    test('editing scores changes the priority', async ({ page }) => {
        test.skip(!credentials('analyst'), 'analyst credentials not set')
        await signIn(page, 'analyst')
        await page.goto('/x_enno_pivot_workspace.do?opp=' + ids.number)
        await page.locator('#f-value').fill('5')
        await page.locator('#f-effort').fill('1')
        await expect(page.locator('#scoreForm .preview-line')).toContainText('5 ÷ 1 = 5')
        await page.locator('#scoreForm button[type="submit"]').click()
        const api = await adminApi()
        await expect.poll(async () => (await (await api.get('/api/now/table/x_enno_pivot_opportunity/' + ids.oppId + '?sysparm_fields=priority')).json()).result.priority).toBe('5')
    })

    test('roadmap: an item moves inside its column', async ({ page }) => {
        test.skip(!credentials('analyst'), 'analyst credentials not set')
        await signIn(page, 'analyst', 'Roadmap')
        const down = page.locator('[data-move="down"]:not([disabled])').first()
        test.skip(await down.count() === 0, 'no roadmap column with two items yet – run an assessment first')
        const num = await down.getAttribute('data-num')
        await down.click()
        await expect(page.locator(`[data-move="up"][data-num="${num}"]`)).toBeEnabled()
    })
})

test.describe('Run Now', () => {
    test('a viewer sees Run Now disabled with the admin-only reason', async ({ page }) => {
        test.skip(!credentials('viewer'), 'viewer credentials not set')
        await signIn(page, 'viewer', 'Assessments')
        const button = page.locator('[data-action="runNow"]').first()
        await expect(button).toBeDisabled()
        await expect(button).toHaveAttribute('title', 'Only PIVOT admins can start an assessment.')
    })

    test('an analyst sees Run Now disabled with the reason in both views', async ({ page }) => {
        test.skip(!credentials('analyst'), 'analyst credentials not set')
        await signIn(page, 'analyst', 'Assessments')
        for (const view of ['Assessments', 'Analytics Studio']) {
            if (view === 'Analytics Studio') await goTo(page, view)
            const button = page.locator('[data-action="runNow"]').first()
            await expect(button).toBeDisabled()
            await expect(button).toHaveAttribute('aria-disabled', 'true')
            await expect(button).toHaveAttribute('title', 'Only PIVOT admins can start an assessment.')
            await expect(page.getByText('Only PIVOT admins can start an assessment.', { exact: true })).toBeVisible()
        }
        const response = await page.evaluate(async () => {
            const result = await fetch('/api/x_enno_pivot/v1/workspace/action', {
                method: 'POST',
                credentials: 'same-origin',
                headers: {
                    'Content-Type': 'application/json',
                    'X-UserToken': (window as Window & { g_ck?: string }).g_ck || '',
                },
                body: JSON.stringify({ action: 'runNow' }),
            })
            return { status: result.status, body: await result.json() }
        })
        const body = response.body.result || response.body
        expect(response.status).toBe(200)
        expect(body).toMatchObject({ ok: false, error: 'Only PIVOT admins can start a run.' })
    })

    test('admin confirmation explains the run from Assessments and Analytics Studio', async ({ page }) => {
        test.skip(!credentials('admin'), 'admin credentials not set')
        await signIn(page, 'admin', 'Assessments')
        for (const view of ['Assessments', 'Analytics Studio']) {
            if (view === 'Analytics Studio') await goTo(page, view)
            const button = page.locator('[data-action="runNow"]').first()
            test.skip(await button.isDisabled(), 'an assessment is already running')
            await button.click()
            const dialog = page.locator('.modal[role="dialog"]')
            await expect(dialog.locator('#modalTitle')).toHaveText('Start an assessment now?')
            await expect(dialog).toContainText('10 steps in the background')
            await expect(dialog).toContainText('start, discover, measure')
            await expect(dialog).toContainText('notify and complete')
            await expect(dialog).toContainText('Only one assessment can run at a time')
            await expect(dialog).toContainText('you (the admin who starts it)')
            await dialog.getByRole('button', { name: 'Cancel' }).click()
        }
    })

    test('a server overlap refusal remains visible in the confirmation dialog', async ({ page }) => {
        test.skip(!credentials('admin'), 'admin credentials not set')
        await signIn(page, 'admin', 'Assessments')
        let runRequests = 0
        await page.route('**/api/x_enno_pivot/v1/workspace/action', async (route) => {
            if (route.request().method() === 'POST' && route.request().postDataJSON()?.action === 'runNow') {
                runRequests++
                await new Promise(resolve => setTimeout(resolve, 100))
                await route.fulfill({
                    status: 200,
                    contentType: 'application/json',
                    body: JSON.stringify({
                        ok: false,
                        error: 'Assessment PVA0001043 is already running. Only one assessment can run at a time.',
                    }),
                })
                return
            }
            await route.continue()
        })
        const runButton = page.locator('[data-action="runNow"]').first()
        test.skip(await runButton.isDisabled(), 'an assessment is already running')
        await runButton.click()
        const dialog = page.locator('.modal[role="dialog"]')
        await dialog.locator('[data-action="startRun"]').click()
        await expect(dialog.locator('[data-action="startRun"]')).toBeDisabled()
        await expect(dialog.locator('[role="alert"]')).toHaveText(
            'Assessment PVA0001043 is already running. Only one assessment can run at a time.',
        )
        await expect(dialog.locator('[data-action="startRun"]')).toBeDisabled()
        expect(runRequests).toBe(1)
    })

    test('as admin, starting a run opens its live dialog and the run completes', async ({ page }) => {
        test.skip(!credentials('admin') || process.env.PIVOT_SKIP_RUN === '1', 'admin credentials not set or full run skipped')
        test.setTimeout(20 * 60_000) // a full assessment run takes a few minutes
        await signIn(page, 'admin', 'Assessments')
        await page.locator('[data-action="runNow"]').first().click()
        const confirmation = page.locator('.modal[role="dialog"]')
        await expect(confirmation.locator('#modalTitle')).toHaveText('Start an assessment now?')
        await confirmation.locator('[data-action="startRun"]').click()
        await expect(page.locator('.toast')).toHaveText(/^PVA\d+ started\. Progress is shown live\.$/)
        const runDialog = page.locator('.modal[role="dialog"]')
        const number = (await runDialog.locator('#modalTitle').innerText()).trim()
        expect(number).toMatch(/^PVA\d+$/)
        await expect(runDialog).toContainText('ASSESSMENT RUN')
        await expect(runDialog).toContainText(new RegExp(number))
        const runButton = page.locator('[data-action="runNow"]').first()
        await expect(runButton).toBeDisabled()
        await expect(runButton).toContainText('Running ' + number + '…')
        await runDialog.locator('[data-action="closeModal"]').click()
        const progressCard = page.locator('.run-card').first()
        await expect(progressCard).toContainText(number + ' is running', { timeout: 30_000 })
        await expect(progressCard.locator('.run-card-title span')).toContainText(/Step \d+ of 10/)
        await expect(progressCard.locator('.run-msg')).not.toBeEmpty()
        await expect(progressCard.locator('.run-bar i')).toHaveAttribute('style', /width:\d+%/)

        const api = await adminApi()
        let last = ''
        const completionToast = expect(page.locator('.toast')).toHaveText(
            number + ' complete. “PIVOT run complete” email sent to PIVOT Admins.',
            { timeout: 18 * 60_000 },
        )
        await goTo(page, 'Dashboard')
        await expect.poll(async () => {
            const r = await api.get('/api/now/table/x_enno_pivot_assessment?sysparm_fields=number,status&sysparm_limit=1&sysparm_query=number=' + encodeURIComponent(number))
            const a = (await r.json()).result[0]
            last = a.number + ' ' + a.status
            return a.status
        }, { timeout: 18 * 60_000, intervals: [10_000] }).toMatch(/^complete/)
        await completionToast
        test.info().annotations.push({ type: 'run', description: last })
        await goTo(page, 'Assessments')
        await expect(page.locator('.run-card')).toHaveCount(0, { timeout: 15_000 })
        const row = page.locator('tr').filter({ hasText: number }).first()
        await expect(row.locator('td').nth(5)).toHaveText(/^\d/)
        await page.locator('#notificationTrigger').click()
        await expect(page.locator('#notificationDrawer')).toBeVisible()
        await expect(page.locator('.notification-list')).toContainText('PIVOT run complete · ' + number)
    })
})

test.describe('Outcome and settings validation', () => {
    test('a new outcome with missing fields shows errors', async ({ page }) => {
        test.skip(!credentials('business_owner'), 'business owner credentials not set')
        await signIn(page, 'business_owner', 'Value & Opportunities')
        await page.locator('[data-out="new"]').first().click()
        await page.locator('form button[type="submit"]').last().click()
        await expect(page.locator('[id^="err-"]').first()).toBeVisible()
        await expect(page.locator('#err-kpi')).toContainText('Name the KPI')
    })

    test('an invalid setting shows an error and is not saved', async ({ page }) => {
        test.skip(!credentials('admin'), 'admin credentials not set')
        await signIn(page, 'admin', 'Settings')
        const field = page.locator('[data-prop="utilization_threshold"]')
        await field.fill('150')
        await page.locator('[data-action="saveSettings"]').first().click()
        await expect(page.getByText(/value(s)? not saved\. See the messages\./)).toBeVisible()
        await page.locator('[data-action="discardSettings"]').first().click()
    })

    test('a viewer has no Settings view', async ({ page }) => {
        test.skip(!credentials('viewer'), 'viewer credentials not set')
        await signIn(page, 'viewer')
        await expect(page.locator('button[data-view="Settings"]')).toHaveCount(0)
    })
})

test('a user without a PIVOT role cannot use the workspace', async ({ page }) => {
    test.skip(!credentials('norole'), 'no-role credentials not set')
    await signIn(page, 'norole').catch(() => undefined)
    await openWorkspace(page).catch(() => undefined)
    await expect(page.locator('[data-action="runNow"], [data-action="saveSettings"]')).toHaveCount(0)
})

test('views open without an error for each role @smoke', async ({ page }) => {
    for (const role of ['admin', 'analyst', 'business_owner', 'viewer'] as const) {
        if (!credentials(role)) continue
        const errors: string[] = []
        page.on('pageerror', (e) => errors.push(role + ': ' + e.message))
        await page.context().clearCookies()
        await signIn(page, role)
        const views = await page.locator('nav button[data-view], .navbtn[data-view]').evaluateAll((b) => [...new Set(b.map((x) => x.getAttribute('data-view')))])
        for (const v of views) await goTo(page, v as string)
        expect(errors, 'script errors while opening the views').toEqual([])
    }
})
