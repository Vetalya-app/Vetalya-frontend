# Appointment lifecycle

The clinic dashboard, calendar and appointment directory share a booking form. Day, Week and Month display dated appointments in the active organization and location. Opening a calendar slot prefills its date and time, and the form shows the chosen Asia/Kolkata date and time before saving. Today’s schedule on the dashboard also supports check-in. The directory supports booking, check-in, cancellation and permitted metadata edits.

The [Pet chart](PET_CHART.md) uses the same appointment form with the verified Pet selected. The mock service saves the Pet reference in the active location. A linked appointment can open the chart from its details.

## Current frontend workflow

| Action              | Precondition and result                                                                                                                                                                                     |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Book                | A member with `appointment.create` can enter Date, Time, Pet, Pet parent, veterinarian and service. Saving adds a Confirmed booking to the chosen local day.                                                |
| Review              | A member with `appointment.read` can open a calendar or dashboard appointment and review its time, pet and text status.                                                                                     |
| Assign a date       | A member with `appointment.update` can open an Unscheduled appointment and save its date. Its original time remains available.                                                                              |
| Change date or time | A member with `appointment.update` can save updated booking metadata at the expected record revision. The card moves to the saved day and time.                                                             |
| Check in            | The member can update the appointment and the current status is Confirmed or Waiting. On success, the record displays Checked in. The dashboard counts, directory and calendar use the updated appointment. |
| Cancel              | A permitted member confirms cancellation for an eligible appointment. The cancelled record stays available for review.                                                                                      |

The form provides **Suggested time** and an editable **Time** field. Suggested times are convenience shortcuts. Final booking capacity, clinician availability, pet scope and concurrency are concerns of the production service. An expired demo subscription permits authorized reads and disables writes.

The [clinic overview](../screens/dashboard/s-013-clinic-overview.md) provides date, status and time links to the appointment directory. Its veterinarian and status filters affect the schedule while the summary uses location-wide totals. Date navigation and filters do not change appointment state. Older records lacking a date remain in **Unscheduled appointments**. The scoped calendar uses the current [date and time contract](../api/REQUEST_RESPONSE_CONTRACTS.md). A failed or conflicting change preserves the stored appointment and gives the user recovery feedback.

## Proposed lifecycle expansion

```mermaid
stateDiagram-v2
  [*] --> Confirmed: Book
  [*] --> CheckedIn: Register walk-in
  Confirmed --> Confirmed: Reschedule
  Confirmed --> Cancelled: Cancel
  Confirmed --> CheckedIn: Check in
  CheckedIn --> Waiting: Enter queue
  Waiting --> InConsultation: Start encounter
  CheckedIn --> InConsultation: Start encounter directly
  InConsultation --> Completed: Finish encounter
  Cancelled --> [*]
  Completed --> [*]
```

The expanded workflow covers capacity-aware rescheduling, cancellation policy details and linked consultation attendance. See the [walk-in workflow](WALK_IN_WORKFLOW.md).
