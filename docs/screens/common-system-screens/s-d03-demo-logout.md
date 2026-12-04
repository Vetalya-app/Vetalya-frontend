# Demo logout

## Screen identification

| Field                 | Value                                                           |
| --------------------- | --------------------------------------------------------------- |
| Screen ID             | S-D03                                                           |
| Screen name           | Demo logout                                                     |
| Module                | Common system screens                                           |
| Route or parent       | Protected workspace                                             |
| Presentation          | Desktop sidebar, mobile header, and initial workspace selection |
| Implementation file   | `src/components/layout/app-shell.tsx`                           |
| Implementation status | Implemented demo foundation                                     |
| Release phase         | Phase 1 target sequence                                         |

## Business purpose

End the active fictional browser-tab session and return to the public sign-in form.

## Access control

Available to signed-in demo workspace users across the simulated roles. The action does not depend on the selected organization's subscription status.

## Entry and exit points

Use **Log out** from a desktop sidebar, mobile workspace header, or the initial workspace selection screen. The browser goes to [Login](../authentication-and-onboarding/s-001-login.md). Opening a protected route through Back, a bookmark, or the address bar requires sign-in again.

## UI structure

A text-labeled button ends the session. The sign-in page is the resulting public state.

## Field-level data dictionary

| Field        | TypeScript type               | Required              | Source                   | Classification  |
| ------------ | ----------------------------- | --------------------- | ------------------------ | --------------- |
| Demo session | Demo session marker           | Yes                   | Tab session storage      | Fictional state |
| Workspace    | Organization and location IDs | For an open workspace | Eligible demo membership | Fictional scope |

## User actions

- **Log out.** End the demo session, clear the selected workspace and cached queries, and go to sign-in. The reset-data action is separate.

## Data dependencies

The workspace provider manages the demo session and query cache. Saved fictional records belong to the local demo repository. See [authentication architecture](../../architecture/AUTHENTICATION_ARCHITECTURE.md).

## Screen states

Signed-in workspace, logout transition, and signed-out login. The protected shell stays gated after logout while navigation completes.

## Business rules

Logout ends this tab's demo session, including its selected scope. The next sign-in uses the separate fictional repository, including any saved demo edits.

## Responsive behavior

The desktop action is in the sidebar. The mobile action is in the workspace header. The selection screen presents its own action at every viewport size.

## Accessibility

The action uses a visible **Log out** label and supports keyboard activation.

## Test cases

- Sign in, select workspace scope, activate **Log out**, and confirm the login screen.
- Visit a protected URL directly or use browser Back after logout and confirm the user must sign in.
- Sign in again and confirm the demo data retains a previously saved fictional record.

## Acceptance criteria

- Given the user is in a demo workspace, when the user logs out, then the tab session and selected scope clear and the sign-in form appears.
- Given the user logged out, when a protected page opens from history or URL, then protected content remains gated and sign-in is required.

## Visual reference

![Log out action focused in the desktop workspace sidebar](../visuals/s-d04-log-out.png)
