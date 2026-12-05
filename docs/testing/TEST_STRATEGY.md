# Test strategy

Use three complementary layers. Vitest unit cases run business rules in isolation. Vitest integration cases exercise contract parsing, HTTP behavior and repository writes through the service-facing operations. Playwright exercises the normal user entry points in a real Chromium browser. The suite uses fictional data and never requires a live clinical, payment or identity service.

| Risk                                                | Test boundary                 | Evidence                                                                             |
| --------------------------------------------------- | ----------------------------- | ------------------------------------------------------------------------------------ |
| Invalid values, amounts and schedule ranges         | Unit                          | Form and service validation rules reject invalid input                               |
| Role and access mismatch                            | Unit and integration          | Role permission checks and repository rejection agree                                |
| HTTP failures, invalid responses and unsafe retries | Integration                   | Problem parsing, cancellation, correlation, request deadline and one write attempt   |
| Tenant scope leaks                                  | Integration and browser       | Service rejects foreign IDs and the directory changes pets after scope selection     |
| Concurrent stale updates                            | Integration                   | Revision mismatch rejects the stale command                                          |
| Appointment status drift                            | Unit, integration and browser | Check-in and cancellation persist and invalid or stale changes fail                  |
| Demo record durability                              | Integration and browser       | Legacy data migration, reset and reload are observable through normal reads          |
| Verification workflow                               | Integration and browser       | Submission, platform review and audit are linked through the service and browser     |
| Clinical drafts and immutable records               | Unit, integration and browser | Draft edits succeed, issued records reject writes and direct issuance is unavailable |
| Subscription restrictions                           | Integration and browser       | Expired mode retains reads and restricts new writes                                  |

Prefer accessible roles, names and user-visible results in browser selectors. Test loading and errors with controlled inputs or mock scenarios. Use one fresh browser context per test. Browser routing and rendering checks complement keyboard and visual review. Screen-by-screen expected behavior lives in the [screen index](../screens/SCREEN_INDEX.md).

Run `npm test` for unit and integration checks. Run `npm run test:e2e` for browser checks after installing Chromium. See [local development](../deployment/LOCAL_DEVELOPMENT.md) for the browser override on an older workstation and [CI](../deployment/CI_CD_GUIDE.md) for the managed browser setup.
