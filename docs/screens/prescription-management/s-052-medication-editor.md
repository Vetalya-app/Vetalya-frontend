# Medication editor

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-052                                                      |
| Screen name           | Medication editor                                          |
| Module                | Prescription management                                    |
| Route or parent       | `/prescriptions`                                           |
| Presentation          | Workspace section or dialog                                |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 3 target sequence                                    |

**Baseline.** No medication fields.

## Business purpose

Enter clinician-chosen medication details and administration instructions.

## Access control

Proposed for an eligible clinic role. Approve exact grants in the role and permission matrix before release.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/prescriptions` when the parent route or workflow is available. Dismiss the dialog to return to the initiating page and control.

Related screens are [Create prescription](../prescription-management/s-051-create-prescription.md), [Draft prescription preview](../prescription-management/s-053-draft-prescription-preview.md).
Related workflow is [Prescription Lifecycle](../../workflows/PRESCRIPTION_LIFECYCLE.md).

## UI structure

The heading identifies the current action. The fields appear in the order below with inline validation. A primary action follows the inputs, and a cancel or close control returns to the parent when this is a dialog.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field             | Label           | Description                    | TypeScript type | Required | Editability | Default | Example                       | Validation                                      | Source          | Proposed API property | Classification | Visibility                        |
| ----------------- | --------------- | ------------------------------ | --------------- | -------- | ----------- | ------- | ----------------------------- | ----------------------------------------------- | --------------- | --------------------- | -------------- | --------------------------------- |
| `rx.medication`   | Medication name | Prescription · medication name | `string`        | Required | Editable    | Blank   | Clinician-entered medication  | Require prescriber-supplied name                | Proposed entity | `rx.medication`       | Clinical       | When the authorized state renders |
| `rx.strength`     | Strength        | Prescription · strength        | `string`        | Required | Editable    | Blank   | Clinician-entered strength    | Require prescriber-supplied value               | Proposed entity | `rx.strength`         | Clinical       | When the authorized state renders |
| `rx.formulation`  | Formulation     | Prescription · formulation     | `string`        | Required | Editable    | Blank   | Clinician-entered formulation | Require prescriber-supplied form                | Proposed entity | `rx.formulation`      | Clinical       | When the authorized state renders |
| `rx.dose`         | Dose            | Prescription · dose            | `string`        | Required | Editable    | Blank   | Clinician-entered dose        | Require prescriber-supplied instructions        | Proposed entity | `rx.dose`             | Clinical       | When the authorized state renders |
| `rx.route`        | Route           | Prescription · route           | `string`        | Required | Editable    | Blank   | Clinician-entered route       | Require prescriber-supplied route               | Proposed entity | `rx.route`            | Clinical       | When the authorized state renders |
| `rx.frequency`    | Frequency       | Prescription · frequency       | `string`        | Required | Editable    | Blank   | Clinician-entered frequency   | Require prescriber-supplied timing              | Proposed entity | `rx.frequency`        | Clinical       | When the authorized state renders |
| `rx.duration`     | Duration        | Prescription · duration        | `string`        | Required | Editable    | Blank   | Clinician-entered duration    | Require prescriber-supplied duration            | Proposed entity | `rx.duration`         | Clinical       | When the authorized state renders |
| `rx.instructions` | Instructions    | Prescription · instructions    | `string`        | Optional | Editable    | Blank   | Clinician-entered text        | Limit length and never generate clinical advice | Proposed entity | `rx.instructions`     | Clinical       | When available or applicable      |

## User actions

- **Save medication line.** Requires the documented access policy, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The proposed service action requires workflow and contract approval. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.
- **Cancel or close.** Dismiss the interaction and return to the parent. Unsaved edits stay uncommitted.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

All clinical values are supplied by the prescriber and the UI supplies no dose suggestion.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Keep the dialog bounded on desktop. On tablet and mobile allow its content to scroll while retaining access to all fields and actions.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Save medication line” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “All clinical values are supplied by the prescriber and the UI supplies no dose suggestion”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Save medication line”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “All clinical values are supplied by the prescriber and the UI supplies no dose suggestion”.

## Visual reference

No browser screenshot is recorded for this state.
