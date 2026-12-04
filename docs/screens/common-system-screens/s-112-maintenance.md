# Maintenance

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-112                                                      |
| Screen name           | Maintenance                                                |
| Module                | Common system screens                                      |
| Route or parent       | `/dashboard`                                               |
| Presentation          | System page or service state                               |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 6 target sequence                                    |

**Baseline.** No maintenance view.

## Business purpose

Show a verified service maintenance state and recovery path.

## Access control

Public visitor or affected user. Use identity-provider proof when the transition requires it.

Public or system entry with no tenant records rendered in this state.

Organization plan access is outside this state. Platform role eligibility or identity proof may still apply.

## Entry and exit points

Enter from `/dashboard` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Service unavailable](../common-system-screens/s-111-service-unavailable.md), [Unexpected error](../common-system-screens/s-113-unexpected-error.md).

## UI structure

A heading identifies the condition. The body shows any safe diagnostic information and an actionable recovery control.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field                  | Label          | Description             | TypeScript type | Required | Editability | Default        | Example       | Validation                                        | Source          | Proposed API property  | Classification | Visibility                        |
| ---------------------- | -------------- | ----------------------- | --------------- | -------- | ----------- | -------------- | ------------- | ------------------------------------------------- | --------------- | ---------------------- | -------------- | --------------------------------- |
| `system.message`       | Message        | System · message        | `string`        | Required | Read-only   | Existing value | Access denied | Use safe user-facing copy without private details | Proposed entity | `system.message`       | Public         | When the authorized state renders |
| `system.serviceStatus` | Service status | System · service status | `string`        | Required | Read-only   | Existing value | Maintenance   | Use a trusted operational status signal           | Proposed entity | `system.serviceStatus` | Public         | When the authorized state renders |

## User actions

- **Recheck availability.** Requires the documented access policy, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The proposed service action requires workflow and contract approval. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Maintenance, no confirmed recovery time, recovered.

## Business rules

Maintenance status should come from a trusted service signal and show recovery options.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Recheck availability” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Maintenance status should come from a trusted service signal and show recovery options”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Recheck availability”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Maintenance status should come from a trusted service signal and show recovery options”.

## Visual reference

No browser screenshot is recorded for this state.
