# Prescription directory

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-050                                     |
| Screen name           | Prescription directory                    |
| Module                | Prescription management                   |
| Route or parent       | `/prescriptions`                          |
| Presentation          | List page                                 |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 3 target sequence                   |

**Baseline.** Search, filter and generic metadata editing.
**Current demo.** Draft and issued metadata list.

## Business purpose

Find drafts and issued prescription references.

## Access control

Organization admins, clinic managers and veterinarians with `prescription.read`.

Use the active organization and its selected location. Requests for a different location are out of scope.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/prescriptions` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Create prescription](../prescription-management/s-051-create-prescription.md), [Draft prescription preview](../prescription-management/s-053-draft-prescription-preview.md), [Issued prescription details](../prescription-management/s-055-issued-prescription-details.md).
Related workflow is [Prescription Lifecycle](../../workflows/PRESCRIPTION_LIFECYCLE.md).

## UI structure

A page heading precedes search, status filter and sortable table columns. Rows display status badges. Open and add controls depend on permission. Pagination controls move between result slices.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field       | Label          | Description                 | TypeScript type | Required | Editability | Default        | Example   | Validation                                                   | Source                   | Frontend field          | Classification | Visibility                        |
| ----------- | -------------- | --------------------------- | --------------- | -------- | ----------- | -------------- | --------- | ------------------------------------------------------------ | ------------------------ | ----------------------- | -------------- | --------------------------------- |
| `rx.id`     | Rx ID          | Prescription · rx id        | `string`        | Required | Read-only   | Existing value | RX-1002   | Use an opaque stable identifier or backend-issued reference  | `prescriptions` metadata | `values.prescriptionId` | Clinical       | When the authorized state renders |
| `pet.name`  | Pet            | Pet · pet                   | `string`        | Required | Read-only   | Existing value | Bruno     | Trim whitespace and require a name or select an existing pet | `prescriptions` metadata | `values.pet`            | Pet            | When the authorized state renders |
| `vet.name`  | Veterinarian   | Veterinarian · veterinarian | `string`        | Required | Read-only   | Existing value | Dr. Mehta | Select a veterinarian in scope for linked records            | `prescriptions` metadata | `values.doctor`         | Staff          | When the authorized state renders |
| `rx.status` | Status         | Prescription · status       | `string`        | Required | Read-only   | Existing value | Draft     | Draft and issued states require approved transitions         | `prescriptions` metadata | `values.status`         | Clinical       | When the authorized state renders |
| `search`    | Search records | Search term                 | `string`        | Optional | Editable    | Empty          | Bruno     | Treat input as plain text                                    | List control             | `search`                | User input     | Table toolbar                     |
| `status`    | Filter status  | Exact list status           | `string`        | Optional | Editable    | All            | Active    | Use returned choices                                         | List control             | `status`                | Internal       | Table toolbar                     |
| `page`      | Page           | Result window               | `number`        | Required | Editable    | 1              | 2         | Use positive page in result range                            | Pagination               | `page`                  | Internal       | Multi-page result                 |

## User actions

- **Find or open prescription metadata.** Requires `prescription.read`, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `GET /organizations/{organizationId}/locations/{locationId}/records/{resource}` contract family for `prescriptions`. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.
- **Search and filter.** Use the list read permission. Changing search or status changes the result set and returns to page one. A safe failed read can be retried.
- **Sort and paginate.** Use the column heading or page control. The query updates the result window without modifying records.

## Data dependencies

The current fictional fixture family is `prescriptions`. Proposed reads use `GET /organizations/{organizationId}/locations/{locationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Draft and issued states must have different edit affordances.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Read-only views open in a native modal drawer anchored to the right on desktop and full width on mobile. Editable records continue to open in the standard record form dialog.

On desktop show the complete table and its controls. On tablet keep filters accessible. On mobile allow the wide table to scroll horizontally and keep row actions reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Find or open prescription metadata” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Draft and issued states must have different edit affordances”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Find or open prescription metadata”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Draft and issued states must have different edit affordances”.

## Visual reference

![Demo screenshot of Prescription directory](../visuals/s-050.png)

## View, filters and Pet navigation

Choose Table or Cards and filter by veterinarian, status and recorded date. The Pet name opens its chart when a verified ID is available. The originating consultation carries forward where the prescription records it.
