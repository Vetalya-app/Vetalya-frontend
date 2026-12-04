# Patient check-in

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-027                                     |
| Screen name           | Patient check-in                          |
| Module                | Appointment management                    |
| Route or parent       | `/dashboard`, `/appointments`             |
| Presentation          | Appointment action                        |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 2 target sequence                   |

**Baseline.** Fixture contains a checked-in status and status can be entered as text.
**Current demo.** Eligible-booking check-in in the appointment directory and the dashboard’s schedule.
Arrival timestamps and clinical queue integration require a dedicated event contract.

## Business purpose

Record an arrival and make the appointment available to the clinic queue.

## Access control

Organization admins, clinic managers, veterinarians, receptionists and veterinary assistants with `appointment.read`. Current metadata writes require `appointment.update`.

Use the active organization and its selected location. Requests for a different location are out of scope.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Use **Check in** on an eligible booking in the [clinic overview](../dashboard/s-013-clinic-overview.md) or appointment directory. The update is reflected in the appointment calendar when it reads the same appointment.

Related screens are [Appointment list](../appointment-management/s-018-appointment-list.md), [Appointment details](../appointment-management/s-023-appointment-details.md), [Waiting queue](../appointment-management/s-028-waiting-queue.md).
Related workflow is [Appointment Lifecycle](../../workflows/APPOINTMENT_LIFECYCLE.md).

## UI structure

The schedule and directory render **Check in** beside eligible records. While the transition is pending the control is disabled. On success the appointment status and applicable dashboard counts update, and a status message confirms the action.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field                     | Label         | Description                 | TypeScript type | Required | Editability | Default        | Example              | Validation                                                        | Source                  | Proposed API property     | Classification | Visibility                        |
| ------------------------- | ------------- | --------------------------- | --------------- | -------- | ----------- | -------------- | -------------------- | ----------------------------------------------------------------- | ----------------------- | ------------------------- | -------------- | --------------------------------- |
| `patient.name`            | Pet           | Patient · pet               | `string`        | Required | Read-only   | Existing value | Bruno                | Trim whitespace and require a name or select an existing pet      | `appointments` metadata | `values.patient`          | Patient        | When the authorized state renders |
| `appointment.time`        | Time          | Appointment · time          | `string`        | Required | Read-only   | Existing value | 09:00                | Require a valid local time and match approved booking rules       | `appointments` metadata | `values.time`             | Appointment    | When the authorized state renders |
| `appointment.status`      | Status        | Appointment · status        | `string`        | Required | Read-only   | Existing value | Confirmed            | Use a supported status transition for persisted lifecycle changes | `appointments` metadata | `values.status`           | Appointment    | When the authorized state renders |
| `appointment.checkedInAt` | Checked in at | Appointment · checked in at | `string`        | Optional | Read-only   | Existing value | 2026-12-07T03:30:00Z | ISO 8601 arrival instant where captured                           | Proposed entity         | `appointment.checkedInAt` | Appointment    | When available or applicable      |

## User actions

- **Check in patient.** Requires `appointment.update`, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `PATCH /organizations/{organizationId}/locations/{locationId}/records/{resource}/{recordId}` contract family for `appointments`. On success, refresh the appointment queries used by the dashboard, directory and calendar. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

The current fictional fixture family is `appointments`. Proposed reads use `GET /organizations/{organizationId}/locations/{locationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Eligible booking, saving, checked in, transition conflict, read-only.

## Business rules

Only an appointment in an eligible state can move to checked in.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Check in patient” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Only an appointment in an eligible state can move to checked in”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given a Confirmed or Waiting appointment, when an authorized user clicks Check in, then the row shows Checked in, the success notice is announced and a second Check in is unavailable.
- Given an expired membership or an assistant read-only role, when the same row is shown, then the Check in control is unavailable.

## Visual reference

![Demo screenshot of Patient check-in](../visuals/s-027.png)
