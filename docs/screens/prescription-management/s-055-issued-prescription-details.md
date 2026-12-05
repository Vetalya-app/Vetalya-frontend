# Issued prescription details

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-055                                     |
| Screen name           | Issued prescription details               |
| Module                | Prescription management                   |
| Route or parent       | `/prescriptions`                          |
| Presentation          | Read-only detail                          |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 3 target sequence                   |

**Baseline.** Issued item appears as an editable metadata row.
**Current demo.** Existing issued metadata opens in a read-only detail drawer.
Production issuance, versioned artifacts and printable previews are proposed.

## Business purpose

Review the issued artifact and original prescriber.

## Access control

Organization admins, clinic managers and veterinarians with `prescription.read`.

Use the active organization and its selected location. Requests for a different location are out of scope.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/prescriptions` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Authorized linked records also open from the [Pet chart's prescriptions section](../pet-management/s-032-pet-profile.md). The detail remains read-only.

Related screens are [Prescription directory](../prescription-management/s-050-prescription-directory.md), [Prescription document preview](../prescription-management/s-056-prescription-document-preview.md), [Prescription amendment or replacement](../prescription-management/s-057-prescription-amendment-or-replacement.md), [Caregiver document release](../prescription-management/s-058-caregiver-document-release.md).
Related workflow is [Prescription Lifecycle](../../workflows/PRESCRIPTION_LIFECYCLE.md).

## UI structure

The heading identifies the selected workspace or task. Group related fields, then provide a clearly labeled action.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field              | Label               | Description                        | TypeScript type | Required | Editability | Default        | Example              | Validation                                                     | Source                   | Frontend field          | Classification | Visibility                        |
| ------------------ | ------------------- | ---------------------------------- | --------------- | -------- | ----------- | -------------- | -------------------- | -------------------------------------------------------------- | ------------------------ | ----------------------- | -------------- | --------------------------------- |
| `rx.id`            | Rx ID               | Prescription · rx id               | `string`        | Required | Read-only   | Existing value | RX-1002              | Use an opaque stable identifier or backend-issued reference    | `prescriptions` metadata | `values.prescriptionId` | Clinical       | When the authorized state renders |
| `rx.issuedAt`      | Issue date          | Prescription · issue date          | `string`        | Required | Read-only   | Existing value | 2026-12-07T04:30:00Z | ISO 8601 date or instant agreed with backend                   | Proposed entity          | `rx.issuedAt`           | Clinical       | When the authorized state renders |
| `pet.name`         | Pet                 | Pet · pet                          | `string`        | Required | Read-only   | Existing value | Bruno                | Trim whitespace and require a name or select an existing pet   | `prescriptions` metadata | `values.pet`            | Pet            | When the authorized state renders |
| `caregiver.name`   | Caregiver           | Caregiver · caregiver              | `string`        | Required | Read-only   | Existing value | Aarav Sharma         | Trim and require a name or select an existing caregiver        | Proposed entity          | `caregiver.name`        | Personal       | When the authorized state renders |
| `location.name`    | Clinic name         | Location · clinic name             | `string`        | Required | Read-only   | Existing value | Pune Central         | Trim whitespace and require a nonempty name                    | Proposed entity          | `location.name`         | Internal       | When the authorized state renders |
| `vet.name`         | Veterinarian        | Veterinarian · veterinarian        | `string`        | Required | Read-only   | Existing value | Dr. Mehta            | Select a veterinarian in scope for linked records              | `prescriptions` metadata | `values.doctor`         | Staff          | When the authorized state renders |
| `vet.registration` | Registration number | Veterinarian · registration number | `string`        | Required | Read-only   | Existing value | DEMO-001             | Require a nonempty council-issued number and manual validation | Proposed entity          | `vet.registration`      | Professional   | When the authorized state renders |
| `rx.status`        | Status              | Prescription · status              | `string`        | Required | Read-only   | Existing value | Draft                | Draft and issued states require approved transitions           | `prescriptions` metadata | `values.status`         | Clinical       | When the authorized state renders |

## User actions

- **Review issued prescription.** Requires `prescription.read`, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `GET /organizations/{organizationId}/locations/{locationId}/records/{resource}` contract family for `prescriptions`. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

The current fictional fixture family is `prescriptions`. Proposed reads use `GET /organizations/{organizationId}/locations/{locationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Loading, issued metadata read-only, artifact unavailable, forbidden.

## Business rules

The issue record and its original author cannot be overwritten.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

This read-only view opens in a native modal drawer anchored to the right on desktop and full width on mobile.

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Review issued prescription” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “The issue record and its original author cannot be overwritten”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given seeded RX-1001 is Issued, when a viewer opens it, then the detail drawer offers no Save record action.
- Given a direct mock update is attempted for the issued row, when validation runs, then the immutable record error is returned and the revision stays the same.

## Visual reference

![Demo screenshot of Issued prescription details](../visuals/s-055.png)
