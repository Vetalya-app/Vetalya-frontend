# Staff directory

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-072                                     |
| Screen name           | Staff directory                           |
| Module                | Team and scheduling                       |
| Route or parent       | `/team`                                   |
| Presentation          | List page or tab                          |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 4 target sequence                   |

**Baseline.** Searchable mixed team table.
**Current demo.** Team membership metadata list.

## Business purpose

View existing organization and location staff memberships.

## Access control

Organization admins and clinic managers with `staff.read`.

Use the active organization membership. An organization-scoped record is shared across that organization’s permitted locations.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/team` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Doctors directory](../team-and-scheduling/s-071-doctors-directory.md), [Invite staff](../team-and-scheduling/s-073-invite-staff.md), [Staff profile](../team-and-scheduling/s-074-staff-profile.md).
Related workflow is [Staff Management](../../workflows/STAFF_MANAGEMENT.md).

## UI structure

A page heading precedes search, status filter and sortable table columns. Rows display status badges. Open and add controls depend on permission. Pagination controls move between result slices.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field             | Label          | Description           | TypeScript type              | Required | Editability | Default        | Example      | Validation                                         | Source          | Proposed API property | Classification | Visibility                        |
| ----------------- | -------------- | --------------------- | ---------------------------- | -------- | ----------- | -------------- | ------------ | -------------------------------------------------- | --------------- | --------------------- | -------------- | --------------------------------- |
| `staff.name`      | Name           | Staff · name          | `string`                     | Required | Read-only   | Existing value | Demo Member  | Trim and require a name                            | `team` metadata | `values.name`         | Staff          | When the authorized state renders |
| `staff.role`      | Role           | Staff · role          | `string` demo, `Role` target | Required | Read-only   | Existing value | RECEPTIONIST | Choose an assignable role from allowed enum values | `team` metadata | `values.role`         | Authorization  | When the authorized state renders |
| `staff.specialty` | Specialty      | Staff · specialty     | `string`                     | Optional | Read-only   | Existing value | Front desk   | Apply applicable specialty rules                   | `team` metadata | `values.specialty`    | Staff          | When available or applicable      |
| `staff.status`    | Member status  | Staff · member status | `string`                     | Required | Read-only   | Existing value | Active       | Use an allowed membership state                    | `team` metadata | `values.status`       | Authorization  | When the authorized state renders |
| `search`          | Search records | Search term           | `string`                     | Optional | Editable    | Empty          | Bruno        | Treat input as plain text                          | List control    | `search`              | User input     | Table toolbar                     |
| `status`          | Filter status  | Exact list status     | `string`                     | Optional | Editable    | All            | Active       | Use returned choices                               | List control    | `status`              | Internal       | Table toolbar                     |
| `page`            | Page           | Result window         | `number`                     | Required | Editable    | 1              | 2            | Use positive page in result range                  | Pagination      | `page`                | Internal       | Multi-page result                 |

## User actions

- **Find or edit team metadata.** Requires `staff.read`, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `GET /organizations/{organizationId}/records/{resource}` contract family for `team`. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.
- **Search and filter.** Use the list read permission. Changing search or status changes the result set and returns to page one. A safe failed read can be retried.
- **Sort and paginate.** Use the column heading or page control. The query updates the result window without modifying records.

## Data dependencies

The current fictional fixture family is `team`. Proposed reads use `GET /organizations/{organizationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Distinguish an active membership from a generic contact and limit changes by role.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Read-only views open in a native modal drawer anchored to the right on desktop and full width on mobile. Editable records continue to open in the standard record form dialog.

On desktop show the complete table and its controls. On tablet keep filters accessible. On mobile allow the wide table to scroll horizontally and keep row actions reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Find or edit team metadata” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Distinguish an active membership from a generic contact and limit changes by role”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Find or edit team metadata”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Distinguish an active membership from a generic contact and limit changes by role”.

## Visual reference

![Demo screenshot of Staff directory](../visuals/s-072.png)

## View, filters and Pet navigation

The Doctors & staff toolbar includes **View**, search, sort and **Filters**. Filter by role, specialty and status in either Table or Cards. Changing layouts preserves the result set and existing record actions.
