# Weekly calendar

## Screen identification

| Field                 | Value                                       |
| --------------------- | ------------------------------------------- |
| Screen ID             | S-020                                       |
| Screen name           | Weekly calendar                             |
| Module                | Appointment management                      |
| Route or parent       | `/calendar`                                 |
| Presentation          | Seven-day calendar view                     |
| Implementation file   | `src/features/calendar/calendar-screen.tsx` |
| Implementation status | Implemented demo subset                     |
| Release phase         | Phase 2 target sequence                     |

**Baseline.** Illustrative week with selectable time slots.

## Business purpose

Scan the clinic week, identify bookings for a selected veterinarian, and start a dated appointment.

## Access control

Use `appointment.read` and the active organization membership and location to browse the week. Creating and editing use `appointment.create` and `appointment.update` respectively. Expired demo subscriptions permit scoped reads and disable writes.

## Entry and exit points

Week is the desktop default. Choose **Week** from the calendar view controls to activate it explicitly. Use **Day** or **Month** to switch views without leaving the calendar. Opening a card shows [appointment details](s-023-appointment-details.md). A suggested time opens the shared [booking form](s-022-create-appointment.md).

See [Daily calendar](s-019-daily-calendar.md), [Monthly calendar](s-021-monthly-calendar.md), and the [appointment lifecycle](../../workflows/APPOINTMENT_LIFECYCLE.md).

## UI structure

The view, date navigation and filters sit above the seven-day board. Day headings identify the displayed local dates and open the selected date in Day view. The current day has a distinct visual marker. Appointment cards display the pet, local time and text status on their saved day. The **Unscheduled appointments** section contains scoped records that have a time and no usable date.

## Field-level data dictionary

| Field                               | Label                   | Source                      | Behavior                                          |
| ----------------------------------- | ----------------------- | --------------------------- | ------------------------------------------------- |
| Selected date                       | Jump to date            | Calendar view state         | Determines the displayed Monday-to-Sunday week    |
| Displayed dates                     | Day headings            | Calendar view state         | Derived from local calendar dates                 |
| `values.date`                       | Appointment date        | Scoped appointment metadata | Places a card in the corresponding day column     |
| `values.time`                       | Time                    | Scoped appointment metadata | `HH:mm` local time shown in Indian display format |
| `values.pet` and `values.status`    | Pet and status          | Scoped appointment metadata | Card text summarizes the booking                  |
| `values.doctor` and `values.status` | Veterinarian and Status | Scoped appointment metadata | Visible records match selected filters            |

## User actions

- **Previous** and **Next** move one week. **Today** returns to the week containing the current Asia/Kolkata date. The date control jumps to the week containing the chosen date.
- Changing **Veterinarian** or **Status** updates the calendar results in the active location.
- A slot opens the shared form with both date and time prefilled. Opening a card shows details for that appointment.
- Date assignment is available on an unscheduled record for an eligible editor.

## Data dependencies

The calendar reads paginated appointments by organization and location through the [existing location record API family](../../api/API_ENDPOINT_INVENTORY.md). Records use stable IDs and revisions. Date placement and view filters apply to scoped results in the frontend. Date and explicit view selection remain in the URL after refresh. A saved booking or update invalidates appointment queries and refreshes the calendar and list.

## Screen states

Confirm the week heading updates during navigation. A week can contain empty days, filtered results, populated days and unscheduled records in the same view. Use visible loading and service error feedback.

## Business rules

Place records by the stored local date. A time-only record belongs in the unscheduled section until an authorized date is saved. Suggested slots provide date and time prefills. An active booking continues to occupy its hour when the status filter hides its card. The production service owns availability and booking capacity.

## Responsive behavior

The week board uses seven day columns and confines horizontal scrolling to the board on narrower screens. Date navigation and view controls remain reachable outside that scrolling area.

## Accessibility

Give every date navigation button its own label, distinguish Today, expose the selected view, and keep status text visible. Slots and cards are keyboard-operable and open dialogs with an accessible name.

## Acceptance criteria

- Given a selected week, activating **Next** changes the displayed dates by one week, and **Today** returns to the current week.
- Given a scoped dated appointment, its card appears on the saved day.
- Given a scoped time-only appointment, its card appears under **Unscheduled appointments**. Saving an assigned date moves it to the correct week and day.
- Given an eligible role opens a suggested time, the form displays both the intended date and time before saving.

## Visual reference

![Week view with the current clinic day highlighted and appointment cards placed by date and time](../visuals/s-020.png)

## View, filters and Pet navigation

Click a linked Pet name to open its chart in appointment context. The Details control opens the appointment separately. Combine veterinarian, status and date range in **Filters**.
