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
await user.type(searchInput, 'ATF STRY0015440')

// 1. Accept opportunity 1
const acceptRow = await screen.findByText(/ATF STRY0015440 Accept opportunity/)
await user.click(acceptRow)
const acceptButton = await screen.findBySelector('.modal [data-action="accept"]')
await user.click(acceptButton)
await screen.findByText('Accepted.', { exact: true })
await user.click(await screen.findBySelector('.modal-head [data-action="closeModal"]'))
await waitFor(() => expect(document.querySelector('#modalTitle')).toBeNull())

// 2. Assign opportunity 2 to the impersonated analyst
const assignRow = await screen.findByText(/ATF STRY0015440 Assign opportunity/)
await user.click(assignRow)
const assignSelect = await screen.findBySelector('#assignSel')
const analystOption = Array.from(assignSelect.querySelectorAll('option')).find((opt) =>
    opt.textContent && opt.textContent.indexOf('ATF STRY0015440 Analyst') === 0
)
expect(analystOption).toBeTruthy()
await user.selectOptions(assignSelect, [analystOption.value])
const assignButton = await screen.findBySelector('.modal [data-action="assign"]')
await user.click(assignButton)
await screen.findByText(/Assigned to ATF STRY0015440 Analyst\./)
await user.click(await screen.findBySelector('.modal-head [data-action="closeModal"]'))
await waitFor(() => expect(document.querySelector('#modalTitle')).toBeNull())

// 3. Reject opportunity 3 (verify rejection rule first, then reject with a valid reason)
const rejectRow = await screen.findByText(/ATF STRY0015440 Reject opportunity/)
await user.click(rejectRow)
const toggleRejectButton = await screen.findBySelector('.modal [data-action="toggleReject"]')
await user.click(toggleRejectButton)

const submitRejectButton = await screen.findBySelector('#rejectForm button[type="submit"]')
await user.click(submitRejectButton)
const reasonError = await screen.findBySelector('#err-rejection_reason')
expect(reasonError.textContent).toContain('Enter a reason of at least 10 characters. It is required to reject (UI policy).')

const reasonInput = await screen.findBySelector('#f-rejection_reason')
await user.type(reasonInput, 'ATF STRY0015440: not applicable to current scope')
await user.click(await screen.findBySelector('#rejectForm button[type="submit"]'))
await screen.findByText('Rejected: ATF STRY0015440: not applicable to current scope', { exact: true })
await user.click(await screen.findBySelector('.modal-head [data-action="closeModal"]'))
await waitFor(() => expect(document.querySelector('#modalTitle')).toBeNull())
