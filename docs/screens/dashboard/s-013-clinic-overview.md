# Clinic overview

| Field          | Value                            |
| -------------- | -------------------------------- |
| Screen ID      | S-013                            |
| Route          | `/dashboard`                     |
| Implementation | `src/features/dashboard/`        |
| Status         | Implemented in the frontend demo |

## Layout and actions

The header shows a greeting, today’s date in Indian English, and the active location. **Book appointment** opens the shared form with the current Kolkata date. **Register Pet** opens the shared Pet form. Booking for another day offers **View on calendar**. Successful registration offers **View Pets**.

| Tile            | Location-wide count                          | Destination                      |
| --------------- | -------------------------------------------- | -------------------------------- |
| **Today**       | All records dated today, including Cancelled | `/appointments?date=YYYY-MM-DD`  |
| **Waiting**     | Today’s Waiting records                      | Today with `status=Waiting`      |
| **Checked in**  | Today’s Checked in records                   | Today with `status=Checked%20in` |
| **Unscheduled** | Records with a missing or invalid date       | `/appointments?date=unscheduled` |

**Today’s schedule** is the main section. It shows booked time, Pet, recorded veterinarian, and a text status. The chronological List places the **Now** marker among the visible times. Cards and other sorts show the same clock above the results. **Next** highlights the earliest Confirmed appointment at or after the current clinic minute when the row matches the active filters. Dates and times follow Asia/Kolkata and update at the minute boundary.

Search matches Pet, veterinarian, or service. Staff can combine veterinarian and status filters, sort by earliest, latest, or Pet name, and switch between List and Cards. These controls affect the schedule and its matching count. The tiles always use the entire location dataset. Clicking a verified Pet name opens its chart with the appointment context. Returning restores schedule controls. **Details** opens the existing drawer and **Calendar** opens today’s Day view.

**Check in** is available on Confirmed or Waiting records when the user can update appointments. The existing revisioned write refreshes the schedule, counts, directory, and calendar. Booking, registration, and check-in provide confirmation and preserve the existing validation and conflict handling.

## Roles and data

The route requires `dashboard.read`. Schedule, tiles, and Waiting room require appointment read access. Chart links require Pet read access and a validated Pet ID. Every edit and create action uses the corresponding resource grant. An expired workspace keeps permitted reads available and hides write actions.

| Section                   | Source and visibility                                                                                                                                     |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Waiting room**          | First four of today’s Waiting appointments by booked time. The link opens the full filtered list.                                                         |
| **Recent notices**        | Up to four organization notifications in service order, with notification read access.                                                                    |
| **Billing metadata**      | Up to three invoices for receptionists with billing read access. Amounts use INR.                                                                         |
| **Location drafts**       | Up to three Draft records per permitted clinical resource for veterinarians. Verified linked consultation drafts can continue through the demo Pet chart. |
| **Veterinarian workload** | Today’s booking counts by recorded veterinarian name for managers and organization admins. Missing labels appear as Unassigned.                           |
| **Quick actions**         | Existing consultation and prescription forms when the user can create the record.                                                                         |

Veterinary assistants retain their authorized schedule, chart, and notice reads. Appointments use all pages of the location query. Billing and drafts use bounded location queries, and notices use a bounded organization query. The demo and HTTP preview share the existing [appointment contract](../../api/REQUEST_RESPONSE_CONTRACTS.md#appointment-date-and-time), including legacy records without dates.

A personal veterinarian agenda needs verified staff-to-booking assignments from the service. Arrival times, wait estimates, staffing capacity, and chronological notice ordering also need service fields.

## States and responsive behavior

The schedule and tiles use skeletons during loading. An empty schedule offers booking or calendar navigation. A filtered-empty result offers **Clear filters**. Read failures expose the existing retry or sign-in action. Permission failures use the shared access-denied state. Notice, draft, and billing reads have their own loading, empty, and error states.

The schedule gets the wider desktop column. The rail stacks below it at narrower widths. At 620 px and below, Cards is the default and dashboard controls use 44 px mobile targets. The shared mobile navigation dialog continues to appear at 760 px and below. Links and actions work with the keyboard, dialogs restore focus to their triggers, and status and next-up indicators have text labels.

## Verification

- Book a Pet and check it in. Verify the counts and the appointment status in the dashboard, directory, and calendar.
- Follow all four summary links. Combine schedule filters and switch locations while verifying the active scope.
- Check role panels, expired reads, restricted access, empty and filtered results, and retryable service errors.
- Check the layout at 1440, 1024, 768, and 390 px. Verify keyboard actions, dialog focus, and mobile target sizes.

## Visual reference

![Desktop clinic overview with linked counts, schedule, and secondary panels](../visuals/s-013.png)

![Mobile clinic overview with appointment cards and stacked panels](../visuals/s-013-mobile.png)
