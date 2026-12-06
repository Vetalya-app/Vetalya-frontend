# Monthly calendar

## Screen identification

| Field                 | Value                                       |
| --------------------- | ------------------------------------------- |
| Screen ID             | S-021                                       |
| Screen name           | Monthly calendar                            |
| Module                | Appointment management                      |
| Route or parent       | `/calendar`                                 |
| Presentation          | Month overview                              |
| Implementation file   | `src/features/calendar/calendar-screen.tsx` |
| Implementation status | Implemented demo subset                     |
| Release phase         | Phase 2 target sequence                     |

**Baseline.** The original demo had no month view.

## Business purpose

Scan an entire month, locate a specific booking, and move to a date for more detail.

## Access control

The view needs `appointment.read` for the active organization and selected location. Date and view controls remain usable in a read-only workspace. Booking and editing require the corresponding appointment write permissions and an eligible subscription.

## Entry and exit points

Choose **Month** from the view controls at `/calendar`. Switch to [Day](s-019-daily-calendar.md) or [Week](s-020-weekly-calendar.md) for a more detailed schedule, or open [appointment details](s-023-appointment-details.md) from a card.

## UI structure

The month heading and the date and filter controls precede the calendar board. Each day shows up to two appointment cards beneath its date. The day label or **+N more** opens the full Day agenda. The current local date is marked when it appears. The unscheduled section is separate from the dated board.

## Field-level data dictionary

| Field                                           | Label            | Source                      | Behavior                                                     |
| ----------------------------------------------- | ---------------- | --------------------------- | ------------------------------------------------------------ |
| Displayed month                                 | Month            | Calendar view state         | Formatted for India and derived from the selected local date |
| Selected date                                   | Jump to date     | Calendar view state         | Finds the corresponding month                                |
| `values.date`                                   | Date             | Scoped appointment metadata | Determines the month and day placement                       |
| `values.pet`, `values.time` and `values.status` | Appointment card | Scoped appointment metadata | Show the pet, local time and status label                    |
| Veterinarian and Status filters                 | Filter controls  | Scoped appointment metadata | Use the active location’s veterinarian and status values     |

## User actions

- **Previous** and **Next** move between months. **Today** returns to the current local date and its month.
- Jump to a date to view its month. Activate a day heading to open its agenda.
- Select a card to open the saved appointment. Apply filters to narrow the cards shown.

## Data dependencies

The month uses the same scoped appointment results and cache invalidation as Day and Week. Date and explicit view selection remain in the URL after refresh. See the [record contract](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Offer feedback for load errors, an empty month and filtered results. Pending reads preserve the view controls.

## Business rules

Month boundaries use local calendar dates in Asia/Kolkata. Filtering does not change stored dates. Records with only a time stay in the unscheduled section.

## Responsive behavior

Day remains the phone default. An explicitly selected month keeps its controls reachable while the month board uses its own scroll area where needed.

## Accessibility

Keep the displayed month visible as text. Use readable date and status labels, visible keyboard focus, and date and view actions accessible without gestures.

## Acceptance criteria

- Given December is displayed, activating **Next** displays January of the next year with correct date labels.
- Given an appointment’s date belongs to the selected month, the card appears on that date and opens the correct details.
- Given a veterinarian or status filter excludes a record, the record is omitted from the visible month results and reappears when the filter clears.

## Visual reference

![Month view showing dated bookings and their text statuses](../visuals/s-021.png)

## View, filters and Pet navigation

Month cards show a Pet name link when a verified reference is available. **Details** opens the booking. Filters and the selected month stay available when returning from the chart.
