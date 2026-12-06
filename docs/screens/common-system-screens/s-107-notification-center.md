# Notification center

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-107                                     |
| Screen name           | Notification center                       |
| Module                | Common system screens                     |
| Route or parent       | `/notifications`                          |
| Presentation          | List page                                 |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 4 target sequence                   |

**Baseline.** List with editable title, details and status.
**Current demo.** Workspace notification metadata list.

## Business purpose

Review accessible workspace updates and reminders.

## Access control

Organization admins, clinic managers, veterinarians, receptionists and veterinary assistants with `notification.read`.

Use the active organization membership. An organization-scoped record is shared across that organization’s permitted locations.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/notifications` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Follow-up reminders](../vaccination-and-reminders/s-062-follow-up-reminders.md), [Reminder history](../vaccination-and-reminders/s-063-reminder-history.md), [Notification preferences](../clinic-administration/s-085-notification-preferences.md).

## UI structure

A page heading precedes search, status filter and sortable table columns. Rows display status badges. Open and add controls depend on permission. Pagination controls move between result slices.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field                  | Label          | Description            | TypeScript type | Required | Editability | Default        | Example            | Validation                                          | Source                   | Proposed API property | Classification        | Visibility                        |
| ---------------------- | -------------- | ---------------------- | --------------- | -------- | ----------- | -------------- | ------------------ | --------------------------------------------------- | ------------------------ | --------------------- | --------------------- | --------------------------------- |
| `notification.title`   | Title          | Notification · title   | `string`        | Required | Read-only   | Existing value | Appointment update | Trim and require a nonempty title                   | `notifications` metadata | `values.title`        | Internal              | When the authorized state renders |
| `notification.details` | Details        | Notification · details | `string`        | Required | Read-only   | Existing value | Check-in recorded  | Exclude private clinical note contents from summary | `notifications` metadata | `values.details`      | Potentially sensitive | When the authorized state renders |
| `notification.status`  | Status         | Notification · status  | `string`        | Required | Read-only   | Existing value | Unread             | Use agreed read or delivery status, as applicable   | `notifications` metadata | `values.status`       | Internal              | When the authorized state renders |
| `search`               | Search records | Search term            | `string`        | Optional | Editable    | Empty          | Bruno              | Treat input as plain text                           | List control             | `search`              | User input            | Table toolbar                     |
| `status`               | Filter status  | Exact list status      | `string`        | Optional | Editable    | All            | Active             | Use returned choices                                | List control             | `status`              | Internal              | Table toolbar                     |
| `page`                 | Page           | Result window          | `number`        | Required | Editable    | 1              | 2                  | Use positive page in result range                   | Pagination               | `page`                | Internal              | Multi-page result                 |

## User actions

- **Find or update notification metadata.** Requires `notification.read`, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `GET /organizations/{organizationId}/records/{resource}` contract family for `notifications`. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.
- **Search and filter.** Use the list read permission. Changing search or status changes the result set and returns to page one. A safe failed read can be retried.
- **Sort and paginate.** Use the column heading or page control. The query updates the result window without modifying records.

## Data dependencies

The current fictional fixture family is `notifications`. Proposed reads use `GET /organizations/{organizationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Notifications are scoped to the permitted workspace and private clinical notes stay private.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

On desktop show the complete table and its controls. On tablet keep filters accessible. On mobile allow the wide table to scroll horizontally and keep row actions reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Find or update notification metadata” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Notifications are scoped to the permitted workspace and private clinical notes stay private”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Find or update notification metadata”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Notifications are scoped to the permitted workspace and private clinical notes stay private”.

## Visual reference

![Demo screenshot of Notification center](../visuals/s-107.png)

## View, filters and Pet navigation

The notification directory offers Table and Cards with search, sort and status filters. A notification without a structured Pet reference displays its existing message text.
