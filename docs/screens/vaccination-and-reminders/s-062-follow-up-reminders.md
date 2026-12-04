# Follow-up reminders

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-062                                     |
| Screen name           | Follow-up reminders                       |
| Module                | Vaccination and reminders                 |
| Route or parent       | `/notifications`                          |
| Presentation          | Notification category and schedule dialog |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 3 target sequence                   |

**Baseline.** Notifications have generic details but no reminder schedule.
**Current demo.** Notification metadata list.
Reminder scheduling and delivery are proposed.

## Business purpose

Track reminders related to authorized follow-up actions.

## Access control

Organization admins, clinic managers, veterinarians, receptionists and veterinary assistants with `notification.read`.

Use the active organization membership. An organization-scoped record is shared across that organization’s permitted locations.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/notifications` when the parent route or workflow is available. Dismiss the dialog to return to the initiating page and control.

Related screens are [Follow-up scheduling](../consultation-management/s-046-follow-up-scheduling.md), [Upcoming vaccinations](../vaccination-and-reminders/s-061-upcoming-vaccinations.md), [Reminder history](../vaccination-and-reminders/s-063-reminder-history.md), [Notification center](../common-system-screens/s-107-notification-center.md).

## UI structure

A page heading precedes search, status filter and sortable table columns. Rows display status badges. Open and add controls depend on permission. Pagination controls move between result slices.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field                      | Label          | Description                  | TypeScript type | Required | Editability | Default | Example              | Validation                                          | Source                   | Proposed API property      | Classification        | Visibility                        |
| -------------------------- | -------------- | ---------------------------- | --------------- | -------- | ----------- | ------- | -------------------- | --------------------------------------------------- | ------------------------ | -------------------------- | --------------------- | --------------------------------- |
| `notification.title`       | Title          | Notification · title         | `string`        | Required | Editable    | Blank   | Appointment update   | Trim and require a nonempty title                   | `notifications` metadata | `values.title`             | Internal              | When the authorized state renders |
| `notification.details`     | Details        | Notification · details       | `string`        | Required | Editable    | Blank   | Check-in recorded    | Exclude private clinical note contents from summary | `notifications` metadata | `values.details`           | Potentially sensitive | When the authorized state renders |
| `notification.status`      | Status         | Notification · status        | `string`        | Required | Editable    | Blank   | Unread               | Use agreed read or delivery status, as applicable   | `notifications` metadata | `values.status`            | Internal              | When the authorized state renders |
| `notification.scheduledAt` | Scheduled for  | Notification · scheduled for | `string`        | Optional | Editable    | Blank   | 2026-12-07T04:00:00Z | Use ISO 8601 instant where scheduled                | Proposed entity          | `notification.scheduledAt` | Internal              | When available or applicable      |
| `search`                   | Search records | Search term                  | `string`        | Optional | Editable    | Empty   | Bruno                | Treat input as plain text                           | List control             | `search`                   | User input            | Table toolbar                     |
| `status`                   | Filter status  | Exact list status            | `string`        | Optional | Editable    | All     | Active               | Use returned choices                                | List control             | `status`                   | Internal              | Table toolbar                     |
| `page`                     | Page           | Result window                | `number`        | Required | Editable    | 1       | 2                    | Use positive page in result range                   | Pagination               | `page`                     | Internal              | Multi-page result                 |

## User actions

- **Schedule or review reminder.** Requires `notification.read`, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `GET /organizations/{organizationId}/records/{resource}` contract family for `notifications`. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.
- **Search and filter.** Use the list read permission. Changing search or status changes the result set and returns to page one. A safe failed read can be retried.
- **Sort and paginate.** Use the column heading or page control. The query updates the result window without modifying records.
- **Cancel or close.** Dismiss the interaction and return to the parent. Unsaved edits stay uncommitted.

## Data dependencies

The current fictional fixture family is `notifications`. Proposed reads use `GET /organizations/{organizationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

A reminder belongs to a specific event and authorized recipient and uses approved delivery preferences.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

On desktop show the complete table and its controls. On tablet keep filters accessible. On mobile allow the wide table to scroll horizontally and keep row actions reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Schedule or review reminder” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “A reminder belongs to a specific event and authorized recipient and uses approved delivery preferences”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Schedule or review reminder”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “A reminder belongs to a specific event and authorized recipient and uses approved delivery preferences”.

## Visual reference

The notification list is the proposed reminder entry point.

![Browser reference from Notification center](../visuals/s-107.png)
