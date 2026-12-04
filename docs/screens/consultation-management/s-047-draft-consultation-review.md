# Draft consultation review

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-047                                     |
| Screen name           | Draft consultation review                 |
| Module                | Consultation management                   |
| Route or parent       | `/consultations`                          |
| Presentation          | Review step                               |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 3 target sequence                   |

**Baseline.** Draft status and generic editor only.
**Current demo.** Open a draft's saved metadata.
Clinical completeness review is proposed.

## Business purpose

Review the complete draft before finalization.

## Access control

Organization admins, clinic managers and veterinarians with `consultation.read`.

Use the active organization and its selected location. Requests for a different location are out of scope.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/consultations` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Consultation workspace](../consultation-management/s-040-consultation-workspace.md), [Finalized consultation details](../consultation-management/s-048-finalized-consultation-details.md).
Related workflow is [Consultation Lifecycle](../../workflows/CONSULTATION_LIFECYCLE.md).

## UI structure

The heading identifies the current action. The fields appear in the order below with inline validation. A primary action follows the inputs, and a cancel or close control returns to the parent when this is a dialog.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field             | Label        | Description                 | TypeScript type | Required | Editability | Default        | Example   | Validation                                                   | Source                   | Proposed API property | Classification | Visibility                        |
| ----------------- | ------------ | --------------------------- | --------------- | -------- | ----------- | -------------- | --------- | ------------------------------------------------------------ | ------------------------ | --------------------- | -------------- | --------------------------------- |
| `patient.name`    | Pet          | Patient · pet               | `string`        | Required | Read-only   | Existing value | Bruno     | Trim whitespace and require a name or select an existing pet | `consultations` metadata | `values.patient`      | Patient        | When the authorized state renders |
| `vet.name`        | Veterinarian | Veterinarian · veterinarian | `string`        | Required | Read-only   | Existing value | Dr. Mehta | Select a veterinarian in scope for linked records            | `consultations` metadata | `values.doctor`       | Staff          | When the authorized state renders |
| `clinical.reason` | Reason       | Clinical encounter · reason | `string`        | Required | Read-only   | Existing value | Follow-up | Trim and require the encounter reason                        | `consultations` metadata | `values.reason`       | Clinical       | When the authorized state renders |
| `clinical.status` | Status       | Clinical encounter · status | `string`        | Required | Read-only   | Existing value | Draft     | Allow only valid states and transitions                      | `consultations` metadata | `values.status`       | Clinical       | When the authorized state renders |

## User actions

- **Review draft and return to edit.** Requires `consultation.read`, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `GET /organizations/{organizationId}/locations/{locationId}/records/{resource}` contract family for `consultations`. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

The current fictional fixture family is `consultations`. Proposed reads use `GET /organizations/{organizationId}/locations/{locationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

A record must pass required-field and authorization checks before a separate finalization action.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Read-only views open in a native modal drawer anchored to the right on desktop and full width on mobile. Editable records continue to open in the standard record form dialog.

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Review draft and return to edit” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “A record must pass required-field and authorization checks before a separate finalization action”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Review draft and return to edit”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “A record must pass required-field and authorization checks before a separate finalization action”.

## Visual reference

![Demo screenshot of Draft consultation review](../visuals/s-047.png)
