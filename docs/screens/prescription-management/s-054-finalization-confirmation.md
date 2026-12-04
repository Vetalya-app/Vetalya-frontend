# Finalization confirmation

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-054                                                      |
| Screen name           | Finalization confirmation                                  |
| Module                | Prescription management                                    |
| Route or parent       | `/prescriptions`                                           |
| Presentation          | Confirmation dialog                                        |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 3 target sequence                                    |

**Baseline.** An issued status can be typed with no finalization action.

## Business purpose

Review issuance and require an explicit authorized confirmation.

## Access control

Proposed for an eligible clinic role. Approve exact grants in the role and permission matrix before release. Proposed prescription.issue plus professional and clinical eligibility.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/prescriptions` when the parent route or workflow is available. Dismiss the dialog to return to the initiating page and control.

Related screens are [Draft prescription preview](../prescription-management/s-053-draft-prescription-preview.md), [Issued prescription details](../prescription-management/s-055-issued-prescription-details.md), [Prescription document preview](../prescription-management/s-056-prescription-document-preview.md).
Related workflow is [Prescription Lifecycle](../../workflows/PRESCRIPTION_LIFECYCLE.md).

## UI structure

The heading identifies the current action. The fields appear in the order below with inline validation. A primary action follows the inputs, and a cancel or close control returns to the parent when this is a dialog.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field          | Label                 | Description                          | TypeScript type | Required | Editability | Default        | Example | Validation                                                   | Source          | Proposed API property | Classification         | Visibility                        |
| -------------- | --------------------- | ------------------------------------ | --------------- | -------- | ----------- | -------------- | ------- | ------------------------------------------------------------ | --------------- | --------------------- | ---------------------- | --------------------------------- |
| `rx.id`        | Rx ID                 | Prescription · rx id                 | `string`        | Required | Read-only   | Existing value | RX-1002 | Use an opaque stable identifier or backend-issued reference  | Proposed entity | `rx.id`               | Clinical               | When the authorized state renders |
| `patient.name` | Pet                   | Patient · pet                        | `string`        | Required | Read-only   | Existing value | Bruno   | Trim whitespace and require a name or select an existing pet | Proposed entity | `patient.name`        | Patient                | When the authorized state renders |
| `rx.approval`  | Veterinarian approval | Prescription · veterinarian approval | `boolean`       | Required | Editable    | Blank          | true    | Require affirmative action from an authorized veterinarian   | Proposed entity | `rx.approval`         | Clinical authorization | When the authorized state renders |

## User actions

- **Confirm mock issuance.** Requires the documented access policy, the eligible state and correct scope described above. Check input and report validation before submission. Confirm explicitly before sending the mutation. The proposed service action requires workflow and contract approval. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.
- **Cancel or close.** Dismiss the interaction and return to the parent. Unsaved edits stay uncommitted.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Review ready, awaiting approval, pending mock issuance, issued read-only, unable to issue.

## Business rules

Finalization requires explicit veterinarian approval and binds the persisted version.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Keep the dialog bounded on desktop. On tablet and mobile allow its content to scroll while retaining access to all fields and actions.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Confirm mock issuance” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Finalization requires explicit veterinarian approval and binds the persisted version”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible veterinarian reviews a valid draft, when they explicitly approve mock issuance, then the issued version is read-only and its identity persists.
- Given the actor has no issuance permission, when they attempt the action, then the record stays Draft.

## Visual reference

No browser screenshot is recorded for this state.
