# Allergy and health-alert management

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-035                                                      |
| Screen name           | Allergy and health-alert management                        |
| Module                | Patient management                                         |
| Route or parent       | `/patients`                                                |
| Presentation          | Patient profile tab and dialog                             |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 3 target sequence                                    |

**Baseline.** No allergy or alert fields.

## Business purpose

Maintain clinically relevant alerts with audit history.

## Access control

Proposed for an eligible clinic role. Approve exact grants in the role and permission matrix before release. Proposed patient.read and a dedicated clinical alert mutation permission.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/patients` when the parent route or workflow is available. Dismiss the dialog to return to the initiating page and control.

Related screens are [Patient profile](../patient-management/s-032-patient-profile.md), [Medical history](../patient-management/s-033-medical-history.md).
Related workflow is [Patient Registration](../../workflows/PATIENT_REGISTRATION.md).

## UI structure

The heading identifies the current action. The fields appear in the order below with inline validation. A primary action follows the inputs, and a cancel or close control returns to the parent when this is a dialog.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field                   | Label        | Description            | TypeScript type | Required | Editability | Default        | Example                       | Validation                           | Source          | Proposed API property   | Classification | Visibility                        |
| ----------------------- | ------------ | ---------------------- | --------------- | -------- | ----------- | -------------- | ----------------------------- | ------------------------------------ | --------------- | ----------------------- | -------------- | --------------------------------- |
| `patient.alert`         | Health alert | Patient · health alert | `string`        | Required | Editable    | Blank          | Clinician-entered observation | Require clinically attributable text | Proposed entity | `patient.alert`         | Clinical       | When the authorized state renders |
| `patient.alertSeverity` | Severity     | Patient · severity     | `string`        | Optional | Editable    | Blank          | High                          | Use approved alert taxonomy          | Proposed entity | `patient.alertSeverity` | Clinical       | When available or applicable      |
| `patient.alertStatus`   | Alert status | Patient · alert status | `string`        | Required | Editable    | Blank          | Active                        | Use active or retired event state    | Proposed entity | `patient.alertStatus`   | Clinical       | When the authorized state renders |
| `audit.occurredAt`      | Event time   | Audit · event time     | `string`        | Required | Read-only   | Existing value | 2026-12-07T03:45:00Z          | Use ISO 8601 instant for the event   | Proposed entity | `audit.occurredAt`      | Audit          | When the authorized state renders |

## User actions

- **Save or retire alert.** Requires the documented access policy, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The proposed service action requires workflow and contract approval. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.
- **Cancel or close.** Dismiss the interaction and return to the parent. Unsaved edits stay uncommitted.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Preserve prior alert state and attribution for a clinically important change.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Keep the dialog bounded on desktop. On tablet and mobile allow its content to scroll while retaining access to all fields and actions.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Save or retire alert” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Preserve prior alert state and attribution for a clinically important change”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Save or retire alert”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Preserve prior alert state and attribution for a clinically important change”.

## Visual reference

No browser screenshot is recorded for this state.
