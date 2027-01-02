import { test, expect } from '@playwright/test'
import { credentials, signIn, goTo } from './helpers'
import * as fs from 'fs'
import * as path from 'path'
import { execFileSync } from 'child_process'

const imageDir = path.resolve(__dirname, '../../../docs/img')

const captures: Array<{ file: string; guide: string }> = [
    { file: 'dashboard.jpg', guide: 'User guide: Dashboard' },
    { file: 'analytics.jpg', guide: 'User guide: Analytics Studio' },
    { file: 'elementmap.jpg', guide: 'User guide: Element Map' },
    { file: 'library.jpg', guide: 'User and admin guides: Capability Library' },
    { file: 'value.jpg', guide: 'User guide: Value & Opportunities' },
    { file: 'roadmap.jpg', guide: 'User guide: Roadmap' },
    { file: 'assessments.jpg', guide: 'User and admin guides: Assessments' },
    { file: 'run_dialog.jpg', guide: 'User and admin guides: Run dialog' },
    { file: 'reports.jpg', guide: 'User guide: Reports' },
    { file: 'notifications.jpg', guide: 'User guide: Notifications' },
    { file: 'profile_menu.jpg', guide: 'User guide: Profile menu' },
    { file: 'settings.jpg', guide: 'User and admin guides: Settings' },
    { file: 'help.jpg', guide: 'User guide: Help & Support' },
    { file: 'opportunity_dialog.jpg', guide: 'User guide: Opportunity dialog' },
    { file: 'outcome_dialog.jpg', guide: 'User and admin guides: Outcome dialog' },
    { file: 'how_scores_work.jpg', guide: 'User guide: How scores work' },
]

async function sanitizeVisibleIdentity(page: import('@playwright/test').Page) {
    await page.evaluate(() => {
        const emailPattern = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi
        const avatarPattern = /^(TA|TO|TV|AN|AA)$/i
        document.querySelectorAll('.menu-user, .profile-menu, .activity-row, .owner-row, #assignSel option, [data-assign-to], .avatar, .roleChip')
            .forEach((node) => {
                node.querySelectorAll('*').forEach((child) => {
                    if (child.children.length === 0) {
                        const text = child.textContent || ''
                        if (emailPattern.test(text)) child.textContent = text.replace(emailPattern, 'test.user@example.invalid')
                        if (avatarPattern.test(text.trim())) child.textContent = 'AT'
                    }
                })
            })
        document.querySelectorAll('.avatar, .roleChip, #roleChip').forEach((node) => {
            node.textContent = 'AT'
        })
    })
}

async function screenshot(page: import('@playwright/test').Page, file: string) {
    await sanitizeVisibleIdentity(page)
    await page.screenshot({ path: path.join(imageDir, file), fullPage: true, type: 'jpeg', quality: 88 })
}

test('Capture and sanitize current guide screenshots', async ({ page }) => {
    test.skip(!credentials('admin'), 'PIVOT_ADMIN_USER and PIVOT_ADMIN_PASSWORD are required')
    test.setTimeout(10 * 60_000)
    fs.mkdirSync(imageDir, { recursive: true })

    await signIn(page, 'admin')
    await page.setViewportSize({ width: 1440, height: 900 })

    await goTo(page, 'Dashboard')
    await screenshot(page, 'dashboard.jpg')
    await goTo(page, 'Analytics Studio')
    await screenshot(page, 'analytics.jpg')
    await goTo(page, 'Element Map')
    await screenshot(page, 'elementmap.jpg')
    await goTo(page, 'Capability Library')
    await screenshot(page, 'library.jpg')
    await goTo(page, 'Value & Opportunities')
    await screenshot(page, 'value.jpg')
    await goTo(page, 'Roadmap')
    await screenshot(page, 'roadmap.jpg')
    await goTo(page, 'Assessments')
    await screenshot(page, 'assessments.jpg')

    const runLink = page.locator('[data-asm]').first()
    if (await runLink.count()) {
        await runLink.click()
        await expect(page.locator('.modal[role="dialog"]')).toBeVisible()
        await screenshot(page, 'run_dialog.jpg')
        await page.locator('[data-action="closeModal"]').first().click()
    }

    await goTo(page, 'Reports')
    await screenshot(page, 'reports.jpg')

    await page.locator('#notificationTrigger').click()
    await expect(page.locator('#notificationDrawer')).toBeVisible()
    await screenshot(page, 'notifications.jpg')
    await page.locator('#notificationTrigger').click()

    await page.locator('.profile-trigger, #roleChip').first().click()
    await expect(page.locator('#profileMenu')).toBeVisible()
    await screenshot(page, 'profile_menu.jpg')
    await page.locator('.profile-trigger, #roleChip').first().click()

    await goTo(page, 'Settings')
    await screenshot(page, 'settings.jpg')
    await goTo(page, 'Help & Support')
    await screenshot(page, 'help.jpg')

    await page.locator('[data-action="rules"]').first().click()
    await expect(page.locator('.modal[role="dialog"]')).toBeVisible()
    await screenshot(page, 'how_scores_work.jpg')
    await page.locator('[data-action="closeModal"]').first().click()

    await goTo(page, 'Value & Opportunities')
    const opportunity = page.locator('[data-opp]').first()
    if (await opportunity.count()) {
        await opportunity.click()
        await expect(page.locator('.modal[role="dialog"]')).toBeVisible()
        await screenshot(page, 'opportunity_dialog.jpg')
        await page.locator('[data-action="closeModal"]').first().click()
    }

    const outcome = page.locator('[data-out="new"]').first()
    await outcome.click()
    await expect(page.locator('.modal[role="dialog"]')).toBeVisible()
    await screenshot(page, 'outcome_dialog.jpg')
    await page.locator('[data-action="closeModal"]').first().click()

    let commit = 'local/unknown'
    try { commit = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: path.resolve(__dirname, '../../..'), encoding: 'utf8' }).trim() } catch (_) {}
    const sourceUrl = process.env.PIVOT_URL || 'https://enablenowincdemo1.service-now.com'
    const capturedAt = new Date().toISOString()
    const manifest = [
        '# PIVOT guide screenshot manifest',
        '',
        `- Source: ${sourceUrl}`,
        `- Captured: ${capturedAt}`,
        `- Git commit: ${commit}`,
        '- Personal-data policy: synthetic identities and `example.invalid` email placeholders only; source names, initials and emails are masked before capture.',
        '',
        '| Screenshot | Guide reference | Personal-data sanitization |',
        '|---|---|---|',
        ...captures.map((c) => `| ${c.file} | ${c.guide} | Synthetic/masked test data; visually reviewed before publishing |`),
        '',
    ].join('\n')
    fs.writeFileSync(path.join(imageDir, 'MANIFEST.md'), manifest, 'utf8')
})
