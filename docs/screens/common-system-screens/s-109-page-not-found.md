# Page not found

## Screen identification

| Field                 | Value                       |
| --------------------- | --------------------------- |
| Screen ID             | S-109                       |
| Screen name           | Page not found              |
| Module                | Common system screens       |
| Route or parent       | `/unknown`                  |
| Presentation          | HTTP 404 page               |
| Implementation file   | `src/app/not-found.tsx`     |
| Implementation status | Implemented demo foundation |
| Release phase         | Phase 1 target sequence     |

**Baseline.** Catch-all displays an empty Workspace view.
**Current demo.** Next.js not-found page.

## Business purpose

Tell the user that the route does not exist.

## Access control

Public visitor or affected user. Use identity-provider proof when the transition requires it.

Public or system entry with no tenant records rendered in this state.

Organization plan access is outside this state. Platform role eligibility or identity proof may still apply.

## Entry and exit points

Enter from `/unknown` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Clinic overview](../dashboard/s-013-clinic-overview.md), [Access denied](../common-system-screens/s-108-access-denied.md).

## UI structure

A heading identifies the condition. The body shows any safe diagnostic information and an actionable recovery control.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field               | Label         | Description            | TypeScript type | Required | Editability | Default        | Example       | Validation                                        | Source                    | Proposed API property | Classification | Visibility                        |
| ------------------- | ------------- | ---------------------- | --------------- | -------- | ----------- | -------------- | ------------- | ------------------------------------------------- | ------------------------- | --------------------- | -------------- | --------------------------------- |
| `system.message`    | Message       | System · message       | `string`        | Required | Read-only   | Existing value | Access denied | Use safe user-facing copy without private details | Route or service feedback | `system.message`      | Public         | When the authorized state renders |
| `system.returnLink` | Recovery link | System · recovery link | `string`        | Required | Read-only   | Existing value | /dashboard    | Link to a known authorized route                  | Route or service feedback | `system.returnLink`   | Public         | When the authorized state renders |

## User actions

- **Return to workspace.** Requires the documented access policy, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. Current behavior uses the active session, route or service state. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

No feature-specific query or fixture is needed for this state.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Missing page, recovery link available.

## Business rules

Unknown URLs render the route's 404 state and present a valid recovery link.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Return to workspace” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Unknown URLs render the route's 404 state and present a valid recovery link”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given a fresh request to an unknown route, when Next.js handles the URL, then Page not found displays a working Back to workspace link.

## Visual reference

![Demo screenshot of Page not found](../visuals/s-109.png)
