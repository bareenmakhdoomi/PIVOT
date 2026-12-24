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

const voButton = await screen.findBySelector('.navbtn[data-view="Value & Opportunities"]')
await user.click(voButton)

const searchInput = await screen.findBySelector('#voSearch')
await user.type(searchInput, 'ATF STRY0015440')

// 1. Accept opportunity 1
const acceptRow = await screen.findByText(/ATF STRY0015440 Accept opportunity/, {}, { timeout: 15000 })
await user.click(acceptRow)
const acceptButton = await screen.findBySelector('.modal [data-action="accept"]')
await user.click(acceptButton)
// S259: the server call can take more than findByText's 1-second default; wait up to 15 s
const waitForText = (re) => waitFor(() => expect(screen.getAllByText(re).length).toBeGreaterThan(0), { timeout: 15000 })
await waitForText(/^Accepted\./)
await user.click(await screen.findBySelector('.modal-head [data-action="closeModal"]'))
await waitFor(() => expect(screen.queryBySelector('#modalTitle')).toBeNull())

// 2. Assign opportunity 2 to the impersonated analyst
const assignRow = await screen.findByText(/ATF STRY0015440 Assign opportunity/, {}, { timeout: 15000 })
await user.click(assignRow)
const assignSelect = await screen.findBySelector('#assignSel')
const analystOption = Array.from(assignSelect.querySelectorAll('option')).find((opt) =>
    opt.textContent && opt.textContent.indexOf('ATF STRY0015440 Analyst') === 0
)
expect(analystOption).toBeTruthy()
await user.selectOptions(assignSelect, [analystOption.value])
const assignButton = await screen.findBySelector('.modal [data-action="assign"]')
await user.click(assignButton)
await waitForText(/Assigned to ATF STRY0015440 Analyst\./)
await user.click(await screen.findBySelector('.modal-head [data-action="closeModal"]'))
await waitFor(() => expect(screen.queryBySelector('#modalTitle')).toBeNull())

// 3. Reject opportunity 3 (verify rejection rule first, then reject with a valid reason)
const rejectRow = await screen.findByText(/ATF STRY0015440 Reject opportunity/, {}, { timeout: 15000 })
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
await waitForText(/Rejected: ATF STRY0015440: not applicable to current scope/)
await user.click(await screen.findBySelector('.modal-head [data-action="closeModal"]'))
await waitFor(() => expect(screen.queryBySelector('#modalTitle')).toBeNull())
