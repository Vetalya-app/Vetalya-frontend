# Doctor availability

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-076                                     |
| Screen name           | Doctor availability                       |
| Module                | Team and scheduling                       |
| Route or parent       | `/scheduling`                             |
| Presentation          | List page                                 |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 4 target sequence                   |

**Baseline.** Searchable doctor, day, start and end text fields.
**Current demo.** Search and review schedule metadata.

## Business purpose

Review availability used when selecting an appointment slot.

## Access control

Organization admins, clinic managers, veterinarians and veterinary assistants with `schedule.read`.

Use the active organization and its selected location. Requests for a different location are out of scope.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/scheduling` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Weekly calendar](../appointment-management/s-020-weekly-calendar.md), [Doctors directory](../team-and-scheduling/s-071-doctors-directory.md), [Weekly working schedule](../team-and-scheduling/s-077-weekly-working-schedule.md), [Leave and unavailable periods](../team-and-scheduling/s-078-leave-and-unavailable-periods.md).
Related workflow is [Staff Management](../../workflows/STAFF_MANAGEMENT.md).

## UI structure

A page heading precedes search, status filter and sortable table columns. Rows display status badges. Open and add controls depend on permission. Pagination controls move between result slices.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field             | Label          | Description                 | TypeScript type | Required | Editability | Default        | Example   | Validation                                        | Source                | Proposed API property | Classification | Visibility                        |
| ----------------- | -------------- | --------------------------- | --------------- | -------- | ----------- | -------------- | --------- | ------------------------------------------------- | --------------------- | --------------------- | -------------- | --------------------------------- |
| `vet.name`        | Veterinarian   | Veterinarian · veterinarian | `string`        | Required | Read-only   | Existing value | Dr. Mehta | Select a veterinarian in scope for linked records | `scheduling` metadata | `values.doctor`       | Staff          | When the authorized state renders |
| `schedule.day`    | Day            | Schedule · day              | `string`        | Required | Read-only   | Existing value | Monday    | Use a recognized weekday in clinic timezone       | `scheduling` metadata | `values.day`          | Staff schedule | When the authorized state renders |
| `schedule.start`  | Start          | Schedule · start            | `string`        | Required | Read-only   | Existing value | 09:00     | Use valid local time                              | `scheduling` metadata | `values.start`        | Staff schedule | When the authorized state renders |
| `schedule.end`    | End            | Schedule · end              | `string`        | Required | Read-only   | Existing value | 18:00     | Use valid local time and validate range           | `scheduling` metadata | `values.end`          | Staff schedule | When the authorized state renders |
| `schedule.status` | Status         | Schedule · status           | `string`        | Required | Read-only   | Existing value | Active    | Use an approved schedule state                    | `scheduling` metadata | `values.status`       | Staff schedule | When the authorized state renders |
| `search`          | Search records | Search term                 | `string`        | Optional | Editable    | Empty          | Bruno     | Treat input as plain text                         | List control          | `search`              | User input     | Table toolbar                     |
| `status`          | Filter status  | Exact list status           | `string`        | Optional | Editable    | All            | Active    | Use returned choices                              | List control          | `status`              | Internal       | Table toolbar                     |
| `page`            | Page           | Result window               | `number`        | Required | Editable    | 1              | 2         | Use positive page in result range                 | Pagination            | `page`                | Internal       | Multi-page result                 |

## User actions

- **Find or edit availability.** Requires `schedule.read`, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `GET /organizations/{organizationId}/locations/{locationId}/records/{resource}` contract family for `scheduling`. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.
- **Search and filter.** Use the list read permission. Changing search or status changes the result set and returns to page one. A safe failed read can be retried.
- **Sort and paginate.** Use the column heading or page control. The query updates the result window without modifying records.

## Data dependencies

The current fictional fixture family is `scheduling`. Proposed reads use `GET /organizations/{organizationId}/locations/{locationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Availability display uses the active clinic context and explicit time windows.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

On desktop show the complete table and its controls. On tablet keep filters accessible. On mobile allow the wide table to scroll horizontally and keep row actions reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Find or edit availability” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Availability display uses the active clinic context and explicit time windows”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Find or edit availability”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Availability display uses the active clinic context and explicit time windows”.

## Visual reference

![Demo screenshot of Doctor availability](../visuals/s-076.png)
