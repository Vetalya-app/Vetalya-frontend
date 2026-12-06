# Billing dashboard

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-064                                     |
| Screen name           | Billing dashboard                         |
| Module                | Billing                                   |
| Route or parent       | `/billing`                                |
| Presentation          | List page                                 |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 4 target sequence                   |

**Baseline.** Searchable invoice metadata and INR column.
**Current demo.** INR invoice metadata list.

## Business purpose

Track invoices and their payment states.

## Access control

Organization admins, clinic managers and receptionists with `billing.read`.

Use the active organization and its selected location. Requests for a different location are out of scope.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/billing` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Create invoice](../billing/s-065-create-invoice.md), [Invoice details](../billing/s-066-invoice-details.md), [Outstanding payments](../billing/s-070-outstanding-payments.md).
Related workflow is [Billing Workflow](../../workflows/BILLING_WORKFLOW.md).

## UI structure

A page heading precedes search, status filter and sortable table columns. Rows display status badges. Open and add controls depend on permission. Pagination controls move between result slices.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field            | Label          | Description          | TypeScript type                | Required | Editability | Default        | Example | Validation                                                   | Source             | Frontend field   | Classification | Visibility                        |
| ---------------- | -------------- | -------------------- | ------------------------------ | -------- | ----------- | -------------- | ------- | ------------------------------------------------------------ | ------------------ | ---------------- | -------------- | --------------------------------- |
| `invoice.id`     | Invoice        | Invoice · invoice    | `string`                       | Required | Read-only   | Existing value | INV-101 | Use an agreed invoice identifier                             | `billing` metadata | `values.invoice` | Financial      | When the authorized state renders |
| `pet.name`       | Pet            | Pet · pet            | `string`                       | Required | Read-only   | Existing value | Bruno   | Trim whitespace and require a name or select an existing pet | `billing` metadata | `values.pet`     | Pet            | When the authorized state renders |
| `invoice.amount` | Amount (₹)     | Invoice · amount (₹) | `string` demo, `number` target | Required | Read-only   | Existing value | 500     | Use a valid nonnegative INR amount and agreed precision      | `billing` metadata | `values.amount`  | Financial      | When the authorized state renders |
| `invoice.status` | Status         | Invoice · status     | `string`                       | Required | Read-only   | Existing value | Pending | Use a supported state and eventually derive payment status   | `billing` metadata | `values.status`  | Financial      | When the authorized state renders |
| `search`         | Search records | Search term          | `string`                       | Optional | Editable    | Empty          | Bruno   | Treat input as plain text                                    | List control       | `search`         | User input     | Table toolbar                     |
| `status`         | Filter status  | Exact list status    | `string`                       | Optional | Editable    | All            | Active  | Use returned choices                                         | List control       | `status`         | Internal       | Table toolbar                     |
| `page`           | Page           | Result window        | `number`                       | Required | Editable    | 1              | 2       | Use positive page in result range                            | Pagination         | `page`           | Internal       | Multi-page result                 |

## User actions

- **Search or open invoice.** Requires `billing.read`, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `GET /organizations/{organizationId}/locations/{locationId}/records/{resource}` contract family for `billing`. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.
- **Search and filter.** Use the list read permission. Changing search or status changes the result set and returns to page one. A safe failed read can be retried.
- **Sort and paginate.** Use the column heading or page control. The query updates the result window without modifying records.

## Data dependencies

The current fictional fixture family is `billing`. Proposed reads use `GET /organizations/{organizationId}/locations/{locationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Display monetary values in INR and preserve exact storage precision.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

On desktop show the complete table and its controls. On tablet keep filters accessible. On mobile allow the wide table to scroll horizontally and keep row actions reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Search or open invoice” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Display monetary values in INR and preserve exact storage precision”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given invoice metadata contains amount 500, when the list renders, then the display formats it in INR and the source amount remains unchanged.
- Given an amount greater than two decimal places, when submitted through the demo invoice form, then a field error prevents saving.

## Visual reference

![Demo screenshot of Billing dashboard](../visuals/s-064.png)

## View, filters and Pet navigation

Choose Table or Cards and filter invoice metadata by status and recorded date. A verified Pet name link opens the Pet chart with the originating consultation where available. Financial visibility follows the existing billing grant.
