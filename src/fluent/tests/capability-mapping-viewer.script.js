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
