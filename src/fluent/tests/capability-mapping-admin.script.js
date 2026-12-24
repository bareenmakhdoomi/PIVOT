await sn_atf.navigate('/x_enno_pivot')

// S252–S256: the Otto welcome dialog is marked dismissed for the test user in the step before this one.
// Note: this script runs in the test runner; `document` is the runner, the PIVOT page is reached through
// `screen` queries and sn_atf.evaluate (which runs in the test frame).
// Wait until PIVOT has loaded its data and drawn the first view; a sidebar click before that is lost.
await waitFor(() => expect(screen.queryBySelector('#main .h1')).not.toBeNull(), { timeout: 60000 }) // S260: PIVOT sometimes takes over 20 s to load
// Fallback: if the Otto dialog still appears, remove it so it cannot cover the PIVOT page.
await sn_atf.evaluate(() => {
    document.querySelectorAll('.otto-onboarding-modal, [uib-modal-backdrop]').forEach((el) => el.remove()) // never PIVOT's own .modal-backdrop dialogs
    document.body.classList.remove('modal-open')
    // S259: switch off reveal animations so visibility checks do not catch a card mid-fade (opacity 0)
    const noAnim = document.createElement('style')
    noAnim.textContent = '*,*::before,*::after{animation:none!important;transition:none!important}'
    document.head.appendChild(noAnim)
    document.querySelectorAll('body > [aria-hidden="true"]').forEach((el) => el.removeAttribute('aria-hidden'))
})

const libraryButton = await screen.findBySelector('.navbtn[data-view="Capability Library"]')
await user.click(libraryButton)

await waitFor(() => expect(screen.queryBySelector('button.btn[data-action="needsMapping"]')).not.toBeNull(), { timeout: 10000 })
const mappingButton = screen.getBySelector('button.btn[data-action="needsMapping"]')
await user.click(mappingButton)

for (const name of [
    'ATF mapping capability one',
    'ATF mapping capability two',
    'ATF mapping capability three',
]) {
    const checkbox = await screen.findBySelector('.modal input.mapChk[aria-label="Select ' + name + '"]')
    await user.click(checkbox)
}

const family = screen.getBySelector('#mapFamily')
await user.selectOptions(family, ['itsm'])

const applyButton = await screen.findBySelector('.modal [data-action="applyMap"]')
expect(applyButton).toHaveTextContent('Set family for 3 selected')
await user.click(applyButton)

for (const name of [
    'ATF mapping capability one',
    'ATF mapping capability two',
    'ATF mapping capability three',
]) {
    // S257: check inside the mapping dialog only; the Capability Library behind it still shows the record by name
    // S258: a mapped capability has no checkbox left in the dialog (the dialog shows the rest, or its empty state)
    await waitFor(() => expect(screen.queryBySelector('.modal input.mapChk[aria-label="Select ' + name + '"]')).toBeNull(), { timeout: 10000 })
}
