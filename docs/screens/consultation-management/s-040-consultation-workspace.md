# Consultation workspace

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-040                                     |
| Screen name           | Consultation workspace                    |
| Module                | Consultation management                   |
| Route or parent       | `/consultations`                          |
| Presentation          | Workspace page or drawer                  |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 3 target sequence                   |

**Baseline.** Generic pet, doctor, reason and status fields.
**Current demo.** Create or edit encounter metadata in a record dialog.

## Business purpose

Capture an encounter draft associated with the pet and clinician.

## Access control

Organization admins, clinic managers and veterinarians with `consultation.read`. Current metadata writes require `consultation.create`.

Use the active organization and its selected location. Requests for a different location are out of scope.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/consultations` when the parent route or workflow is available. Dismiss the dialog to return to the initiating page and control.

Use **Start consultation** or **Continue consultation** from the [Pet chart](../pet-management/s-032-pet-profile.md) for eligible mock drafts. This context fixes the selected Pet. When an appointment is supplied, the mock validates its scope and Pet reference.

Related screens are [Consultation queue](../consultation-management/s-039-consultation-queue.md), [Vitals entry](../consultation-management/s-041-vitals-entry.md), [Clinical history and symptoms](../consultation-management/s-042-clinical-history-and-symptoms.md), [Clinical examination](../consultation-management/s-043-clinical-examination.md), [Assessment and diagnosis](../consultation-management/s-044-assessment-and-diagnosis.md), [Treatment plan](../consultation-management/s-045-treatment-plan.md), [Follow-up scheduling](../consultation-management/s-046-follow-up-scheduling.md), [Draft consultation review](../consultation-management/s-047-draft-consultation-review.md).
Related workflow is [Consultation Lifecycle](../../workflows/CONSULTATION_LIFECYCLE.md).

## UI structure

The heading identifies the current action. The fields appear in the order below with inline validation. A primary action follows the inputs, and a cancel or close control returns to the parent when this is a dialog.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field             | Label        | Description                 | TypeScript type | Required | Editability | Default | Example   | Validation                                                   | Source                   | Frontend field  | Classification | Visibility                        |
| ----------------- | ------------ | --------------------------- | --------------- | -------- | ----------- | ------- | --------- | ------------------------------------------------------------ | ------------------------ | --------------- | -------------- | --------------------------------- |
| `pet.name`        | Pet          | Pet · pet                   | `string`        | Required | Editable    | Blank   | Bruno     | Trim whitespace and require a name or select an existing pet | `consultations` metadata | `values.pet`    | Pet            | When the authorized state renders |
| `vet.name`        | Veterinarian | Veterinarian · veterinarian | `string`        | Required | Editable    | Blank   | Dr. Mehta | Select a veterinarian in scope for linked records            | `consultations` metadata | `values.doctor` | Staff          | When the authorized state renders |
| `clinical.reason` | Reason       | Clinical encounter · reason | `string`        | Required | Editable    | Blank   | Follow-up | Trim and require the encounter reason                        | `consultations` metadata | `values.reason` | Clinical       | When the authorized state renders |
| `clinical.status` | Status       | Clinical encounter · status | `string`        | Required | Read-only   | Draft   | Draft     | Allow only valid states and transitions                      | `consultations` metadata | `values.status` | Clinical       | When the authorized state renders |

## User actions

- **Save encounter draft.** Requires `consultation.create`, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `POST /organizations/{organizationId}/locations/{locationId}/records/{resource}` contract family for `consultations`. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.
- **Cancel or close.** Dismiss the interaction and return to the parent. Unsaved edits stay uncommitted.

## Data dependencies

The current fictional fixture family is `consultations`. Proposed reads use `GET /organizations/{organizationId}/locations/{locationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Empty or saved draft, validation feedback, pending save, saved, finalized read-only, forbidden.

## Business rules

Drafts remain editable while finalized encounters require amendments.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Read-only views open in a native modal drawer anchored to the right on desktop and full width on mobile. Editable records continue to open in the standard record form dialog.

Keep the dialog bounded on desktop. On tablet and mobile allow its content to scroll while retaining access to all fields and actions.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Save encounter draft” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Drafts remain editable while finalized encounters require amendments”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an authorized clinician creates encounter metadata, when saving and reopening the row, then the reason is editable and status remains Draft.
- Given a finalized encounter is loaded through prior fixture data or API, when its record opens, then the metadata opens read-only and an update cannot overwrite it.

## Visual reference

![Demo screenshot of Consultation workspace](../visuals/s-040.png)
