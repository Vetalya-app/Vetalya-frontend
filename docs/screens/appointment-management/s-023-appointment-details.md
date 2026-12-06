# Appointment details

## Screen identification

| Field                 | Value                                      |
| --------------------- | ------------------------------------------ |
| Screen ID             | S-023                                      |
| Screen name           | Appointment details                        |
| Module                | Appointment management                     |
| Route or parent       | `/calendar`, `/appointments`               |
| Presentation          | Calendar detail drawer or directory dialog |
| Implementation file   | Calendar and appointment record screens    |
| Implementation status | Implemented demo subset                    |
| Release phase         | Phase 2 target sequence                    |

**Baseline.** Selecting a row opens the generic metadata editor.
**Current demo.** Appointment detail drawer in the calendar and the existing appointment list record flow.

## Business purpose

Review the appointment and decide what to do next.

## Access control

Organization admins, clinic managers, veterinarians, receptionists and veterinary assistants with `appointment.read`. Current metadata writes require `appointment.update`.

Use the active organization and its selected location. Requests for a different location are out of scope.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Open a calendar card, an **Unscheduled appointments** record, or the appointment list’s open control. Dismiss the drawer or form to return to the initiating context.

Choose **Open Pet** from a linked appointment to open the [Pet chart](../pet-management/s-032-pet-profile.md). The action requires a verified Pet reference and Pet read access.

Related screens are [Appointment list](../appointment-management/s-018-appointment-list.md), [Reschedule appointment](../appointment-management/s-024-reschedule-appointment.md), [Cancel appointment](../appointment-management/s-025-cancel-appointment.md), [Pet check-in](../appointment-management/s-027-pet-check-in.md).
Related workflow is [Appointment Lifecycle](../../workflows/APPOINTMENT_LIFECYCLE.md).

## UI structure

The calendar detail drawer summarizes the daily schedule, pet, veterinarian, service, Pet parent and status. An authorized member can open **Edit appointment** for a dated record or **Assign date** for an unscheduled record. The shared form presents validation and the chosen date and time before a write.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field                 | Label            | Description                      | TypeScript type | Required                    | Editability                 | Default              | Example      | Validation                                                        | Source                  | Frontend field     | Classification | Visibility                        |
| --------------------- | ---------------- | -------------------------------- | --------------- | --------------------------- | --------------------------- | -------------------- | ------------ | ----------------------------------------------------------------- | ----------------------- | ------------------ | -------------- | --------------------------------- |
| `appointment.date`    | Appointment date | Clinic-local date or Unscheduled | `string`        | Optional on earlier records | Editable with update access | Saved value or blank | 2026-12-04   | Validate `YYYY-MM-DD` when a date is assigned                     | `appointments` metadata | `values.date`      | Appointment    | In drawer and permitted edits     |
| `appointment.time`    | Time             | Clinic-local clock time          | `string`        | Required                    | Editable with update access | Saved time           | 09:00        | Validate `HH:mm`                                                  | `appointments` metadata | `values.time`      | Appointment    | In drawer and permitted edits     |
| `pet.name`            | Pet              | Pet · pet                        | `string`        | Required                    | Editable                    | Blank                | Bruno        | Trim whitespace and require a name or select an existing pet      | `appointments` metadata | `values.pet`       | Pet            | When the authorized state renders |
| `petParent.name`      | Pet parent       | Pet parent name                  | `string`        | Required                    | Editable                    | Blank                | Aarav Sharma | Trim and require a contact name                                   | `appointments` metadata | `values.caregiver` | Personal       | When the authorized state renders |
| `vet.name`            | Veterinarian     | Veterinarian · veterinarian      | `string`        | Required                    | Editable                    | Blank                | Dr. Mehta    | Select a veterinarian in scope for linked records                 | `appointments` metadata | `values.doctor`    | Staff          | When the authorized state renders |
| `appointment.service` | Service          | Appointment · service            | `string`        | Required                    | Editable                    | Blank                | Consultation | Choose a service offered by the active clinic where supported     | `appointments` metadata | `values.service`   | Appointment    | When the authorized state renders |
| `appointment.status`  | Status           | Appointment · status             | `string`        | Required                    | Read-only                   | Existing value       | Confirmed    | Use a supported status transition for persisted lifecycle changes | `appointments` metadata | `values.status`    | Appointment    | When the authorized state renders |

## User actions

- **Review.** Requires `appointment.read` for the appointment’s organization and location.
- **Edit or assign date.** Requires `appointment.update`, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `PATCH /organizations/{organizationId}/locations/{locationId}/records/{resource}/{recordId}` contract family for `appointments`. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.
- **Cancel or close.** Dismiss the interaction and return to the parent. Unsaved edits stay uncommitted.

## Data dependencies

The current fictional fixture family is `appointments`. Proposed reads use `GET /organizations/{organizationId}/locations/{locationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Details and mutation actions use the same scoped identity and current state. A time-only record keeps its saved time before and after date assignment unless the user edits that time.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Read-only views open in a native modal drawer anchored to the right on desktop and full width on mobile. Editable records continue to open in the standard record form dialog.

Keep the dialog bounded on desktop. On tablet and mobile allow its content to scroll while retaining access to all fields and actions.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Review or update booking” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Details and mutation actions use the same scoped identity and current state”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given a dated calendar card, opening it shows its matching pet, date, time and status. Given an editable unscheduled card, saving an assigned date moves the appointment to that day.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Details and mutation actions use the same scoped identity and current state”.

## Visual reference

![Calendar appointment detail drawer showing the selected pet, date, time, and status](../visuals/s-023.png)

## View, filters and Pet navigation

Use the Pet name link in the detail heading to open the chart with the saved appointment context. Edit appointment and Assign date continue through the existing booking workflow.
