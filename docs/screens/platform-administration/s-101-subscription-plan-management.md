# Subscription plan management

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-101                                     |
| Screen name           | Subscription plan management              |
| Module                | Platform administration                   |
| Route or parent       | `/admin/plans`                            |
| Presentation          | List page                                 |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 5 target sequence                   |

**Baseline.** Illustrative plan, price, seats, locations and status table.
**Current demo.** Illustrative plan metadata list.

## Business purpose

Browse plan definitions and availability.

## Access control

Platform administrators with `platform.read`.

Platform scope. Platform administrators use the platform role without selecting a clinic.

Organization plan access is outside this state. Platform role eligibility or identity proof may still apply.

## Entry and exit points

Enter from `/admin/plans` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Platform dashboard](../platform-administration/s-096-platform-dashboard.md), [Create or edit plan](../platform-administration/s-102-create-or-edit-plan.md).
Related workflow is [Veterinarian Verification](../../workflows/VETERINARIAN_VERIFICATION.md).

## UI structure

A page heading precedes search, status filter and sortable table columns. Rows display status badges. Open and add controls depend on permission. Pagination controls move between result slices.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field                           | Label                       | Description                                | TypeScript type | Required | Editability | Default        | Example | Validation                                                     | Source                 | Proposed API property | Classification | Visibility                        |
| ------------------------------- | --------------------------- | ------------------------------------------ | --------------- | -------- | ----------- | -------------- | ------- | -------------------------------------------------------------- | ---------------------- | --------------------- | -------------- | --------------------------------- |
| `subscription.plan`             | Plan                        | Subscription · plan                        | `string`        | Required | Read-only   | Existing value | Clinic  | Select a known plan from the approved catalog                  | `admin/plans` metadata | `values.plan`         | Commercial     | When the authorized state renders |
| `subscription.examplePrice`     | Illustrative price          | Subscription · illustrative price          | `string`        | Required | Read-only   | Existing value | ₹799    | Show as fictional unless pricing is approved                   | `admin/plans` metadata | `values.price`        | Commercial     | When the authorized state renders |
| `subscription.exampleSeats`     | Illustrative seat count     | Subscription · illustrative seat count     | `string`        | Required | Read-only   | Existing value | 1       | Use a labeled fictional example unless entitlement is approved | `admin/plans` metadata | `values.seats`        | Commercial     | When the authorized state renders |
| `subscription.exampleLocations` | Illustrative location count | Subscription · illustrative location count | `string`        | Required | Read-only   | Existing value | 1       | Use a labeled fictional example unless entitlement is approved | `admin/plans` metadata | `values.locations`    | Commercial     | When the authorized state renders |
| `subscription.status`           | Status                      | Subscription · status                      | `string`        | Required | Read-only   | Existing value | Trial   | Use a supported subscription lifecycle state                   | `admin/plans` metadata | `values.status`       | Commercial     | When the authorized state renders |
| `search`                        | Search records              | Search term                                | `string`        | Optional | Editable    | Empty          | Bruno   | Treat input as plain text                                      | List control           | `search`              | User input     | Table toolbar                     |
| `status`                        | Filter status               | Exact list status                          | `string`        | Optional | Editable    | All            | Active  | Use returned choices                                           | List control           | `status`              | Internal       | Table toolbar                     |
| `page`                          | Page                        | Result window                              | `number`        | Required | Editable    | 1              | 2       | Use positive page in result range                              | Pagination             | `page`                | Internal       | Multi-page result                 |

## User actions

- **Find or open plan metadata.** Requires `platform.read`, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `GET /platform/records/{resource}` contract family for `admin/plans`. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.
- **Search and filter.** Use the list read permission. Changing search or status changes the result set and returns to page one. A safe failed read can be retried.
- **Sort and paginate.** Use the column heading or page control. The query updates the result window without modifying records.

## Data dependencies

The current fictional fixture family is `admin/plans`. Proposed reads use `GET /platform/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Illustrative demo values are distinct from approved entitlement definitions.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

On desktop show the complete table and its controls. On tablet keep filters accessible. On mobile allow the wide table to scroll horizontally and keep row actions reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Find or open plan metadata” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Illustrative demo values are distinct from approved entitlement definitions”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Find or open plan metadata”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Illustrative demo values are distinct from approved entitlement definitions”.

## Visual reference

![Demo screenshot of Subscription plan management](../visuals/s-101.png)
