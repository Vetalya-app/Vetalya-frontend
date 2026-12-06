# Pending actions

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-017                                                      |
| Screen name           | Pending actions                                            |
| Module                | Dashboard                                                  |
| Route or parent       | `/dashboard`                                               |
| Presentation          | Dashboard section                                          |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 2 target sequence                                    |

**Current demo.** Quick actions opens the existing consultation and prescription forms when the active role has create access. The task queue below needs its own service data.

## Business purpose

Highlight actionable items that the current role can resolve.

## Access control

Proposed for an eligible clinic role. Approve exact grants in the role and permission matrix before release.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/dashboard` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Clinic overview](../dashboard/s-013-clinic-overview.md), [Waiting queue](../appointment-management/s-028-waiting-queue.md), [Upcoming vaccinations](../vaccination-and-reminders/s-061-upcoming-vaccinations.md), [Outstanding payments](../billing/s-070-outstanding-payments.md).

## UI structure

The heading identifies the selected workspace or task. Group related fields, then provide a clearly labeled action.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field                 | Label      | Description            | TypeScript type | Required | Editability | Default        | Example                     | Validation                                    | Source          | Proposed API property | Classification | Visibility                        |
| --------------------- | ---------- | ---------------------- | --------------- | -------- | ----------- | -------------- | --------------------------- | --------------------------------------------- | --------------- | --------------------- | -------------- | --------------------------------- |
| `dashboard.task`      | Task       | Dashboard · task       | `string`        | Required | Read-only   | Existing value | Review upcoming appointment | Require a linked task identity and permission | Proposed entity | `dashboard.task`      | Internal       | When the authorized state renders |
| `dashboard.dueAt`     | Due at     | Dashboard · due at     | `string`        | Optional | Read-only   | Existing value | 2026-12-07T04:30:00Z        | ISO 8601 date or instant per task contract    | Proposed entity | `dashboard.dueAt`     | Internal       | When available or applicable      |
| `dashboard.taskState` | Task state | Dashboard · task state | `string`        | Required | Read-only   | Existing value | Pending                     | Use a supported task lifecycle state          | Proposed entity | `dashboard.taskState` | Internal       | When the authorized state renders |

## User actions

- **Open pending item.** Requires the documented access policy, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The proposed service action requires workflow and contract approval. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Show only tasks the current role can resolve and preserve source identity.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Open pending item” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Show only tasks the current role can resolve and preserve source identity”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Open pending item”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Show only tasks the current role can resolve and preserve source identity”.

## Visual reference

No browser screenshot is recorded for this state.
