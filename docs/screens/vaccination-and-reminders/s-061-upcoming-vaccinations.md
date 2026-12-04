# Upcoming vaccinations

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-061                                                      |
| Screen name           | Upcoming vaccinations                                      |
| Module                | Vaccination and reminders                                  |
| Route or parent       | `/vaccinations`                                            |
| Presentation          | List filter or tab                                         |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 3 target sequence                                    |

**Baseline.** No upcoming vaccination view.

## Business purpose

Identify upcoming vaccinations by due date.

## Access control

Proposed for an eligible clinic role. Approve exact grants in the role and permission matrix before release.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/vaccinations` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Vaccination history](../patient-management/s-034-vaccination-history.md), [Vaccination records](../vaccination-and-reminders/s-059-vaccination-records.md), [Follow-up reminders](../vaccination-and-reminders/s-062-follow-up-reminders.md).

## UI structure

The parent title remains visible and the active tab is named. The content area shows the selected scoped fields, its action and feedback.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field            | Label         | Description             | TypeScript type | Required | Editability | Default        | Example      | Validation                                                   | Source          | Proposed API property | Classification | Visibility                        |
| ---------------- | ------------- | ----------------------- | --------------- | -------- | ----------- | -------------- | ------------ | ------------------------------------------------------------ | --------------- | --------------------- | -------------- | --------------------------------- |
| `patient.name`   | Pet           | Patient · pet           | `string`        | Required | Read-only   | Existing value | Bruno        | Trim whitespace and require a name or select an existing pet | Proposed entity | `patient.name`        | Patient        | When the authorized state renders |
| `vaccine.name`   | Vaccine       | Vaccine · vaccine       | `string`        | Required | Read-only   | Existing value | Demo vaccine | Enter or select vaccine recorded by a clinician              | Proposed entity | `vaccine.name`        | Clinical       | When the authorized state renders |
| `vaccine.dueAt`  | Next due date | Vaccine · next due date | `string`        | Optional | Read-only   | Existing value | 2027-12-07   | ISO 8601 local date where applicable                         | Proposed entity | `vaccine.dueAt`       | Clinical       | When available or applicable      |
| `caregiver.name` | Caregiver     | Caregiver · caregiver   | `string`        | Required | Read-only   | Existing value | Aarav Sharma | Trim and require a name or select an existing caregiver      | Proposed entity | `caregiver.name`      | Personal       | When the authorized state renders |

## User actions

- **Open an upcoming vaccination.** Requires the documented access policy, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The proposed service action requires workflow and contract approval. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

A due date comes from persisted vaccine follow-up data.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Open an upcoming vaccination” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “A due date comes from persisted vaccine follow-up data”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Open an upcoming vaccination”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “A due date comes from persisted vaccine follow-up data”.

## Visual reference

No browser screenshot is recorded for this state.
