# Patient profile

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-032                                     |
| Screen name           | Patient profile                           |
| Module                | Patient management                        |
| Route or parent       | `/patients`                               |
| Presentation          | Detail drawer or page                     |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 2 target sequence                   |

**Baseline.** Editor exposes row metadata only.
**Current demo.** Patient metadata in the record dialog.
Linked history tabs are proposed.

## Business purpose

Review patient identity, caregivers and related history.

## Access control

Organization admins, clinic managers, veterinarians, receptionists and veterinary assistants with `patient.read`.

Use the active organization membership. An organization-scoped record is shared across that organization’s permitted locations.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/patients` when the parent route or workflow is available. Dismiss the dialog to return to the initiating page and control.

Related screens are [Edit pet details](../patient-management/s-031-edit-pet-details.md), [Medical history](../patient-management/s-033-medical-history.md), [Vaccination history](../patient-management/s-034-vaccination-history.md), [Allergy and health-alert management](../patient-management/s-035-allergy-and-health-alert-management.md), [Document history](../patient-management/s-036-document-history.md), [Caregiver management](../patient-management/s-037-caregiver-management.md).
Related workflow is [Patient Registration](../../workflows/PATIENT_REGISTRATION.md).

## UI structure

The heading identifies the current action. The fields appear in the order below with inline validation. A primary action follows the inputs, and a cancel or close control returns to the parent when this is a dialog.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field                  | Label           | Description               | TypeScript type | Required | Editability | Default        | Example         | Validation                                                                | Source              | Proposed API property | Classification   | Visibility                        |
| ---------------------- | --------------- | ------------------------- | --------------- | -------- | ----------- | -------------- | --------------- | ------------------------------------------------------------------------- | ------------------- | --------------------- | ---------------- | --------------------------------- |
| `patient.name`         | Pet             | Patient · pet             | `string`        | Required | Read-only   | Existing value | Bruno           | Trim whitespace and require a name or select an existing pet              | `patients` metadata | `values.pet`          | Patient          | When the authorized state renders |
| `patient.speciesBreed` | Species / breed | Patient · species / breed | `string`        | Required | Read-only   | Existing value | Dog / Labrador  | Use approved species options when available                               | `patients` metadata | `values.speciesBreed` | Patient          | When the authorized state renders |
| `caregiver.name`       | Caregiver       | Caregiver · caregiver     | `string`        | Required | Read-only   | Existing value | Aarav Sharma    | Trim and require a name or select an existing caregiver                   | `patients` metadata | `values.caregiver`    | Personal         | When the authorized state renders |
| `caregiver.phone`      | Phone           | Caregiver · phone         | `string`        | Optional | Read-only   | Existing value | +1 202 555 0142 | Accept usable international or Indian format and normalize when supported | `patients` metadata | `values.phone`        | Personal contact | When available or applicable      |
| `patient.status`       | Patient status  | Patient · patient status  | `string`        | Required | Read-only   | Existing value | Active          | Use an allowed patient status                                             | `patients` metadata | `values.status`       | Patient          | When the authorized state renders |

## User actions

- **Review patient profile.** Requires `patient.read`, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `GET /organizations/{organizationId}/records/{resource}` contract family for `patients`. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.
- **Cancel or close.** Dismiss the interaction and return to the parent. Unsaved edits stay uncommitted.

## Data dependencies

The current fictional fixture family is `patients`. Proposed reads use `GET /organizations/{organizationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Related records must refer to the selected patient's stable identity and viewer permissions.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Read-only views open in a native modal drawer anchored to the right on desktop and full width on mobile. Editable records continue to open in the standard record form dialog.

Keep the dialog bounded on desktop. On tablet and mobile allow its content to scroll while retaining access to all fields and actions.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Review patient profile” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Related records must refer to the selected patient's stable identity and viewer permissions”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Review patient profile”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Related records must refer to the selected patient's stable identity and viewer permissions”.

## Visual reference

The patient record dialog shows the current demographic subset.

![Browser reference from Edit pet details](../visuals/s-031.png)
