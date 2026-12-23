await sn_atf.navigate('/x_enno_pivot')

// S252–S256: the Otto welcome dialog is marked dismissed for the test user in the step before this one.
// Note: this script runs in the test runner; `document` is the runner, the PIVOT page is reached through
// `screen` queries and sn_atf.evaluate (which runs in the test frame).
// Wait until PIVOT has loaded its data and drawn the first view; a sidebar click before that is lost.
await waitFor(() => expect(screen.queryBySelector('#main .h1')).not.toBeNull(), { timeout: 20000 })
// Fallback: if the Otto dialog still appears, remove it so it cannot cover the PIVOT page.
await sn_atf.evaluate(() => {
    document.querySelectorAll('.otto-onboarding-modal, [uib-modal-backdrop]').forEach((el) => el.remove()) // never PIVOT's own .modal-backdrop dialogs
    document.body.classList.remove('modal-open')
    document.querySelectorAll('body > [aria-hidden="true"]').forEach((el) => el.removeAttribute('aria-hidden'))
})

const libraryButton = await screen.findBySelector('.navbtn[data-view="Capability Library"]')
await user.click(libraryButton)

// S258: the name can also sit in hidden markup (search index, drawer); require one visible copy
const visibleText = async (text) => waitFor(() => expect(screen.getAllByText(text, { exact: true }).some((el) => isVisible(el))).toBe(true), { timeout: 10000 })
await visibleText('00000 ATF viewer readonly capability')

const family = screen.getBySelector('#capForm select[name="family"]')
await waitFor(() => expect(family).toBeDisabled())

await visibleText('Linked app')
await visibleText('00001 ATF viewer linked installed app')
// S257: selector checks; role queries over the whole Capability Library page took longer than the step timeout
expect(screen.queryBySelector('#capForm select[name*="linked"]')).toBeNull()
expect(screen.queryBySelector('button.btn[data-action="needsMapping"]')).toBeNull()
