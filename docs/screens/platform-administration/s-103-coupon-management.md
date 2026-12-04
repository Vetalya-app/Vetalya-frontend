# Coupon management

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-103                                     |
| Screen name           | Coupon management                         |
| Module                | Platform administration                   |
| Route or parent       | `/admin/coupons`                          |
| Presentation          | List page                                 |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 5 target sequence                   |

**Baseline.** Searchable coupon metadata.
**Current demo.** Coupon list.

## Business purpose

Review coupon codes, expiry and status.

## Access control

Platform administrators with `platform.read`.

Platform scope. Platform administrators use the platform role without selecting a clinic.

Organization plan access is outside this state. Platform role eligibility or identity proof may still apply.

## Entry and exit points

Enter from `/admin/coupons` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Apply coupon](../subscription-management/s-093-apply-coupon.md), [Platform dashboard](../platform-administration/s-096-platform-dashboard.md), [Create or edit coupon](../platform-administration/s-104-create-or-edit-coupon.md).
Related workflow is [Veterinarian Verification](../../workflows/VETERINARIAN_VERIFICATION.md).

## UI structure

A page heading precedes search, status filter and sortable table columns. Rows display status badges. Open and add controls depend on permission. Pagination controls move between result slices.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field             | Label          | Description       | TypeScript type | Required | Editability | Default        | Example    | Validation                                       | Source                   | Proposed API property | Classification | Visibility                        |
| ----------------- | -------------- | ----------------- | --------------- | -------- | ----------- | -------------- | ---------- | ------------------------------------------------ | ------------------------ | --------------------- | -------------- | --------------------------------- |
| `coupon.code`     | Code           | Coupon · code     | `string`        | Required | Read-only   | Existing value | WELCOME10  | Use a normalized unique eligible code            | `admin/coupons` metadata | `values.code`         | Commercial     | When the authorized state renders |
| `coupon.discount` | Discount       | Coupon · discount | `string`        | Required | Read-only   | Existing value | 10%        | Validate approved percentage or amount bounds    | `admin/coupons` metadata | `values.discount`     | Commercial     | When the authorized state renders |
| `coupon.expiry`   | Expiry         | Coupon · expiry   | `string`        | Required | Read-only   | Existing value | 2027-01-31 | Valid expiry date interpreted in agreed timezone | `admin/coupons` metadata | `values.expiry`       | Commercial     | When the authorized state renders |
| `coupon.status`   | Status         | Coupon · status   | `string`        | Required | Read-only   | Existing value | Active     | Use approved coupon states                       | `admin/coupons` metadata | `values.status`       | Commercial     | When the authorized state renders |
| `search`          | Search records | Search term       | `string`        | Optional | Editable    | Empty          | Bruno      | Treat input as plain text                        | List control             | `search`              | User input     | Table toolbar                     |
| `status`          | Filter status  | Exact list status | `string`        | Optional | Editable    | All            | Active     | Use returned choices                             | List control             | `status`              | Internal       | Table toolbar                     |
| `page`            | Page           | Result window     | `number`        | Required | Editable    | 1              | 2          | Use positive page in result range                | Pagination               | `page`                | Internal       | Multi-page result                 |

## User actions

- **Find or open coupon metadata.** Requires `platform.read`, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `GET /platform/records/{resource}` contract family for `admin/coupons`. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.
- **Search and filter.** Use the list read permission. Changing search or status changes the result set and returns to page one. A safe failed read can be retried.
- **Sort and paginate.** Use the column heading or page control. The query updates the result window without modifying records.

## Data dependencies

The current fictional fixture family is `admin/coupons`. Proposed reads use `GET /platform/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Only eligible and active coupon definitions may apply to a subscription.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

On desktop show the complete table and its controls. On tablet keep filters accessible. On mobile allow the wide table to scroll horizontally and keep row actions reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Find or open coupon metadata” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Only eligible and active coupon definitions may apply to a subscription”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Find or open coupon metadata”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Only eligible and active coupon definitions may apply to a subscription”.

## Visual reference

![Demo screenshot of Coupon management](../visuals/s-103.png)
