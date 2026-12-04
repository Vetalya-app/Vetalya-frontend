# Patient directory

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-029                                     |
| Screen name           | Patient directory                         |
| Module                | Patient management                        |
| Route or parent       | `/patients`                               |
| Presentation          | List page                                 |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 2 target sequence                   |

**Baseline.** Searchable pet metadata with generic add and edit.
**Current demo.** Searchable patient directory.

## Business purpose

Find an existing pet and avoid duplicate registration.

## Access control

Organization admins, clinic managers, veterinarians, receptionists and veterinary assistants with `patient.read`.

Use the active organization membership. An organization-scoped record is shared across that organization’s permitted locations.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/patients` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Register new pet](../patient-management/s-030-register-new-pet.md), [Edit pet details](../patient-management/s-031-edit-pet-details.md), [Patient profile](../patient-management/s-032-patient-profile.md).
Related workflow is [Patient Registration](../../workflows/PATIENT_REGISTRATION.md).

## UI structure

A page heading precedes search, status filter and sortable table columns. Rows display status badges. Open and add controls depend on permission. Pagination controls move between result slices.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field                  | Label           | Description               | TypeScript type | Required | Editability | Default        | Example         | Validation                                                                | Source              | Proposed API property | Classification   | Visibility                        |
| ---------------------- | --------------- | ------------------------- | --------------- | -------- | ----------- | -------------- | --------------- | ------------------------------------------------------------------------- | ------------------- | --------------------- | ---------------- | --------------------------------- |
| `patient.name`         | Pet             | Patient · pet             | `string`        | Required | Read-only   | Existing value | Bruno           | Trim whitespace and require a name or select an existing pet              | `patients` metadata | `values.pet`          | Patient          | When the authorized state renders |
| `patient.speciesBreed` | Species / breed | Patient · species / breed | `string`        | Required | Read-only   | Existing value | Dog / Labrador  | Use approved species options when available                               | `patients` metadata | `values.speciesBreed` | Patient          | When the authorized state renders |
| `caregiver.name`       | Caregiver       | Caregiver · caregiver     | `string`        | Required | Read-only   | Existing value | Aarav Sharma    | Trim and require a name or select an existing caregiver                   | `patients` metadata | `values.caregiver`    | Personal         | When the authorized state renders |
| `caregiver.phone`      | Phone           | Caregiver · phone         | `string`        | Optional | Read-only   | Existing value | +1 202 555 0142 | Accept usable international or Indian format and normalize when supported | `patients` metadata | `values.phone`        | Personal contact | When available or applicable      |
| `patient.status`       | Patient status  | Patient · patient status  | `string`        | Required | Read-only   | Existing value | Active          | Use an allowed patient status                                             | `patients` metadata | `values.status`       | Patient          | When the authorized state renders |
| `search`               | Search records  | Search term               | `string`        | Optional | Editable    | Empty          | Bruno           | Treat input as plain text                                                 | List control        | `search`              | User input       | Table toolbar                     |
| `status`               | Filter status   | Exact list status         | `string`        | Optional | Editable    | All            | Active          | Use returned choices                                                      | List control        | `status`              | Internal         | Table toolbar                     |
| `page`                 | Page            | Result window             | `number`        | Required | Editable    | 1              | 2               | Use positive page in result range                                         | Pagination          | `page`                | Internal         | Multi-page result                 |

## User actions

- **Find or open a patient.** Requires `patient.read`, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `GET /organizations/{organizationId}/records/{resource}` contract family for `patients`. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.
- **Search and filter.** Use the list read permission. Changing search or status changes the result set and returns to page one. A safe failed read can be retried.
- **Sort and paginate.** Use the column heading or page control. The query updates the result window without modifying records.

## Data dependencies

The current fictional fixture family is `patients`. Proposed reads use `GET /organizations/{organizationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Search only records within the permitted workspace and keep registration available to allowed roles.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

On desktop show the complete table and its controls. On tablet keep filters accessible. On mobile allow the wide table to scroll horizontally and keep row actions reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Find or open a patient” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Search only records within the permitted workspace and keep registration available to allowed roles”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an organization-scoped pet exists, when the user changes location in that organization, then the pet remains in the patient directory.
- Given another organization owns a similarly named patient, when the user searches, then only this organization’s rows can appear.

## Visual reference

![Demo screenshot of Patient directory](../visuals/s-029.png)

![Mobile demo screenshot of Patient directory](../visuals/s-029-mobile.png)

![Tablet demo screenshot of Patient directory](../visuals/s-029-tablet.png)
