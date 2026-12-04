# Unexpected error

## Screen identification

| Field                 | Value                                              |
| --------------------- | -------------------------------------------------- |
| Screen ID             | S-113                                              |
| Screen name           | Unexpected error                                   |
| Module                | Common system screens                              |
| Route or parent       | `/dashboard`                                       |
| Presentation          | Route or root error boundary                       |
| Implementation file   | `src/app/error.tsx` and `src/app/global-error.tsx` |
| Implementation status | Implemented demo foundation                        |
| Release phase         | Phase 1 target sequence                            |

**Baseline.** No custom error screen.
**Current demo.** Next.js rendering error boundary.

## Business purpose

Recover from an unexpected rendering error.

## Access control

Public visitor or affected user. Use identity-provider proof when the transition requires it.

Public or system entry with no tenant records rendered in this state.

Organization plan access is outside this state. Platform role eligibility or identity proof may still apply.

## Entry and exit points

Enter from `/dashboard` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Page not found](../common-system-screens/s-109-page-not-found.md), [Service unavailable](../common-system-screens/s-111-service-unavailable.md).

## UI structure

A heading identifies the condition. The body shows any safe diagnostic information and an actionable recovery control.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field                  | Label        | Description           | TypeScript type | Required | Editability | Default        | Example          | Validation                                        | Source                    | Proposed API property  | Classification | Visibility                        |
| ---------------------- | ------------ | --------------------- | --------------- | -------- | ----------- | -------------- | ---------------- | ------------------------------------------------- | ------------------------- | ---------------------- | -------------- | --------------------------------- |
| `system.message`       | Message      | System · message      | `string`        | Required | Read-only   | Existing value | Access denied    | Use safe user-facing copy without private details | Route or service feedback | `system.message`       | Public         | When the authorized state renders |
| `system.correlationId` | Reference ID | System · reference id | `string`        | Optional | Read-only   | Existing value | demo-request-001 | Display only if supplied by the service           | Route or service feedback | `system.correlationId` | Support        | When available or applicable      |

## User actions

- **Retry rendering.** Requires the documented access policy, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. Current behavior uses the active session, route or service state. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

No feature-specific query or fixture is needed for this state.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Unexpected rendering failure, retry, recovered.

## Business rules

A failure boundary exposes an actionable recovery without showing stack traces to users.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Retry rendering” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “A failure boundary exposes an actionable recovery without showing stack traces to users”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Retry rendering”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “A failure boundary exposes an actionable recovery without showing stack traces to users”.

## Visual reference

No browser screenshot is recorded for this state.
