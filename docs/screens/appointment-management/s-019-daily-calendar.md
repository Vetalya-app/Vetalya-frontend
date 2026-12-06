# Daily calendar

## Screen identification

| Field                 | Value                                       |
| --------------------- | ------------------------------------------- |
| Screen ID             | S-019                                       |
| Screen name           | Daily calendar                              |
| Module                | Appointment management                      |
| Route or parent       | `/calendar`                                 |
| Presentation          | Day agenda                                  |
| Implementation file   | `src/features/calendar/calendar-screen.tsx` |
| Implementation status | Implemented demo subset                     |
| Release phase         | Phase 2 target sequence                     |

**Baseline.** The original calendar offered an illustrative week grid.

## Business purpose

Review a single clinic day in chronological order and start a booking from the intended time.

## Access control

Members with `appointment.read` can browse appointments for the active organization and location. Opening a booking requires `appointment.create`. Assigning a date or changing saved fields requires `appointment.update`. An expired demo subscription preserves permitted reads and disables writes.

## Entry and exit points

Open **Calendar** in the clinic workspace. Day is the default at phone widths. The desktop default is Week. From another calendar view, choose **Day** to keep browsing the selected date. Open a card for [appointment details](s-023-appointment-details.md) or a suggested time for [booking](s-022-create-appointment.md).

See [Weekly calendar](s-020-weekly-calendar.md), [Monthly calendar](s-021-monthly-calendar.md), and the [appointment lifecycle](../../workflows/APPOINTMENT_LIFECYCLE.md).

## UI structure

The Today, Previous, Next and Jump to date controls and the filters sit above the agenda. The agenda shows the selected day and its appointment cards ordered by time. **Today** is marked in the current day’s heading. Each card shows pet, local time, and a text status. The booking affordances are available to members with create access.

Older time-only appointments appear in **Unscheduled appointments** within the calendar. Open a record there to review its saved time or assign its date.

## Field-level data dictionary

| Field           | Label            | Source                      | Behavior                                                   |
| --------------- | ---------------- | --------------------------- | ---------------------------------------------------------- |
| Selected date   | Jump to date     | Calendar view state         | Starts at the current date in Asia/Kolkata                 |
| `values.date`   | Appointment date | Scoped appointment metadata | ISO local date `YYYY-MM-DD` identifies the day of the card |
| `values.time`   | Time             | Scoped appointment metadata | Local clock time `HH:mm` in Asia/Kolkata                   |
| `values.pet`    | Pet              | Scoped appointment metadata | Pet label shown on each card                               |
| `values.doctor` | Veterinarian     | Scoped appointment metadata | Filter matches the stored veterinarian name                |
| `values.status` | Status           | Scoped appointment metadata | Filter and labeled status badge reflect the stored value   |

## User actions

- **Today**, **Previous**, and **Next** set the current date or move one day. The date field jumps to a specific day.
- **Veterinarian** and **Status** restrict the scoped results.
- Activating a suggested time opens the form with that date and time.
- Activating a card opens details for its stored appointment ID. Closing the details returns to the calendar.

## Data dependencies

The calendar reads all pages of the active location’s appointments from the [existing location record API family](../../api/API_ENDPOINT_INVENTORY.md). Day and filter selection operate on those scoped results. The date and explicit view are recorded in the URL so refresh can reopen the same range. Booking and permitted edits refresh the appointment queries used by the calendar and directory.

## Screen states

Show loading, service error and empty states with clear feedback. An empty day can still offer booking options when permitted. On a read-only workspace, the agenda and record details remain available.

## Business rules

Use Asia/Kolkata for the date boundary and show times in clinic local time. Unscheduled records retain their time and remain unplaced until an authorized user saves a date. Suggested times are booking shortcuts. Rows occupied by active bookings for the chosen veterinarian stay occupied when the status filter hides their cards. Approval of appointment availability and capacity belongs to the production service.

## Responsive behavior

The one-day agenda is the entry view on phones. Date and filter controls stay above the agenda, and cards and booking controls fit the available width.

## Accessibility

Use labeled controls, visible focus, text status and a discernible current-day state. Opening a slot or appointment by keyboard invokes the same action as pointer activation.

## Acceptance criteria

- Given a readable calendar at phone widths, opening the page selects **Day** and exposes the date controls.
- Given an eligible booking role, choosing a suggested time prefills the selected local date and time.
- Given an appointment saved on the selected date, reopening that date after refresh shows the correct card.
- Given an expired demo subscription, browsing and opening details remain available and booking and editing controls are unavailable.

## Visual reference

![Daily calendar agenda showing a saved booking](../visuals/s-019.png)

![Single-day calendar agenda and booking controls on a phone](../visuals/s-019-mobile.png)

## View, filters and Pet navigation

The calendar View control provides Day, Week and Month and retains the selected layout. **Filters** supports date range and multiple veterinarians or statuses. Click the Pet name to open its chart or choose **Details** to review the appointment. Back to Calendar restores the selected date, view and filters.
