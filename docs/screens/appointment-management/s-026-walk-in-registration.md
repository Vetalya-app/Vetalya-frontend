# Walk-in registration

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-026                                     |
| Screen name           | Walk-in registration                      |
| Module                | Appointment management                    |
| Route or parent       | `/appointments`                           |
| Presentation          | Record dialog                             |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 2 target sequence                   |

**Baseline.** Bookings and walk-ins share an undifferentiated form.
**Current demo.** Shared booking dialog for an unscheduled arrival.
A structured walk-in source is proposed.

## Business purpose

Register an unscheduled arrival with the correct source and status.

## Access control

Organization admins, clinic managers, veterinarians, receptionists and veterinary assistants with `appointment.read`. Current metadata writes require `appointment.create`.

Use the active organization and its selected location. Requests for a different location are out of scope.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/appointments` when the parent route or workflow is available. Dismiss the dialog to return to the initiating page and control.

Related screens are [Appointment list](../appointment-management/s-018-appointment-list.md), [Appointment details](../appointment-management/s-023-appointment-details.md), [Patient check-in](../appointment-management/s-027-patient-check-in.md), [Waiting queue](../appointment-management/s-028-waiting-queue.md), [Register new pet](../patient-management/s-030-register-new-pet.md).
Related workflow is [Walk In Workflow](../../workflows/WALK_IN_WORKFLOW.md).

## UI structure

The heading identifies the current action. The fields appear in the order below with inline validation. A primary action follows the inputs, and a cancel or close control returns to the parent when this is a dialog.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field                 | Label          | Description                  | TypeScript type | Required | Editability | Default   | Example      | Validation                                                        | Source                  | Proposed API property | Classification | Visibility                        |
| --------------------- | -------------- | ---------------------------- | --------------- | -------- | ----------- | --------- | ------------ | ----------------------------------------------------------------- | ----------------------- | --------------------- | -------------- | --------------------------------- |
| `appointment.time`    | Time           | Appointment · time           | `string`        | Required | Editable    | Blank     | 09:00        | Require a valid local time and match approved booking rules       | `appointments` metadata | `values.time`         | Appointment    | When the authorized state renders |
| `patient.name`        | Pet            | Patient · pet                | `string`        | Required | Editable    | Blank     | Bruno        | Trim whitespace and require a name or select an existing pet      | `appointments` metadata | `values.patient`      | Patient        | When the authorized state renders |
| `caregiver.name`      | Caregiver      | Caregiver · caregiver        | `string`        | Required | Editable    | Blank     | Aarav Sharma | Trim and require a name or select an existing caregiver           | `appointments` metadata | `values.caregiver`    | Personal       | When the authorized state renders |
| `vet.name`            | Veterinarian   | Veterinarian · veterinarian  | `string`        | Required | Editable    | Blank     | Dr. Mehta    | Select a veterinarian in scope for linked records                 | `appointments` metadata | `values.doctor`       | Staff          | When the authorized state renders |
| `appointment.service` | Service        | Appointment · service        | `string`        | Required | Editable    | Blank     | Consultation | Choose a service offered by the active clinic where supported     | `appointments` metadata | `values.service`      | Appointment    | When the authorized state renders |
| `appointment.source`  | Booking source | Appointment · booking source | `string`        | Required | Editable    | Blank     | Walk-in      | Use an allowed source value                                       | Proposed entity         | `appointment.source`  | Appointment    | When the authorized state renders |
| `appointment.status`  | Status         | Appointment · status         | `string`        | Required | Read-only   | Confirmed | Confirmed    | Use a supported status transition for persisted lifecycle changes | `appointments` metadata | `values.status`       | Appointment    | When the authorized state renders |

## User actions

- **Register walk-in.** Requires `appointment.create`, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `POST /organizations/{organizationId}/locations/{locationId}/records/{resource}` contract family for `appointments`. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.
- **Cancel or close.** Dismiss the interaction and return to the parent. Unsaved edits stay uncommitted.

## Data dependencies

The current fictional fixture family is `appointments`. Proposed reads use `GET /organizations/{organizationId}/locations/{locationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Represent walk-in origin explicitly once the booking contract supports it.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Keep the dialog bounded on desktop. On tablet and mobile allow its content to scroll while retaining access to all fields and actions.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Register walk-in” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Represent walk-in origin explicitly once the booking contract supports it”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Register walk-in”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Represent walk-in origin explicitly once the booking contract supports it”.

## Visual reference

The current demo shares the booking form with walk-in metadata.

![Browser reference from Create appointment](../visuals/s-022.png)
