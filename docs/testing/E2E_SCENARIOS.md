# End-to-end scenarios

Playwright starts a local server on port 3100 in mock mode. Each test receives an isolated browser context. CI runs the tests against the already built production app. The suite covers first-party UI behavior and leaves external integrations to future approved tests.

| Requested flow                      | Browser coverage or boundary                                                                                                                      |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Demo login and logout               | Reject invalid credentials, accept the fictional account, restore access on reload, and require sign-in again after logout                        |
| Organization and location selection | Choose the initial scope, preserve the requested route when permitted, and verify later workspace changes display scoped records                  |
| Pet registration                    | Save fictional pet metadata. Assert the query-backed row appears before reload and persists afterward                                             |
| Legacy Pets links                   | Follow a `/patients` bookmark or a login link with a legacy destination and verify the guarded flow reaches `/pets` with the saved parameters     |
| Appointment creation                | Add a confirmed appointment through the directory form                                                                                            |
| Clinic overview                     | Book today’s appointment, check in from the schedule, verify status and count updates, use filters and summary links, and switch clinic locations |
| Pet check-in                        | Check in an appointment through its normal action and verify updated status                                                                       |
| Consultation creation               | Create editable draft metadata and reopen it. Structured consultation workflow remains proposed                                                   |
| Prescription draft                  | Create metadata, verify the draft label and open an issued fixture read-only. Medication entry and printable clinical documents remain proposed   |
| Mock prescription finalization      | Deferred. The safe metadata editor cannot issue a prescription                                                                                    |
| Document release                    | Deferred. Authorized recipient selection and release tracking remain proposed                                                                     |
| Billing                             | Exercise invoice metadata only. Payment recording, receipt and GST workflows remain proposed                                                      |
| Staff invitation                    | Exercise membership metadata only. No delivery, invitation link or acceptance                                                                     |
| Subscription expiry                 | Select the expired mock scenario, keep reads visible and confirm editing is unavailable                                                           |

Additional scenarios cover location switching, confirmed cancellation, a manual veterinarian review with an audit entry, a genuine 404, direct platform access denial, form error mapping, recoverable read errors and keyboard focus return at 390 pixels and viewport overflow checks at 390 and 820 pixels. Individual browser specs are under `tests/e2e`. Service-only test coverage and planned UX tests are listed in the [test strategy](TEST_STRATEGY.md) and [screen cases](SCREEN_TEST_CASES.md). Record the exact browser, test counts and any environmental limitation in the implementation status report.

Set `VETALYA_CAPTURE_VISUALS=1` to refresh the interaction screenshots under `docs/screens/visuals` during a local browser run. Regular CI runs leave committed screenshots untouched.
