# Reschedule appointment

## Screen identification

| Field                 | Value                                  |
| --------------------- | -------------------------------------- |
| Screen ID             | S-024                                  |
| Screen name           | Reschedule appointment                 |
| Module                | Appointment management                 |
| Route or parent       | `/calendar`, `/appointments`           |
| Presentation          | Shared appointment edit dialog         |
| Implementation file   | `src/features/records/record-form.tsx` |
| Implementation status | Implemented demo subset                |
| Release phase         | Phase 2 target sequence                |

**Baseline.** The record editor accepted a time value without a calendar date.

## Business purpose

Change a booked date or time while preserving appointment identity, status, and location.

## Access control

Use `appointment.update` in the active organization's selected location. An expired demo subscription allows eligible reads and disables the edit action.

## Entry and exit points

Open a dated calendar card and choose **Edit appointment**, or use the appointment list's existing open control. Choose **Assign date** from an unscheduled calendar card to add its first date. The form returns to its parent after save or dismissal.

See [Appointment details](s-023-appointment-details.md), [Create appointment](s-022-create-appointment.md), and the [appointment lifecycle](../../workflows/APPOINTMENT_LIFECYCLE.md).

## UI structure

Date and Time prefill from the saved record. **Suggested time** supplies a convenient clock time to the editable **Time** field. **Selected appointment slot** displays the local date and time before submission. Field validation and service errors are shown in the form.

## Field-level data dictionary

| Field         | Label | Default        | Validation and storage                                           |
| ------------- | ----- | -------------- | ---------------------------------------------------------------- |
| `values.date` | Date  | Saved date     | Valid `YYYY-MM-DD`. An older unscheduled record can be assigned. |
| `values.time` | Time  | Saved time     | Valid `HH:mm` clock time in Asia/Kolkata                         |
| `revision`    | —     | Saved revision | Required for the location record update                          |

## User actions

- **Edit appointment.** Update Date or Time and review the combined local value.
- **Assign date.** Save a date for an unscheduled record and use its existing time or edit the time deliberately.
- **Save record.** Submit the updated metadata at the expected record revision. Calendar and list rows refresh.
- **Cancel or close.** Return to the initiating view and preserve the saved appointment.

## Data dependencies

The [existing location update operation](../../api/API_ENDPOINT_INVENTORY.md) saves the appointed date and time with the record revision. Existing appointment metadata and dates are preserved when optional fields are omitted. Stale revisions require recovery.

## Screen states

Current booking, invalid date or time, saving, saved, read-only details and revision conflict.

## Business rules

A date or time edit preserves the appointment's record ID and existing status. Date placement follows the stored local day. Production booking availability, capacity and conflict policy remain part of the expanded workflow.

## Responsive behavior

The form fits a phone and uses its scroll area for longer content.

## Accessibility

Date, Time and Suggested time have separate labels. Validation errors identify their fields, and the summary gives the full local selection before submission.

## Acceptance criteria

- Given a dated appointment and a member with update access, saving a changed Date moves its card to that day and preserves its ID.
- Given an older time-only appointment, saving an assigned date preserves the previously entered time unless it was edited.
- Given a stale revision, the failed write preserves the stored appointment and informs the user.
