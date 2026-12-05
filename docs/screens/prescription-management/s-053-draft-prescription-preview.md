# Draft prescription preview

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-053                                     |
| Screen name           | Draft prescription preview                |
| Module                | Prescription management                   |
| Route or parent       | `/prescriptions`                          |
| Presentation          | Document preview state                    |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 3 target sequence                   |

**Baseline.** No rendering of draft content.
**Current demo.** The draft dialog displays the dispensing restriction.
The warning appears in the draft record dialog. A printable clinical preview is proposed.

## Business purpose

Review a watermarked draft before approval.

## Access control

Organization admins, clinic managers and veterinarians with `prescription.read`. Proposed prescription.read with active draft access.

Use the active organization and its selected location. Requests for a different location are out of scope.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/prescriptions` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Create prescription](../prescription-management/s-051-create-prescription.md), [Medication editor](../prescription-management/s-052-medication-editor.md), [Finalization confirmation](../prescription-management/s-054-finalization-confirmation.md).
Related workflow is [Prescription Lifecycle](../../workflows/PRESCRIPTION_LIFECYCLE.md).

## UI structure

A heading identifies the condition. The body shows any safe diagnostic information and an actionable recovery control.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field              | Label               | Description                        | TypeScript type | Required | Editability | Default        | Example                       | Validation                                                     | Source                   | Frontend field          | Classification | Visibility                        |
| ------------------ | ------------------- | ---------------------------------- | --------------- | -------- | ----------- | -------------- | ----------------------------- | -------------------------------------------------------------- | ------------------------ | ----------------------- | -------------- | --------------------------------- |
| `rx.id`            | Rx ID               | Prescription · rx id               | `string`        | Required | Read-only   | Existing value | RX-1002                       | Use an opaque stable identifier or backend-issued reference    | `prescriptions` metadata | `values.prescriptionId` | Clinical       | When the authorized state renders |
| `pet.name`         | Pet                 | Pet · pet                          | `string`        | Required | Read-only   | Existing value | Bruno                         | Trim whitespace and require a name or select an existing pet   | `prescriptions` metadata | `values.pet`            | Pet            | When the authorized state renders |
| `caregiver.name`   | Caregiver           | Caregiver · caregiver              | `string`        | Required | Read-only   | Existing value | Aarav Sharma                  | Trim and require a name or select an existing caregiver        | Proposed entity          | `caregiver.name`        | Personal       | When the authorized state renders |
| `location.name`    | Clinic name         | Location · clinic name             | `string`        | Required | Read-only   | Existing value | Pune Central                  | Trim whitespace and require a nonempty name                    | Proposed entity          | `location.name`         | Internal       | When the authorized state renders |
| `vet.name`         | Veterinarian        | Veterinarian · veterinarian        | `string`        | Required | Read-only   | Existing value | Dr. Mehta                     | Select a veterinarian in scope for linked records              | `prescriptions` metadata | `values.doctor`         | Staff          | When the authorized state renders |
| `vet.registration` | Registration number | Veterinarian · registration number | `string`        | Required | Read-only   | Existing value | DEMO-001                      | Require a nonempty council-issued number and manual validation | Proposed entity          | `vet.registration`      | Professional   | When the authorized state renders |
| `rx.medication`    | Medication name     | Prescription · medication name     | `string`        | Required | Read-only   | Existing value | Clinician-entered medication  | Require prescriber-supplied name                               | Proposed entity          | `rx.medication`         | Clinical       | When the authorized state renders |
| `rx.strength`      | Strength            | Prescription · strength            | `string`        | Required | Read-only   | Existing value | Clinician-entered strength    | Require prescriber-supplied value                              | Proposed entity          | `rx.strength`           | Clinical       | When the authorized state renders |
| `rx.formulation`   | Formulation         | Prescription · formulation         | `string`        | Required | Read-only   | Existing value | Clinician-entered formulation | Require prescriber-supplied form                               | Proposed entity          | `rx.formulation`        | Clinical       | When the authorized state renders |
| `rx.dose`          | Dose                | Prescription · dose                | `string`        | Required | Read-only   | Existing value | Clinician-entered dose        | Require prescriber-supplied instructions                       | Proposed entity          | `rx.dose`               | Clinical       | When the authorized state renders |
| `rx.route`         | Route               | Prescription · route               | `string`        | Required | Read-only   | Existing value | Clinician-entered route       | Require prescriber-supplied route                              | Proposed entity          | `rx.route`              | Clinical       | When the authorized state renders |
| `rx.frequency`     | Frequency           | Prescription · frequency           | `string`        | Required | Read-only   | Existing value | Clinician-entered frequency   | Require prescriber-supplied timing                             | Proposed entity          | `rx.frequency`          | Clinical       | When the authorized state renders |
| `rx.duration`      | Duration            | Prescription · duration            | `string`        | Required | Read-only   | Existing value | Clinician-entered duration    | Require prescriber-supplied duration                           | Proposed entity          | `rx.duration`           | Clinical       | When the authorized state renders |
| `rx.instructions`  | Instructions        | Prescription · instructions        | `string`        | Optional | Read-only   | Existing value | Clinician-entered text        | Limit length and never generate clinical advice                | Proposed entity          | `rx.instructions`       | Clinical       | When available or applicable      |

## User actions

- **Review draft preview.** Requires `prescription.read`, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `GET /organizations/{organizationId}/locations/{locationId}/records/{resource}` contract family for `prescriptions`. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

The current fictional fixture family is `prescriptions`. Proposed reads use `GET /organizations/{organizationId}/locations/{locationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Loading preview, visible draft watermark, unavailable draft, forbidden.

## Business rules

Every draft preview visibly reads DRAFT — NOT VALID FOR DISPENSING.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Read-only views open in a native modal drawer anchored to the right on desktop and full width on mobile. Editable records continue to open in the standard record form dialog.

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Review draft preview” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Every draft preview visibly reads DRAFT — NOT VALID FOR DISPENSING”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given a draft record is opened, when the dialog renders, then the exact phrase DRAFT — NOT VALID FOR DISPENSING is visible.
- Given the proposed printable draft is implemented, when it is printed or otherwise rendered, then the same warning appears in its visual output.

## Visual reference

The edit form shows the draft restriction. The printable preview remains proposed.

![Browser reference from Create prescription](../visuals/s-051.png)
