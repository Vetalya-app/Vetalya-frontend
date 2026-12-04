# Prescription amendment or replacement

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-057                                                      |
| Screen name           | Prescription amendment or replacement                      |
| Module                | Prescription management                                    |
| Route or parent       | `/prescriptions`                                           |
| Presentation          | Amendment dialog and timeline                              |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 3 target sequence                                    |

**Baseline.** No replacement relationship or history.

## Business purpose

Create a linked correction while preserving the issued original.

## Access control

Proposed for an eligible clinic role. Approve exact grants in the role and permission matrix before release. Proposed authorized veterinarian, prescription.issue and a dedicated correction command.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/prescriptions` when the parent route or workflow is available. Dismiss the dialog to return to the initiating page and control.

Related screens are [Issued prescription details](../prescription-management/s-055-issued-prescription-details.md), [Prescription document preview](../prescription-management/s-056-prescription-document-preview.md).
Related workflow is [Prescription Lifecycle](../../workflows/PRESCRIPTION_LIFECYCLE.md).

## UI structure

The heading identifies the current action. The fields appear in the order below with inline validation. A primary action follows the inputs, and a cancel or close control returns to the parent when this is a dialog.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field                      | Label                    | Description                               | TypeScript type | Required | Editability | Default        | Example                  | Validation                                                  | Source          | Proposed API property      | Classification         | Visibility                        |
| -------------------------- | ------------------------ | ----------------------------------------- | --------------- | -------- | ----------- | -------------- | ------------------------ | ----------------------------------------------------------- | --------------- | -------------------------- | ---------------------- | --------------------------------- |
| `rx.id`                    | Rx ID                    | Prescription · rx id                      | `string`        | Required | Read-only   | Existing value | RX-1002                  | Use an opaque stable identifier or backend-issued reference | Proposed entity | `rx.id`                    | Clinical               | When the authorized state renders |
| `rx.replacesId`            | Original issue reference | Prescription · original issue reference   | `string`        | Required | Editable    | Blank          | RX-1001                  | Resolve an immutable issued prescription in scope           | Proposed entity | `rx.replacesId`            | Clinical               | When the authorized state renders |
| `clinical.amendmentReason` | Reason for amendment     | Clinical encounter · reason for amendment | `string`        | Required | Editable    | Blank          | Documentation correction | Require meaningful reason for an attributable amendment     | Proposed entity | `clinical.amendmentReason` | Clinical audit         | When the authorized state renders |
| `rx.approval`              | Veterinarian approval    | Prescription · veterinarian approval      | `boolean`       | Required | Editable    | Blank          | true                     | Require affirmative action from an authorized veterinarian  | Proposed entity | `rx.approval`              | Clinical authorization | When the authorized state renders |

## User actions

- **Create linked correction.** Requires the documented access policy, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The proposed service action requires workflow and contract approval. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.
- **Cancel or close.** Dismiss the interaction and return to the parent. Unsaved edits stay uncommitted.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

The replacement identifies the original issue and the corrective reason with preserved authorship.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Keep the dialog bounded on desktop. On tablet and mobile allow its content to scroll while retaining access to all fields and actions.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Create linked correction” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “The replacement identifies the original issue and the corrective reason with preserved authorship”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Create linked correction”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “The replacement identifies the original issue and the corrective reason with preserved authorship”.

## Visual reference

No browser screenshot is recorded for this state.
