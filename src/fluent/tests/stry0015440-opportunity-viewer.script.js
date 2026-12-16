await sn_atf.navigate('/x_enno_pivot')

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
