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

const libraryButton = await screen.findBySelector('.navbtn[data-view="Capability Library"]')
await user.click(libraryButton)

const capability = await screen.findByText('00000 ATF viewer readonly capability', { exact: true })
expect(capability).toBeVisible()

const family = screen.getBySelector('#capForm select[name="family"]')
await waitFor(() => expect(family).toBeDisabled())

const linkedAppLabel = await screen.findByText('Linked app', { exact: true })
expect(linkedAppLabel).toBeVisible()
const linkedAppName = await screen.findByText('00001 ATF viewer linked installed app', { exact: true })
expect(linkedAppName).toBeVisible()
expect(await screen.queryByRole('combobox', { name: 'Linked app' })).toBeNull()
expect(await screen.queryByRole('button', { name: /^Needs mapping/ })).toBeNull()
