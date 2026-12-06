# Clinic overview

## Screen identification

| Field                 | Value                                         |
| --------------------- | --------------------------------------------- |
| Screen ID             | S-013                                         |
| Screen name           | Clinic overview                               |
| Module                | Dashboard                                     |
| Route                 | `/dashboard`                                  |
| Presentation          | Workspace page                                |
| Implementation file   | `src/features/dashboard/dashboard-screen.tsx` |
| Implementation status | Implemented demo subset                       |
| Release phase         | Phase 2 target sequence                       |

**Baseline.** Static totals, a short appointment table and recent activity.

**Current demo.** A date-stamped clinic workspace with a filterable schedule, queue summary links, booking and registration actions, and recent notifications.

## Business purpose

Help front-desk and clinical staff see what is scheduled today, review appointments and record arrivals in the selected clinic location.

## Access control

The overview requires `dashboard.read`. The schedule, summary, appointment details and directory links require `appointment.read`. **Book appointment**, **Check in**, and **Register Pet** require `appointment.create`, `appointment.update`, and `patient.create` respectively. **Start consultation** and **Draft prescription** require `consultation.create` and `prescription.create`. Recent activity requires `notification.read`.

Appointment data is scoped to the active organization and selected location. The current notification resource is organization-wide. Read access remains available to veterinary assistants and otherwise authorized users with an expired demo subscription. An expired subscription disables workspace writes.

## Entry and exit points

Open **Overview** from the workspace navigation. The dated [Appointment list](../appointment-management/s-018-appointment-list.md), [Calendar](../appointment-management/s-020-weekly-calendar.md) and [Notifications](../common-system-screens/s-107-notification-center.md) provide the full views. The calendar link opens today’s Day view. Booking, registration, appointment details and permitted clinical actions open in place.

Open appointment details from today's schedule and choose **Open Pet** when the appointment carries a verified Pet ID and the viewer has Pet access. [Pet profile](../pet-management/s-032-pet-profile.md)

## UI structure

The **Clinic overview** heading shows the clinic date and selected organization and location. A compact summary offers links for today’s bookings, checked-in pets, waiting pets and upcoming appointments. **Today’s schedule** is the primary section and shows appointment time, pet, veterinarian and text status in time order. Veterinarian and status filters narrow the schedule. **Clear filters** restores all of today’s rows. **Clinical actions** groups permitted consultation and prescription create controls. **Unscheduled** opens older or invalid-date records separately. The smaller [Recent activity](s-016-daily-activity.md) section labels its source **Organization notifications**.

## Field-level data dictionary

| Field               | Label                     | TypeScript type         | Meaning and source                                                                           |
| ------------------- | ------------------------- | ----------------------- | -------------------------------------------------------------------------------------------- |
| `today`             | Clinic date               | `string`                | Current calendar date in Asia/Kolkata, refreshed at the clinic-minute boundary               |
| Active scope        | Organization and location | `string` names and IDs  | Selected workspace membership and clinic location                                            |
| `todayCount`        | Today’s bookings          | `number`                | Appointments with `values.date` equal to the clinic date, regardless of status               |
| `checkedInCount`    | Checked in                | `number`                | Today’s appointments with `values.status` equal to `Checked in`                              |
| `waitingCount`      | Waiting                   | `number`                | Today’s appointments with `values.status` equal to `Waiting`                                 |
| `upcomingCount`     | Upcoming                  | `number`                | Today’s Confirmed appointments with a valid local time at or after the current clinic minute |
| `values.date`       | Date                      | `string` or `undefined` | Appointment date in `YYYY-MM-DD`. Missing and invalid values appear under **Unscheduled**    |
| `values.time`       | Time                      | `string`                | Clinic-local appointment time in `HH:mm`, displayed in Indian format                         |
| `values.pet`        | Pet                       | `string`                | Pet label in appointment metadata                                                            |
| `values.doctor`     | Veterinarian              | `string`                | Veterinarian label used for display and filtering                                            |
| `values.status`     | Status                    | `string`                | Appointment lifecycle state displayed as text                                                |
| Veterinarian filter | Veterinarian              | `string`                | Exact veterinarian label, initially all veterinarians                                        |
| Status filter       | Status                    | `string`                | Exact status label, initially all statuses                                                   |

All displayed appointment fields are read-only on the schedule. Edits and new records use the existing forms. Counts use all matching records in the active location. The two filters affect the schedule rows, while the summary reflects the location-wide totals.

## User actions

- **Book appointment** opens the shared Date and Time form with the current clinic date. Saving a booking for today clears any conflicting schedule filters so the new appointment is visible. Booking another date offers **View on calendar** for its Day view.
- **Register Pet** opens the existing pet form. Save reports the result, refreshes the pet directory, and offers **View Pets**.
- **Start consultation** and **Draft prescription** open the corresponding existing forms when the active role has create access.
- **Open appointment details** shows the selected booking’s pet, date, time, veterinarian, Pet parent, service and status. A member with update permission can open the shared editor.
- **Check in** changes an eligible Confirmed or Waiting appointment to Checked in. The mutation uses the saved record ID and revision. Success refreshes the schedule, summary, directory and calendar.
- **Summary links** open the appointment directory with `date=YYYY-MM-DD`. Checked in and Waiting also pass the matching `status`. Upcoming adds `status=Confirmed` and a clinic-time `from=HH:mm` threshold.
- **Unscheduled** opens the appointment directory with `date=unscheduled`.

## Data dependencies

The schedule and summary use all pages of the location-scoped `appointments` resource. The [location appointment contract](../../api/REQUEST_RESPONSE_CONTRACTS.md#appointment-date-and-time) supports optional dates on earlier records. The dashboard, calendar and appointment directory use the existing scoped record queries and revisioned writes. Appointment mutations invalidate the appointment resource. Recent activity has its own notification query and state.

The local demo persists writes. The temporary HTTP fixture preview can show an empty dated schedule and still expose its time-only records through Unscheduled.

## Screen states

The schedule presents loading, no scheduled bookings, no filter matches, a retryable read failure, or appointment rows. Booking, registration and check-in use the existing validation, pending, success and conflict handling. Read-only states keep permitted details and links available.

## Business rules

The selected appointment and its active scope remain authoritative for a mutation. Frontend checks guide the demo. Service-side validation, access control and arrival audit attribution remain part of the production workflow.

## Responsive behavior

The schedule takes the wider desktop area, with compact summary and notification content. At narrow widths, sections stack and appointment rows become readable cards. The primary action stays near the page heading.

## Accessibility

Use labeled filters, keyboard-operable details and check-in controls, visible focus, and readable text status. Successful and failed writes provide accessible feedback. Dialogs retain the existing focus and dismissal behavior.

## Test cases and acceptance criteria

- Book a fictional appointment for the current Kolkata date and confirm the dated row and count appear in the active location.
- Check in an eligible row. Confirm the status and count change, and review the update in the appointment directory and calendar.
- Set veterinarian and status filters and confirm that the schedule shows matching rows and the location summary stays accurate.
- Open each summary link and verify the directory uses its date, status and time constraints.
- Switch location and confirm the schedule and counts reflect the new scope. Open Unscheduled to review a time-only record.
- Repeat with a veterinary assistant or expired subscription and confirm that read access and details remain available.

## Visual reference

![Desktop clinic overview with location-scoped appointment counts, schedule and organization notifications](../visuals/s-013.png)

![Compact counts, appointment actions and a schedule card on mobile](../visuals/s-013-mobile.png)

## View, filters and Pet navigation

In today’s schedule, **View** switches between List and Cards. Search matches Pet, veterinarian or service. Sort by time or Pet name and combine veterinarian and status selections in **Filters**. Click a linked Pet name to open its chart. Details and Check in remain separate actions. Back to dashboard restores the schedule controls.
