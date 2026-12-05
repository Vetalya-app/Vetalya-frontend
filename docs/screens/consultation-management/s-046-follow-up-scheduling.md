# Follow-up scheduling

## Screen identification

| Field                 | Value                                    |
| --------------------- | ---------------------------------------- |
| Screen ID             | S-046                                    |
| Screen name           | Follow-up scheduling                     |
| Module                | Consultation management                  |
| Route or parent       | `/pets/[petId]`                          |
| Presentation          | Chart action and booking dialog          |
| Implementation file   | `src/features/pets/pet-chart-screen.tsx` |
| Implementation status | Implemented demo subset                  |
| Release phase         | Phase 3 target sequence                  |

**Baseline.** No connection between a consultation and a follow-up booking.

**Current demo.** **Book follow-up** from a finalized consultation in the [Pet chart](../pet-management/s-032-pet-profile.md) opens the existing appointment form with the Pet preselected. The mock saves the originating consultation reference in the active location. Dedicated task and reminder rules remain proposed.

## Business purpose

Create a follow-up appointment linked to the encounter.

## Access control

The linked demo booking uses `patient.read`, `consultation.read` and `appointment.create` in the relevant organization and location. The source consultation is finalized. Planned reminder and task actions require separately approved grants.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Open a finalized consultation from the chart and choose **Book follow-up**. Dismiss the booking dialog to return to the chart.

Related screens are [Create appointment](../appointment-management/s-022-create-appointment.md), [Consultation workspace](../consultation-management/s-040-consultation-workspace.md), [Draft consultation review](../consultation-management/s-047-draft-consultation-review.md).
Related workflow is [Consultation Lifecycle](../../workflows/CONSULTATION_LIFECYCLE.md).

## UI structure

The heading identifies the current action. The fields appear in the order below with inline validation. A primary action follows the inputs, and a cancel or close control returns to the parent when this is a dialog.

## Field-level data dictionary

The booking uses the existing appointment fields. The Pet and source consultation come from the chart.

| Field                         | Label               | Description            | TypeScript type | Required | Editability | Default      | Example          | Validation                                                 | Source           | Proposed API property                  | Classification | Visibility                      |
| ----------------------------- | ------------------- | ---------------------- | --------------- | -------- | ----------- | ------------ | ---------------- | ---------------------------------------------------------- | ---------------- | -------------------------------------- | -------------- | ------------------------------- |
| `values.date`                 | Date                | Follow-up date         | `string`        | Required | Editable    | Clinic date  | 2026-12-18       | Valid clinic calendar date                                 | Appointment form | `values.date`                          | Appointment    | In the booking form             |
| `values.time`                 | Time                | Follow-up start time   | `string`        | Required | Editable    | Blank        | 10:00            | Valid local time                                           | Appointment form | `values.time`                          | Appointment    | In the booking form             |
| `values.service`              | Service             | Appointment service    | `string`        | Required | Editable    | Blank        | Consultation     | Existing appointment form validation                       | Appointment form | `values.service`                       | Appointment    | In the booking form             |
| `values.petId`                | Pet                 | Verified Pet identity  | `string`        | Required | Read-only   | Selected Pet | pet-demo-001     | Resolve the Pet in the active organization                 | Chart            | Proposed stable Pet reference          | Pet            | Visible by Pet name in the form |
| `values.sourceConsultationId` | Encounter reference | Source consultation ID | `string`        | Required | Read-only   | Source visit | consultation-001 | Resolve the same Pet's consultation in the active location | Chart            | Proposed stable consultation reference | Clinical       | Stored with the booking         |

## User actions

- **Book follow-up.** Use the current date and time form to save the appointment. On success, see the booking in the chart and the calendar. On failure, retain input and report validation or service errors.
- **Cancel or close.** Dismiss the interaction and return to the parent. Unsaved edits stay uncommitted.

## Data dependencies

The demo uses the existing appointments resource. The chart writes carry the Pet and source consultation IDs and invalidate appointment reads. The [chart data contract](../../api/REQUEST_RESPONSE_CONTRACTS.md#pet-chart-data) defines the relationship fields.

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Store both the new appointment and a link to the initiating encounter.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Keep the dialog bounded on desktop. On tablet and mobile allow its content to scroll while retaining access to all fields and actions.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Book a follow-up” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Store both the new appointment and a link to the initiating encounter”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Book a follow-up”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Store both the new appointment and a link to the initiating encounter”.

## Visual reference

No browser screenshot is recorded for this state.
