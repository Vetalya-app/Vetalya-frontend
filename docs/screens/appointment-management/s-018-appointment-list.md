# Appointment list

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-018                                     |
| Screen name           | Appointment list                          |
| Module                | Appointment management                    |
| Route or parent       | `/appointments`                           |
| Presentation          | List page                                 |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 2 target sequence                   |

**Baseline.** Search, status filter and generic metadata editing.
**Current demo.** Searchable and filterable booking metadata, including dated, status, upcoming and unscheduled links from the dashboard.

## Business purpose

Find appointments and open booking or arrival workflows.

## Access control

Organization admins, clinic managers, veterinarians, receptionists and veterinary assistants with `appointment.read`.

Use the active organization and its selected location. Requests for a different location are out of scope.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Open **Appointments** from the workspace navigation or use a summary link on the [clinic overview](../dashboard/s-013-clinic-overview.md). The full directory remains available at `/appointments`.

Related screens are [Weekly calendar](../appointment-management/s-020-weekly-calendar.md), [Create appointment](../appointment-management/s-022-create-appointment.md), [Appointment details](../appointment-management/s-023-appointment-details.md), [Walk-in registration](../appointment-management/s-026-walk-in-registration.md), [Waiting queue](../appointment-management/s-028-waiting-queue.md).
Related workflow is [Appointment Lifecycle](../../workflows/APPOINTMENT_LIFECYCLE.md).

## UI structure

A page heading precedes search, status filter and sortable table columns. Separate Time and Date columns use Indian display format. **Date not assigned** identifies an older time-only record. Rows display text status badges. Open and add controls depend on permission. Pagination controls move between result slices. When a dashboard link limits the list by date or time, the page identifies that context and offers **Show all appointments** to return to the full directory.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field                 | Label          | Description                 | TypeScript type | Required                  | Editability | Default        | Example      | Validation                                                        | Source                  | Frontend field     | Classification | Visibility                        |
| --------------------- | -------------- | --------------------------- | --------------- | ------------------------- | ----------- | -------------- | ------------ | ----------------------------------------------------------------- | ----------------------- | ------------------ | -------------- | --------------------------------- |
| `appointment.time`    | Time           | Appointment · time          | `string`        | Required                  | Read-only   | Existing value | 09:00        | Require a valid local time and match approved booking rules       | `appointments` metadata | `values.time`      | Appointment    | When the authorized state renders |
| `appointment.date`    | Date           | Clinic-local day            | `string`        | Optional on older records | Read-only   | Saved date     | 4 Dec 2026   | Date is stored as `YYYY-MM-DD`                                    | `appointments` metadata | `values.date`      | Appointment    | When the authorized state renders |
| `pet.name`            | Pet            | Pet · pet                   | `string`        | Required                  | Read-only   | Existing value | Bruno        | Trim whitespace and require a name or select an existing pet      | `appointments` metadata | `values.pet`       | Pet            | When the authorized state renders |
| `petParent.name`      | Pet parent     | Pet parent name             | `string`        | Required                  | Read-only   | Existing value | Aarav Sharma | Trim and require a contact name                                   | `appointments` metadata | `values.caregiver` | Personal       | When the authorized state renders |
| `vet.name`            | Veterinarian   | Veterinarian · veterinarian | `string`        | Required                  | Read-only   | Existing value | Dr. Mehta    | Select a veterinarian in scope for linked records                 | `appointments` metadata | `values.doctor`    | Staff          | When the authorized state renders |
| `appointment.service` | Service        | Appointment · service       | `string`        | Required                  | Read-only   | Existing value | Consultation | Choose a service offered by the active clinic where supported     | `appointments` metadata | `values.service`   | Appointment    | When the authorized state renders |
| `appointment.status`  | Status         | Appointment · status        | `string`        | Required                  | Read-only   | Existing value | Confirmed    | Use a supported status transition for persisted lifecycle changes | `appointments` metadata | `values.status`    | Appointment    | When the authorized state renders |
| `search`              | Search records | Search term                 | `string`        | Optional                  | Editable    | Empty          | Bruno        | Treat input as plain text                                         | List control            | `search`           | User input     | Table toolbar                     |
| `status`              | Filter status  | Exact list status           | `string`        | Optional                  | Editable    | All            | Active       | Use returned choices                                              | List control            | `status`           | Internal       | Table toolbar                     |
| `page`                | Page           | Result window               | `number`        | Required                  | Editable    | 1              | 2            | Use positive page in result range                                 | Pagination              | `page`             | Internal       | Multi-page result                 |

## Dashboard links

| Dashboard summary | Directory query                               | Matching records                                                          |
| ----------------- | --------------------------------------------- | ------------------------------------------------------------------------- |
| Today’s bookings  | `date=YYYY-MM-DD`                             | All appointments on the selected clinic date, including cancelled records |
| Checked in        | `date=YYYY-MM-DD&status=Checked+in`           | Checked-in appointments on that date                                      |
| Waiting           | `date=YYYY-MM-DD&status=Waiting`              | Waiting appointments on that date                                         |
| Upcoming          | `date=YYYY-MM-DD&status=Confirmed&from=HH:mm` | Confirmed appointments on that date at or after the linked clinic minute  |
| Unscheduled       | `date=unscheduled`                            | Appointments with a missing or invalid date                               |

The dashboard generates these links in Asia/Kolkata. The preset applies within the selected organization and clinic location. Search, status and sorting continue to refine the displayed list.

## User actions

- **Search, filter or open a booking.** Requires `appointment.read`, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `GET /organizations/{organizationId}/locations/{locationId}/records/{resource}` contract family for `appointments`. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.
- **Search and filter.** Use the list read permission. Changing search or status changes the result set and returns to page one. A safe failed read can be retried. **Show all appointments** clears the dashboard date and time constraints.
- **Sort and paginate.** Use the column heading or page control. The query updates the result window without modifying records.

## Data dependencies

The current fictional fixture family is `appointments`. Proposed reads use `GET /organizations/{organizationId}/locations/{locationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Dated and unscheduled links use all pages of the scoped appointment resource and apply the additional constraints in the frontend. Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Use scoped search and a stable identifier to select the record even when the order changes.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

On desktop show the table and its controls. At an 834px tablet viewport, Chromium rendered the list inside its horizontal scrolling container with no page-level horizontal overflow. Searching and clearing search updated the table. On mobile the table scrolls horizontally within the page.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Search, filter or open a booking” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Use scoped search and a stable identifier to select the record even when the order changes”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given appointment metadata contains Bruno and Luna, when a user searches for Luna, then only matching rows display and the current page returns to one.
- Given a dashboard link, the directory shows only matching records and retains search, sort and pagination.
- Given a veterinary assistant, when the appointment list opens, then read controls are available and create and check-in are unavailable.

## Visual reference

![Demo screenshot of Appointment list](../visuals/s-018.png)

![Tablet demo screenshot of Appointment list](../visuals/s-018-tablet.png)

## View, filters and Pet navigation

**View** switches between List, Cards and the date-grouped Agenda. Combine veterinarian, status and date range filters. Click a linked Pet name to open the chart with its appointment context. Open record, Check in and Cancel appointment remain separate controls.
