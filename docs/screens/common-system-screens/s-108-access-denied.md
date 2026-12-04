# Access denied

## Screen identification

| Field                 | Value                             |
| --------------------- | --------------------------------- |
| Screen ID             | S-108                             |
| Screen name           | Access denied                     |
| Module                | Common system screens             |
| Route or parent       | `/dashboard`                      |
| Presentation          | Guard state under requested route |
| Implementation file   | `src/components/ui/feedback.tsx`  |
| Implementation status | Implemented demo foundation       |
| Release phase         | Phase 1 target sequence           |

**Baseline.** Platform demo views have a role gate only.
**Current demo.** Permission-denied state within the requested route.

## Business purpose

Explain access restrictions and link to an allowed workspace.

## Access control

Viewer attempting to open the affected route. Retain the route’s authorization rules when the condition resolves.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/dashboard` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Organization selection](../authentication-and-onboarding/s-011-organization-selection.md), [Clinic overview](../dashboard/s-013-clinic-overview.md), [Platform dashboard](../platform-administration/s-096-platform-dashboard.md).

## UI structure

The workspace renders an Access denied heading and explanatory copy in place of the protected screen. Visible sidebar links remain available to reach an allowed route.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field               | Label         | Description            | TypeScript type | Required | Editability | Default        | Example       | Validation                                        | Source                    | Proposed API property | Classification | Visibility                        |
| ------------------- | ------------- | ---------------------- | --------------- | -------- | ----------- | -------------- | ------------- | ------------------------------------------------- | ------------------------- | --------------------- | -------------- | --------------------------------- |
| `system.message`    | Message       | System · message       | `string`        | Required | Read-only   | Existing value | Access denied | Use safe user-facing copy without private details | Route or service feedback | `system.message`      | Public         | When the authorized state renders |
| `system.returnLink` | Recovery link | System · recovery link | `string`        | Required | Read-only   | Existing value | /dashboard    | Link to a known authorized route                  | Route or service feedback | `system.returnLink`   | Public         | When the authorized state renders |

## User actions

- **Return to an allowed page.** Requires the documented access policy, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. Current behavior uses the active session, route or service state. Use a visible sidebar route to return to permitted content. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

No feature-specific query or fixture is needed for this state.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Forbidden, recovery action available.

## Business rules

An access-denied state never renders protected content for that route.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Return to an allowed page” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “An access-denied state never renders protected content for that route”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given a receptionist visits /admin or /prescriptions directly, when the route loads, then Access denied appears and the protected table stays unavailable.

## Visual reference

![Demo screenshot of Access denied](../visuals/s-108.png)
