await sn_atf.navigate('/x_enno_pivot')

// S252–S254: the instance shows a "Say hello to ServiceNow Otto" onboarding dialog to a new user on portal pages,
// sometimes several seconds after the page loads. While it is open the page behind it is aria-hidden (role queries
// fail) and covered (clicks miss). Remove it whenever it appears, for the whole test.
const clearOtto = () => {
    document.querySelectorAll('.otto-onboarding-modal, [uib-modal-backdrop]').forEach((el) => el.remove()) // never PIVOT's own .modal-backdrop dialogs
    if (document.body.classList.contains('modal-open')) document.body.classList.remove('modal-open')
    document.querySelectorAll('body > [aria-hidden="true"]').forEach((el) => el.removeAttribute('aria-hidden'))
}
new MutationObserver(clearOtto).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-hidden', 'class'] })
try {
    await waitFor(() => { if (!document.querySelector('.otto-onboarding-modal')) throw new Error('no Otto dialog yet') }, { timeout: 8000 })
} catch (e) {
    // no Otto dialog yet; the observer removes it if it appears later
}
clearOtto()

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

await user.click(await screen.findBySelector('.modal-head [data-action="closeModal"]'))
await waitFor(() => expect(document.querySelector('#modalTitle')).toBeNull())
