import { test, expect } from '@playwright/test'
import { signIn, adminApi, makeTestOpportunity, removeTestRecords, credentials } from './helpers'

// STRY0015440 – Role tests for opportunity management (dialog + API, analyst & viewer).

test.describe('STRY0015440 Opportunity role tests', () => {
    const created: Array<{ capId: string; oppId: string; number: string }> = []

    test.afterEach(async () => {
        if (!created.length) return
        const api = await adminApi()
        while (created.length) {
            const ids = created.pop()!
            await removeTestRecords(api, ids)
        }
    })

    test('analyst accepts, assigns, and rejects three opportunities; records and activity are updated @smoke', async ({ page }) => {
        const analystCreds = credentials('analyst')
        test.skip(!analystCreds || !credentials('admin'), 'analyst and admin credentials are required')

        const api = await adminApi()
        const oppAccept = await makeTestOpportunity(api)
        const oppAssign = await makeTestOpportunity(api)
        const oppReject = await makeTestOpportunity(api)
        created.push(oppAccept, oppAssign, oppReject)

        await signIn(page, 'analyst')

        // 1. Accept first opportunity
        await page.goto('/x_enno_pivot_workspace.do?opp=' + oppAccept.number)
        await page.locator('[data-action="accept"]').click()
        await expect(page.locator('.activity')).toContainText('Accepted.')

        // 2. Assign second opportunity
        await page.goto('/x_enno_pivot_workspace.do?opp=' + oppAssign.number)
        const assignSelect = page.locator('#assignSel')
        const firstAssigneeValue = await assignSelect.locator('option:not([value=""])').first().getAttribute('value')
        expect(firstAssigneeValue).toBeTruthy()
        await assignSelect.selectOption(firstAssigneeValue!)
        await page.locator('[data-action="assign"]').click()
        await expect(page.locator('.activity')).toContainText('Assigned to ')

        // 3. Reject third opportunity (with rejection rule check first, then valid reason)
        const reason = 'UI role test: not applicable to current roadmap'
        await page.goto('/x_enno_pivot_workspace.do?opp=' + oppReject.number)
        await page.locator('[data-action="toggleReject"]').click()
        await page.locator('#rejectForm button[type="submit"]').click()
        await expect(page.locator('#err-rejection_reason')).toContainText('Please enter a rejection reason')
        await page.locator('#f-rejection_reason').fill(reason)
        await page.locator('#rejectForm button[type="submit"]').click()
        await expect(page.locator('.activity')).toContainText('Rejected: ' + reason)

        // Verify all three records and their activity_log entries via Table API
        const getRecord = async (oppId: string) => {
            const res = await api.get(`/api/now/table/x_enno_pivot_opportunity/${oppId}?sysparm_fields=state,assigned_to,rejection_reason,activity_log`)
            expect(res.ok()).toBeTruthy()
            return (await res.json()).result
        }

        const r1 = await getRecord(oppAccept.oppId)
        expect(r1.state).toBe('accepted')
        expect(JSON.parse(r1.activity_log || '[]').some((a: any) => a.text === 'Accepted.')).toBe(true)

        const r2 = await getRecord(oppAssign.oppId)
        const assignedVal = typeof r2.assigned_to === 'object' ? r2.assigned_to?.value : r2.assigned_to
        expect(assignedVal).toBe(firstAssigneeValue)
        expect(JSON.parse(r2.activity_log || '[]').some((a: any) => String(a.text || '').startsWith('Assigned to '))).toBe(true)

        const r3 = await getRecord(oppReject.oppId)
        expect(r3.state).toBe('rejected')
        expect(r3.rejection_reason).toBe(reason)
        expect(JSON.parse(r3.activity_log || '[]').some((a: any) => a.text === 'Rejected: ' + reason)).toBe(true)
    })

    test('viewer sees no action controls in the opportunity dialog and reject API returns an error @smoke', async ({ page }) => {
        test.skip(!credentials('viewer') || !credentials('admin'), 'viewer and admin credentials are required')

        const api = await adminApi()
        const opp = await makeTestOpportunity(api)
        created.push(opp)

        await signIn(page, 'viewer')
        await page.goto('/x_enno_pivot_workspace.do?opp=' + opp.number)

        await expect(page.locator('#modalTitle')).toBeVisible()
        await expect(page.getByText('Only analysts and admins can work opportunities.')).toBeVisible()

        for (const selector of [
            '[data-action="accept"]',
            '[data-action="start"]',
            '[data-action="done"]',
            '[data-action="toggleReject"]',
            '[data-action="reopen"]',
            '[data-action="assign"]',
            '#assignSel',
            '#scoreForm',
            '#rejectForm',
            '#noteForm',
        ]) {
            await expect(page.locator(selector)).toHaveCount(0)
        }

        // Call reject API as the viewer and verify an error is returned
        const apiResult = await page.evaluate(async (oppNumber) => {
            const headers: Record<string, string> = { 'Content-Type': 'application/json', Accept: 'application/json' }
            const ck = (window as any).g_ck
            if (ck) headers['X-UserToken'] = ck
            const res = await fetch('/api/x_enno_pivot/v1/workspace/action', {
                method: 'POST',
                credentials: 'same-origin',
                headers,
                body: JSON.stringify({
                    action: 'reject',
                    number: oppNumber,
                    reason: 'Viewer should not be able to reject this opportunity',
                }),
            })
            return { status: res.status, body: await res.json() }
        }, opp.number)

        expect(apiResult.body.ok).toBe(false)
        expect(apiResult.body.error).toBe('Only analysts and admins can work opportunities.')

        // Verify record remains untouched
        const check = await api.get(`/api/now/table/x_enno_pivot_opportunity/${opp.oppId}?sysparm_fields=state,rejection_reason`)
        const saved = (await check.json()).result
        expect(saved.state).toBe('open')
        expect(saved.rejection_reason || '').toBe('')
    })
})
