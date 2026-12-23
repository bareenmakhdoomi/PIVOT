await sn_atf.navigate('/x_enno_pivot')

// S252: the instance shows a "Say hello to ServiceNow Otto" onboarding dialog to a new user on portal pages.
// While it is open the page behind it is hidden from role queries and clicks, so close it first when it appears.
try {
    await waitFor(() => { if (!document.querySelector('.otto-onboarding-modal')) throw new Error('no Otto dialog yet') }, { timeout: 8000 })
    const ottoClose = document.querySelector('.otto-onboarding-modal button.close')
    if (ottoClose) await user.click(ottoClose)
    await waitFor(() => expect(document.querySelector('.otto-onboarding-modal')).toBeNull())
} catch (e) {
    // no Otto dialog on this instance or for this user
}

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
