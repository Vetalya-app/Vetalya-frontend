# Leave and unavailable periods

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-078                                                      |
| Screen name           | Leave and unavailable periods                              |
| Module                | Team and scheduling                                        |
| Route or parent       | `/scheduling`                                              |
| Presentation          | Calendar overlay and dialog                                |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 4 target sequence                                    |

**Baseline.** No leave or unavailable periods.

## Business purpose

Remove appointment capacity during dated exceptions.

## Access control

Proposed for an eligible clinic role. Approve exact grants in the role and permission matrix before release.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/scheduling` when the parent route or workflow is available. Dismiss the dialog to return to the initiating page and control.

Related screens are [Doctor availability](../team-and-scheduling/s-076-doctor-availability.md), [Weekly working schedule](../team-and-scheduling/s-077-weekly-working-schedule.md).
Related workflow is [Staff Management](../../workflows/STAFF_MANAGEMENT.md).

## UI structure

The heading identifies the current action. The fields appear in the order below with inline validation. A primary action follows the inputs, and a cancel or close control returns to the parent when this is a dialog.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field               | Label              | Description                   | TypeScript type | Required | Editability | Default | Example              | Validation                                        | Source          | Proposed API property | Classification | Visibility                        |
| ------------------- | ------------------ | ----------------------------- | --------------- | -------- | ----------- | ------- | -------------------- | ------------------------------------------------- | --------------- | --------------------- | -------------- | --------------------------------- |
| `vet.name`          | Veterinarian       | Veterinarian · veterinarian   | `string`        | Required | Editable    | Blank   | Dr. Mehta            | Select a veterinarian in scope for linked records | Proposed entity | `vet.name`            | Staff          | When the authorized state renders |
| `schedule.startsAt` | Starts at          | Schedule · starts at          | `string`        | Required | Editable    | Blank   | 2026-12-07T04:30:00Z | Use valid ISO 8601 instant                        | Proposed entity | `schedule.startsAt`   | Staff schedule | When the authorized state renders |
| `schedule.endsAt`   | Ends at            | Schedule · ends at            | `string`        | Required | Editable    | Blank   | 2026-12-07T06:00:00Z | Must be later than the start                      | Proposed entity | `schedule.endsAt`     | Staff schedule | When the authorized state renders |
| `schedule.reason`   | Unavailable reason | Schedule · unavailable reason | `string`        | Optional | Editable    | Blank   | Approved absence     | Apply role-sensitive privacy rules                | Proposed entity | `schedule.reason`     | Staff schedule | When available or applicable      |

## User actions

- **Save availability exception.** Requires the documented access policy, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The proposed service action requires workflow and contract approval. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.
- **Cancel or close.** Dismiss the interaction and return to the parent. Unsaved edits stay uncommitted.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

An exception can remove slot capacity during a bounded period without editing the recurring schedule.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Keep the dialog bounded on desktop. On tablet and mobile allow its content to scroll while retaining access to all fields and actions.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Save availability exception” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “An exception can remove slot capacity during a bounded period without editing the recurring schedule”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Save availability exception”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “An exception can remove slot capacity during a bounded period without editing the recurring schedule”.

## Visual reference

No browser screenshot is recorded for this state.
