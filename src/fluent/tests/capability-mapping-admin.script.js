await sn_atf.navigate('/x_enno_pivot')

// S252–S255: the Otto welcome dialog is marked dismissed for the test user in the step before this one.
// Fallback: if it still appears, remove it so it cannot cover the PIVOT page.
const clearOtto = () => {
    document.querySelectorAll('.otto-onboarding-modal, [uib-modal-backdrop]').forEach((el) => el.remove()) // never PIVOT's own .modal-backdrop dialogs
    document.body.classList.remove('modal-open')
    document.querySelectorAll('body > [aria-hidden="true"]').forEach((el) => el.removeAttribute('aria-hidden'))
}
await screen.findBySelector('.navbtn[data-view="Dashboard"]')
clearOtto()

const libraryButton = await screen.findBySelector('.navbtn[data-view="Capability Library"]')
await user.click(libraryButton)

const mappingButton = await screen.findBySelector('button.btn[data-action="needsMapping"]')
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
