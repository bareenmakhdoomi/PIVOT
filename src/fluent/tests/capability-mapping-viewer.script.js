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

// S258: the name can also sit in hidden markup (search index, drawer); require one visible copy
const visibleText = async (text) => waitFor(() => expect(screen.getAllByText(text, { exact: true }).some((el) => isVisible(el))).toBe(true), { timeout: 10000 })
await visibleText('00000 ATF viewer readonly capability')

const family = screen.getBySelector('#capForm select[name="family"]')
await waitFor(() => expect(family).toBeDisabled())

await visibleText('Linked app')
await visibleText('00001 ATF viewer linked installed app')
// S257: selector checks; role queries over the whole Capability Library page took longer than the step timeout
// S259: a subscription record shows "Linked installed app" as a disabled select for viewers; it must not be editable
const linkedSelect = screen.queryBySelector('#capForm select[name="linked_app"]')
if (linkedSelect) expect(linkedSelect).toBeDisabled()
expect(screen.queryBySelector('button.btn[data-action="needsMapping"]')).toBeNull()
