# Cancel appointment

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-025                                     |
| Screen name           | Cancel appointment                        |
| Module                | Appointment management                    |
| Route or parent       | `/appointments`                           |
| Presentation          | Confirmation dialog                       |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 2 target sequence                   |

**Baseline.** Free-text status edits with no cancellation workflow.
**Current demo.** Eligible appointment row action opens a cancellation confirmation and preserves the Cancelled record.
Confirmed and Waiting bookings can be cancelled. Cancellation preserves the row and its identity. A reason and event history require an expanded contract.

## Business purpose

Explicitly cancel a booking and retain its history.

## Access control

Organization admins, clinic managers, veterinarians, receptionists and veterinary assistants with `appointment.read`. Current metadata writes require `appointment.update`.

Use the active organization and its selected location. Requests for a different location are out of scope.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/appointments` when the parent route or workflow is available. Dismiss the dialog to return to the initiating page and control.

Related screens are [Appointment list](../appointment-management/s-018-appointment-list.md), [Appointment details](../appointment-management/s-023-appointment-details.md).
Related workflow is [Appointment Lifecycle](../../workflows/APPOINTMENT_LIFECYCLE.md).

## UI structure

The appointment list shows a Cancel appointment action beside eligible rows. The Cancel appointment? confirmation names the patient and explains that the row remains in the directory. Confirming updates status to Cancelled and announces success.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field                      | Label               | Description                       | TypeScript type | Required | Editability | Default        | Example           | Validation                                                        | Source                  | Proposed API property      | Classification | Visibility                        |
| -------------------------- | ------------------- | --------------------------------- | --------------- | -------- | ----------- | -------------- | ----------------- | ----------------------------------------------------------------- | ----------------------- | -------------------------- | -------------- | --------------------------------- |
| `appointment.status`       | Status              | Appointment · status              | `string`        | Required | Read-only   | Existing value | Confirmed         | Use a supported status transition for persisted lifecycle changes | `appointments` metadata | `values.status`            | Appointment    | When the authorized state renders |
| `appointment.cancelReason` | Cancellation reason | Appointment · cancellation reason | `string`        | Optional | Editable    | Blank          | Caregiver request | Require where the agreed workflow requires it                     | Proposed entity         | `appointment.cancelReason` | Appointment    | When available or applicable      |

## User actions

- **Confirm cancellation.** Requires `appointment.update`, the eligible state and correct scope described above. Check input and report validation before submission. Confirm explicitly before sending the mutation. The demonstrated metadata uses the proposed `PATCH /organizations/{organizationId}/locations/{locationId}/records/{resource}/{recordId}` contract family for `appointments`. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.
- **Cancel or close.** Dismiss the interaction and return to the parent. Unsaved edits stay uncommitted.

## Data dependencies

The current fictional fixture family is `appointments`. Proposed reads use `GET /organizations/{organizationId}/locations/{locationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Eligible booking, pending cancellation, cancelled, invalid transition, forbidden.

## Business rules

A cancellation preserves the appointment and records the reason or accepted absence of one.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Keep the dialog bounded on desktop. On tablet and mobile allow its content to scroll while retaining access to all fields and actions.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Confirm cancellation” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “A cancellation preserves the appointment and records the reason or accepted absence of one”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an active booking, when the authorized actor confirms cancellation, then the same reference displays Cancelled and both transition controls disappear.
- Given the actor dismisses the confirmation, when the list refreshes, then the booking remains in its previous state.

## Visual reference

![Demo screenshot of Cancel appointment](../visuals/s-025.png)
