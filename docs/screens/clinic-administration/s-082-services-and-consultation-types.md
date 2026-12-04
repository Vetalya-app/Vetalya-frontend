# Services and consultation types

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-082                                     |
| Screen name           | Services and consultation types           |
| Module                | Clinic administration                     |
| Route or parent       | `/services`                               |
| Presentation          | List page and record dialog               |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 4 target sequence                   |

**Baseline.** Generic service, duration, price and status metadata.
**Current demo.** Service metadata and record dialogs.

## Business purpose

Manage services used in scheduling and billing.

## Access control

Organization admins and clinic managers with `service.read`. Current metadata writes require `service.manage`.

Use the active organization membership. An organization-scoped record is shared across that organization’s permitted locations.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/services` when the parent route or workflow is available. Dismiss the dialog to return to the initiating page and control.

Related screens are [Create appointment](../appointment-management/s-022-create-appointment.md), [Create invoice](../billing/s-065-create-invoice.md), [Organization profile](../clinic-administration/s-079-organization-profile.md).

## UI structure

A page heading precedes search, status filter and sortable table columns. Rows display status badges. Open and add controls depend on permission. Pagination controls move between result slices.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field              | Label          | Description         | TypeScript type                | Required | Editability | Default | Example      | Validation                                                    | Source              | Proposed API property | Classification | Visibility                        |
| ------------------ | -------------- | ------------------- | ------------------------------ | -------- | ----------- | ------- | ------------ | ------------------------------------------------------------- | ------------------- | --------------------- | -------------- | --------------------------------- |
| `service.name`     | Service        | Service · service   | `string`                       | Required | Editable    | Blank   | Consultation | Require a nonempty service name                               | `services` metadata | `values.service`      | Internal       | When the authorized state renders |
| `service.duration` | Duration       | Service · duration  | `string`                       | Required | Editable    | Blank   | 30 min       | Capture positive minutes in the confirmed scheduling contract | `services` metadata | `values.duration`     | Internal       | When the authorized state renders |
| `service.price`    | Price (₹)      | Service · price (₹) | `string` demo, `number` target | Required | Editable    | Blank   | 500          | Require a valid nonnegative INR amount                        | `services` metadata | `values.price`        | Financial      | When the authorized state renders |
| `service.status`   | Status         | Service · status    | `string`                       | Required | Editable    | Blank   | Active       | Use an allowed service status                                 | `services` metadata | `values.status`       | Internal       | When the authorized state renders |
| `search`           | Search records | Search term         | `string`                       | Optional | Editable    | Empty   | Bruno        | Treat input as plain text                                     | List control        | `search`              | User input     | Table toolbar                     |
| `status`           | Filter status  | Exact list status   | `string`                       | Optional | Editable    | All     | Active       | Use returned choices                                          | List control        | `status`              | Internal       | Table toolbar                     |
| `page`             | Page           | Result window       | `number`                       | Required | Editable    | 1       | 2            | Use positive page in result range                             | Pagination          | `page`                | Internal       | Multi-page result                 |

## User actions

- **Save service metadata.** Requires `service.manage`, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `PATCH /organizations/{organizationId}/records/{resource}/{recordId}` contract family for `services`. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.
- **Search and filter.** Use the list read permission. Changing search or status changes the result set and returns to page one. A safe failed read can be retried.
- **Sort and paginate.** Use the column heading or page control. The query updates the result window without modifying records.
- **Cancel or close.** Dismiss the interaction and return to the parent. Unsaved edits stay uncommitted.

## Data dependencies

The current fictional fixture family is `services`. Proposed reads use `GET /organizations/{organizationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Appointment service definitions need a positive duration and valid INR amount when applicable.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

On desktop show the complete table and its controls. On tablet keep filters accessible. On mobile allow the wide table to scroll horizontally and keep row actions reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Save service metadata” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Appointment service definitions need a positive duration and valid INR amount when applicable”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Save service metadata”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Appointment service definitions need a positive duration and valid INR amount when applicable”.

## Visual reference

![Demo screenshot of Services and consultation types](../visuals/s-082.png)
