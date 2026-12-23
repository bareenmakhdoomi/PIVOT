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

const mappingButton = await screen.findBySelector('[data-action="needsMapping"]')
await user.click(mappingButton)

for (const name of [
    'ATF mapping capability one',
    'ATF mapping capability two',
    'ATF mapping capability three',
]) {
    const checkbox = await screen.findByRole('checkbox', { name: 'Select ' + name, exact: true })
    await user.click(checkbox)
}

const family = screen.getBySelector('#mapFamily')
await user.selectOptions(family, ['itsm'])

const applyButton = await screen.findByRole('button', { name: 'Set family for 3 selected', exact: true })
await user.click(applyButton)

for (const name of [
    'ATF mapping capability one',
    'ATF mapping capability two',
    'ATF mapping capability three',
]) {
    await waitFor(async () => expect(await screen.queryByText(name, { exact: true })).toBeNull())
}
