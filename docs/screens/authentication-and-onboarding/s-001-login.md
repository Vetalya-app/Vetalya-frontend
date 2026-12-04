# Login

## Screen identification

| Field                 | Value                                |
| --------------------- | ------------------------------------ |
| Screen ID             | S-001                                |
| Screen name           | Login                                |
| Module                | Authentication and onboarding        |
| Route or parent       | `/login`                             |
| Presentation          | Public page                          |
| Implementation file   | `src/features/auth/login-screen.tsx` |
| Implementation status | Implemented demo foundation          |
| Release phase         | Phase 1 target sequence              |

**Baseline.** Required email and password input and a local toast.
**Current demo.** Credential validation and a tab-scoped sign-in that leads to workspace selection.

## Business purpose

Start a fictional clinic session so a visitor can demonstrate the workspace flow.

## Access control

Public entry. A signed-out visitor has no active organization or location. API mode displays the configured-provider entry information and gets its session through the REST adapter.

## Entry and exit points

Open `/login` directly, follow the protected-route redirect, or choose **Log out** from the workspace. A recognized protected destination travels as `returnTo`. A successful sign-in proceeds to [Organization selection](s-011-organization-selection.md) and [Location selection](s-012-location-selection.md). See also [Session expired](../common-system-screens/s-110-session-expired.md).

## UI structure

The page includes the Vetalya brand, fictional account details, Email and Password fields, validation feedback, and **Demo sign in**.

## Field-level data dictionary

| Field      | Label    | TypeScript type | Required | Editability | Example            | Validation                                                           | Source            | Classification       |
| ---------- | -------- | --------------- | -------- | ----------- | ------------------ | -------------------------------------------------------------------- | ----------------- | -------------------- |
| `email`    | Email    | `string`        | Yes      | Editable    | `demo@example.com` | Valid email and a match for the fictional account                    | Demo sign-in form | Fictional identity   |
| `password` | Password | `string`        | Yes      | Editable    | `vetalya-demo`     | Nonempty and a match for the published password                      | Demo sign-in form | Fictional credential |
| `returnTo` |          | `string`        | No       | URL         | `/patients`        | Recognized internal route, checked for access after workspace choice | Route             | Navigation           |

## User actions

- **Demo sign in.** Submit the fictional account credentials. On success, initialize the browser-tab session and continue to workspace selection. On invalid input or mismatched credentials, keep the user at sign-in and present the validation feedback.

## Data dependencies

The demo uses the fictional identity and memberships. It stores a session marker and selected scope in `sessionStorage`. The future provider contract is documented [separately](../../api/SPRING_BOOT_AUTHENTICATION_CONTRACT.md).

## Screen states

Signed out, required-field or invalid-format error, credential mismatch, and signed in awaiting workspace selection.

## Business rules

Only the published fictional credentials open a demo session. The form does not collect or save production credentials. The attempted route is resumed only when it is valid and the resulting scope permits it.

## Responsive behavior

The login card stays centered and uses a single-column form on a narrow viewport.

## Accessibility

Email and Password have visible labels. Validation identifies the relevant inputs and exposes an accessible error. The form accepts keyboard submission.

## Test cases

- Open an allowed workspace destination while signed out and confirm the sign-in form appears before workspace data.
- Submit an incorrect password and confirm the error can be detected by an assistive technology.
- Submit the fictional credentials, choose a scope, and confirm access to a permitted destination.
- Supply an external return location and confirm navigation stays within the application.

## Acceptance criteria

- Given a signed-out visitor opens `/patients`, when sign-in is required, then the page presents Demo sign in and preserves `/patients` as the requested destination.
- Given a visitor submits the fictional account and an incorrect password, when validation runs, then the page stays at sign-in and exposes the credential error.
- Given a visitor submits the fictional account and password, when validation succeeds, then workspace selection opens.

## Visual reference

![Demo sign-in screen with the published fictional credentials](../visuals/s-001.png)
