# Session expired

## Screen identification

| Field                 | Value                                           |
| --------------------- | ----------------------------------------------- |
| Screen ID             | S-110                                           |
| Screen name           | Session expired                                 |
| Module                | Common system screens                           |
| Route or parent       | Affected protected route. Recovery is `/login`. |
| Presentation          | Inline session error with sign-in recovery      |
| Implementation file   | `src/components/ui/feedback.tsx`                |
| Implementation status | Implemented demo foundation                     |
| Release phase         | Phase 1 target sequence                         |

**Baseline.** No session lifetime.
**Current demo.** A 401 read error displays the session-expired heading and Go to sign in.

## Business purpose

Return an expired session to an actionable sign-in state.

## Access control

The inline state appears after an affected user requests a protected resource. It renders a safe error message in place of the unsuccessful read. Returning to real sign-in requires the future identity-provider integration.

## Entry and exit points

After a record read returns 401, the affected route shows **Go to sign in**. That link opens `/login`. The Unauthorized demo scenario can trigger this behavior on `/patients` or `/appointments`. Signing in with the fictional account again clears the scenario and opens workspace selection.

Related screens are [Login](../authentication-and-onboarding/s-001-login.md), [Access denied](../common-system-screens/s-108-access-denied.md).

## UI structure

The alert displays Session expired, a safe service message and the Go to sign in link.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field                   | Label              | Description                   | TypeScript type | Required | Editability | Default        | Example              | Validation                                        | Source                    | Proposed API property   | Classification      | Visibility                        |
| ----------------------- | ------------------ | ----------------------------- | --------------- | -------- | ----------- | -------------- | -------------------- | ------------------------------------------------- | ------------------------- | ----------------------- | ------------------- | --------------------------------- |
| `system.message`        | Message            | System · message              | `string`        | Required | Read-only   | Existing value | Session expired      | Use safe user-facing copy without private details | Route or service feedback | `system.message`        | Public              | When the authorized state renders |
| `auth.sessionExpiresAt` | Session expires at | Identity · session expires at | `string`        | Optional | Read-only   | Existing value | 2026-12-07T12:00:00Z | ISO 8601 instant from the identity provider       | Proposed entity           | `auth.sessionExpiresAt` | Credential metadata | When available or applicable      |

## User actions

- **Go to sign in.** Open the login form. In mock mode, re-enter the fictional credentials to reset the Unauthorized scenario and choose the workspace again.

## Data dependencies

The protected read or session query surfaces an API error with status 401. The demo Unauthorized scenario produces the same status without expiring a real session.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Current demo states are expired-feedback visible and sign-in available. Session-wide cache cleanup after a real authentication failure needs an approved identity integration.

## Business rules

Clear private UI cache when a future session expires and request authentication again.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Return to sign-in” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Clear private UI cache when a future session expires and request authentication again”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given the Unauthorized mock scenario is active, when a record read returns 401, then Session expired displays **Go to sign in**.
- Given the visitor follows that link, when the fictional account signs in again, then the scenario resets and workspace selection opens.

## Visual reference

![Earlier demo screenshot of the session-expired error and recovery link](../visuals/s-110.png)
