# Create appointment

## Screen identification

| Field                 | Value                                  |
| --------------------- | -------------------------------------- |
| Screen ID             | S-022                                  |
| Screen name           | Create appointment                     |
| Module                | Appointment management                 |
| Route or parent       | `/appointments`                        |
| Presentation          | Record dialog                          |
| Implementation file   | `src/features/records/record-form.tsx` |
| Implementation status | Implemented demo subset                |
| Release phase         | Phase 2 target sequence                |

**Baseline.** Generic required text fields available from list, overview and calendar.
**Current demo.** Shared booking dialog with dated, location-scoped appointments.

## Business purpose

Capture a booking for a pet and known clinic context.

## Access control

Organization admins, clinic managers, veterinarians, receptionists and veterinary assistants with `appointment.read`. Current metadata writes require `appointment.create`.

Use the active organization and its selected location. Requests for a different location are out of scope.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Open **Add record** from `/appointments`, use the dashboard’s booking action, or select a time on `/calendar`. A calendar slot prefills Date and Time. Dismiss the dialog to return to the initiating page and control.

Related screens are [Appointment list](../appointment-management/s-018-appointment-list.md), [Weekly calendar](../appointment-management/s-020-weekly-calendar.md), [Appointment details](../appointment-management/s-023-appointment-details.md).
Related workflow is [Appointment Lifecycle](../../workflows/APPOINTMENT_LIFECYCLE.md).

## UI structure

Separate Date and Time controls are labeled and keyboard-accessible. **Suggested time** supplies a convenient value to Time, which also accepts a manually entered clock time. The **Selected appointment slot** summary displays the values in Indian format with Asia/Kolkata. Inline feedback identifies validation errors. **Save record** persists the booking and **Cancel** or Close returns to the parent.

## Field-level data dictionary

The record service stores appointment metadata as strings. Bookings started outside the calendar default to today in Asia/Kolkata. Opening from a calendar slot uses the chosen date and time.

| Field                 | Label        | Description                 | TypeScript type | Required           | Editability | Default                | Example      | Validation                                                        | Source                  | Proposed API property | Classification | Visibility                        |
| --------------------- | ------------ | --------------------------- | --------------- | ------------------ | ----------- | ---------------------- | ------------ | ----------------------------------------------------------------- | ----------------------- | --------------------- | -------------- | --------------------------------- |
| `appointment.date`    | Date         | Clinic-local calendar date  | `string`        | Required on create | Editable    | Selected slot or today | 2026-12-04   | Require a valid local date in `YYYY-MM-DD`                        | `appointments` metadata | `values.date`         | Appointment    | For appointment forms             |
| `appointment.time`    | Time         | Clinic-local clock time     | `string`        | Required           | Editable    | Selected slot or blank | 09:00        | Require a valid local time in `HH:mm`                             | `appointments` metadata | `values.time`         | Appointment    | For appointment forms             |
| `patient.name`        | Pet          | Patient · pet               | `string`        | Required           | Editable    | Blank                  | Bruno        | Trim whitespace and require a name or select an existing pet      | `appointments` metadata | `values.patient`      | Patient        | When the authorized state renders |
| `caregiver.name`      | Caregiver    | Caregiver · caregiver       | `string`        | Required           | Editable    | Blank                  | Aarav Sharma | Trim and require a name or select an existing caregiver           | `appointments` metadata | `values.caregiver`    | Personal       | When the authorized state renders |
| `vet.name`            | Veterinarian | Veterinarian · veterinarian | `string`        | Required           | Editable    | Blank                  | Dr. Mehta    | Select a veterinarian in scope for linked records                 | `appointments` metadata | `values.doctor`       | Staff          | When the authorized state renders |
| `appointment.service` | Service      | Appointment · service       | `string`        | Required           | Editable    | Blank                  | Consultation | Choose a service offered by the active clinic where supported     | `appointments` metadata | `values.service`      | Appointment    | When the authorized state renders |
| `appointment.status`  | Status       | Appointment · status        | `string`        | Required           | Read-only   | Confirmed              | Confirmed    | Use a supported status transition for persisted lifecycle changes | `appointments` metadata | `values.status`       | Appointment    | When the authorized state renders |

## User actions

- **Save booking.** Requires `appointment.create`, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `POST /organizations/{organizationId}/locations/{locationId}/records/{resource}` contract family for `appointments`. On success, refresh the active calendar and list queries. Show the card on its saved day. On failure, retain current context and report recoverable validation or service feedback.
- **Choose a suggested time.** Copy the selection to Time and review the complete local date and time before submission.
- **Cancel or close.** Dismiss the interaction and return to the parent. Unsaved edits stay uncommitted.

## Data dependencies

The current fictional fixture family is `appointments`. Proposed reads use `GET /organizations/{organizationId}/locations/{locationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Blank form, slot prefill, invalid field, pending save, successful create, conflict, forbidden.

## Business rules

Validate Date and Time together with the booking metadata. Save `values.date` in `YYYY-MM-DD` and `values.time` in `HH:mm` within the active organization and location. Suggested times are shortcuts for entry. The future booking service owns availability and capacity.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Keep the dialog bounded on desktop. On tablet and mobile allow its content to scroll while retaining access to all fields and actions.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Save booking” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Validate booking metadata and store it within the active organization and location”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an authorized user chooses a date and time and supplies the required booking metadata, when **Save record** succeeds, then the calendar shows a Confirmed record on the saved date. Return to that date after refresh to see the same booking.
- Given the service returns validation for a visible field, when submission fails, then the dialog remains open and the first mapped field shows the error.

## Visual reference

![Booking dialog showing separate date and time controls, suggested times, and the selected slot](../visuals/s-022.png)
