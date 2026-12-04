# Create prescription

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-051                                     |
| Screen name           | Create prescription                       |
| Module                | Prescription management                   |
| Route or parent       | `/prescriptions`                          |
| Presentation          | Record dialog                             |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 3 target sequence                   |

**Baseline.** Rx ID, patient, doctor and status metadata only.
**Current demo.** Create prescription metadata draft.

## Business purpose

Create a draft related to an encounter and pet.

## Access control

Organization admins, clinic managers and veterinarians with `prescription.read`. Current metadata writes require `prescription.create`.

Use the active organization and its selected location. Requests for a different location are out of scope.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/prescriptions` when the parent route or workflow is available. Dismiss the dialog to return to the initiating page and control.

Related screens are [Prescription directory](../prescription-management/s-050-prescription-directory.md), [Medication editor](../prescription-management/s-052-medication-editor.md), [Draft prescription preview](../prescription-management/s-053-draft-prescription-preview.md).
Related workflow is [Prescription Lifecycle](../../workflows/PRESCRIPTION_LIFECYCLE.md).

## UI structure

The heading identifies the current action. The fields appear in the order below with inline validation. A primary action follows the inputs, and a cancel or close control returns to the parent when this is a dialog.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field          | Label        | Description                 | TypeScript type | Required | Editability | Default        | Example   | Validation                                                   | Source                   | Proposed API property   | Classification | Visibility                        |
| -------------- | ------------ | --------------------------- | --------------- | -------- | ----------- | -------------- | --------- | ------------------------------------------------------------ | ------------------------ | ----------------------- | -------------- | --------------------------------- |
| `rx.id`        | Rx ID        | Prescription · rx id        | `string`        | Required | Read-only   | Existing value | RX-1002   | Use an opaque stable identifier or backend-issued reference  | `prescriptions` metadata | `values.prescriptionId` | Clinical       | When the authorized state renders |
| `patient.name` | Pet          | Patient · pet               | `string`        | Required | Editable    | Blank          | Bruno     | Trim whitespace and require a name or select an existing pet | `prescriptions` metadata | `values.patient`        | Patient        | When the authorized state renders |
| `vet.name`     | Veterinarian | Veterinarian · veterinarian | `string`        | Required | Editable    | Blank          | Dr. Mehta | Select a veterinarian in scope for linked records            | `prescriptions` metadata | `values.doctor`         | Staff          | When the authorized state renders |
| `rx.status`    | Status       | Prescription · status       | `string`        | Required | Read-only   | Draft          | Draft     | Draft and issued states require approved transitions         | `prescriptions` metadata | `values.status`         | Clinical       | When the authorized state renders |

## User actions

- **Save prescription draft.** Requires `prescription.create`, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `POST /organizations/{organizationId}/locations/{locationId}/records/{resource}` contract family for `prescriptions`. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.
- **Cancel or close.** Dismiss the interaction and return to the parent. Unsaved edits stay uncommitted.

## Data dependencies

The current fictional fixture family is `prescriptions`. Proposed reads use `GET /organizations/{organizationId}/locations/{locationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

A draft is editable by an authorized veterinarian and cannot be treated as issued.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Keep the dialog bounded on desktop. On tablet and mobile allow its content to scroll while retaining access to all fields and actions.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Save prescription draft” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “A draft is editable by an authorized veterinarian and cannot be treated as issued”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given the veterinarian opens a new prescription, when the form appears, then status is Draft and the dispensing warning is visible before saving.
- Given a saved draft is reopened, when the authorized viewer reviews it, then the warning remains visible and the record can be edited only with the draft permission.

## Visual reference

![Demo screenshot of Create prescription](../visuals/s-051.png)
