# Add vaccination record

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-060                                                      |
| Screen name           | Add vaccination record                                     |
| Module                | Vaccination and reminders                                  |
| Route or parent       | `/vaccinations`                                            |
| Presentation          | Record dialog                                              |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 3 target sequence                                    |

**Baseline.** No vaccination form.

## Business purpose

Record a vaccination and its relationship to a pet.

## Access control

Proposed for an eligible clinic role. Approve exact grants in the role and permission matrix before release.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/vaccinations` when the parent route or workflow is available. Dismiss the dialog to return to the initiating page and control.

Related screens are [Vaccination history](../patient-management/s-034-vaccination-history.md), [Vaccination records](../vaccination-and-reminders/s-059-vaccination-records.md), [Upcoming vaccinations](../vaccination-and-reminders/s-061-upcoming-vaccinations.md).

## UI structure

The heading identifies the current action. The fields appear in the order below with inline validation. A primary action follows the inputs, and a cancel or close control returns to the parent when this is a dialog.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field                    | Label           | Description                 | TypeScript type | Required | Editability | Default | Example              | Validation                                                   | Source          | Proposed API property    | Classification | Visibility                        |
| ------------------------ | --------------- | --------------------------- | --------------- | -------- | ----------- | ------- | -------------------- | ------------------------------------------------------------ | --------------- | ------------------------ | -------------- | --------------------------------- |
| `patient.name`           | Pet             | Patient · pet               | `string`        | Required | Editable    | Blank   | Bruno                | Trim whitespace and require a name or select an existing pet | Proposed entity | `patient.name`           | Patient        | When the authorized state renders |
| `vaccine.name`           | Vaccine         | Vaccine · vaccine           | `string`        | Required | Editable    | Blank   | Demo vaccine         | Enter or select vaccine recorded by a clinician              | Proposed entity | `vaccine.name`           | Clinical       | When the authorized state renders |
| `vaccine.batch`          | Batch number    | Vaccine · batch number      | `string`        | Optional | Editable    | Blank   | DEMO-BATCH           | Require where applicable for traceability                    | Proposed entity | `vaccine.batch`          | Clinical       | When available or applicable      |
| `vaccine.administeredAt` | Administered at | Vaccine · administered at   | `string`        | Required | Editable    | Blank   | 2026-12-07T04:30:00Z | Use an ISO 8601 date or agreed instant                       | Proposed entity | `vaccine.administeredAt` | Clinical       | When the authorized state renders |
| `vaccine.dueAt`          | Next due date   | Vaccine · next due date     | `string`        | Optional | Editable    | Blank   | 2027-12-07           | ISO 8601 local date where applicable                         | Proposed entity | `vaccine.dueAt`          | Clinical       | When available or applicable      |
| `vet.name`               | Veterinarian    | Veterinarian · veterinarian | `string`        | Required | Editable    | Blank   | Dr. Mehta            | Select a veterinarian in scope for linked records            | Proposed entity | `vet.name`               | Staff          | When the authorized state renders |

## User actions

- **Record administered vaccination.** Requires the documented access policy, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The proposed service action requires workflow and contract approval. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.
- **Cancel or close.** Dismiss the interaction and return to the parent. Unsaved edits stay uncommitted.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Record the administered event and its clinician and patient references.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Keep the dialog bounded on desktop. On tablet and mobile allow its content to scroll while retaining access to all fields and actions.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Record administered vaccination” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Record the administered event and its clinician and patient references”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Record administered vaccination”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Record the administered event and its clinician and patient references”.

## Visual reference

No browser screenshot is recorded for this state.
