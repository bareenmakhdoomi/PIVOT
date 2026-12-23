await sn_atf.navigate('/x_enno_pivot')

// S252/S253: the instance shows a "Say hello to ServiceNow Otto" onboarding dialog to a new user on portal pages.
// While it is open the page behind it is aria-hidden (role queries fail) and covered (clicks miss), so close it first.
try {
    await waitFor(() => { if (!document.querySelector('.otto-onboarding-modal')) throw new Error('no Otto dialog yet') }, { timeout: 8000 })
    const ottoClose = document.querySelector('.otto-onboarding-modal button.close')
    if (ottoClose) await user.click(ottoClose)
    await waitFor(() => expect(document.querySelector('.otto-onboarding-modal')).toBeNull(), { timeout: 3000 })
} catch (e) {
    // no Otto dialog for this user, or it did not close on the click: cleared below
}
// Whatever happened above, leave no Otto dialog, backdrop or aria-hidden page behind it.
document.querySelectorAll('.otto-onboarding-modal, .modal-backdrop').forEach((el) => el.remove())
document.body.classList.remove('modal-open')
document.querySelectorAll('body > [aria-hidden="true"]').forEach((el) => el.removeAttribute('aria-hidden'))

const voButton = await screen.findBySelector('.navbtn[data-view="Value & Opportunities"]')
await user.click(voButton)

const searchInput = await screen.findBySelector('#voSearch')
await user.type(searchInput, 'ATF STRY0015440 Viewer opportunity')

const viewerRow = await screen.findByText(/ATF STRY0015440 Viewer opportunity/)
await user.click(viewerRow)

await screen.findBySelector('#modalTitle')
const readOnlyNotice = await screen.findByText('Only analysts and admins can work opportunities.', { exact: true })
expect(readOnlyNotice).toBeVisible()

const forbiddenSelectors = [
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
]
for (const selector of forbiddenSelectors) {
    expect(document.querySelector(selector)).toBeNull()
}

await user.click(await screen.findBySelector('[data-action="closeModal"]'))
await waitFor(() => expect(document.querySelector('#modalTitle')).toBeNull())
