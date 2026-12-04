# Finalized consultation details

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-048                                     |
| Screen name           | Finalized consultation details            |
| Module                | Consultation management                   |
| Route or parent       | `/consultations`                          |
| Presentation          | Read-only detail                          |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 3 target sequence                   |

**Baseline.** No immutable consultation details.
**Current demo.** Read-only row rendering for finalized metadata when present.
The demo lacks a dedicated finalized encounter view and no finalization command generates one.

## Business purpose

Review finalized authorship and clinical contents.

## Access control

Organization admins, clinic managers and veterinarians with `consultation.read`.

Use the active organization and its selected location. Requests for a different location are out of scope.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/consultations` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Patient profile](../patient-management/s-032-patient-profile.md), [Draft consultation review](../consultation-management/s-047-draft-consultation-review.md), [Clinical amendment workflow](../consultation-management/s-049-clinical-amendment-workflow.md).
Related workflow is [Consultation Lifecycle](../../workflows/CONSULTATION_LIFECYCLE.md).

## UI structure

The heading identifies the selected workspace or task. Group related fields, then provide a clearly labeled action.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field                  | Label               | Description                              | TypeScript type | Required | Editability | Default        | Example                 | Validation                                           | Source                   | Proposed API property  | Classification | Visibility                        |
| ---------------------- | ------------------- | ---------------------------------------- | --------------- | -------- | ----------- | -------------- | ----------------------- | ---------------------------------------------------- | ------------------------ | ---------------------- | -------------- | --------------------------------- |
| `clinical.recordId`    | Encounter reference | Clinical encounter · encounter reference | `string`        | Required | Read-only   | Existing value | consultation-001        | Resolve an existing encounter in scope               | Proposed entity          | `clinical.recordId`    | Clinical       | When the authorized state renders |
| `clinical.finalizedAt` | Finalized at        | Clinical encounter · finalized at        | `string`        | Required | Read-only   | Existing value | 2026-12-07T04:30:00Z    | Server-defined ISO 8601 instant                      | Proposed entity          | `clinical.finalizedAt` | Clinical       | When the authorized state renders |
| `clinical.summary`     | Encounter summary   | Clinical encounter · encounter summary   | `string`        | Required | Read-only   | Existing value | Clinician-entered notes | Render an authorized projection of finalized content | Proposed entity          | `clinical.summary`     | Clinical       | When the authorized state renders |
| `vet.name`             | Veterinarian        | Veterinarian · veterinarian              | `string`        | Required | Read-only   | Existing value | Dr. Mehta               | Select a veterinarian in scope for linked records    | `consultations` metadata | `values.doctor`        | Staff          | When the authorized state renders |

## User actions

- **Review finalized record.** Requires `consultation.read`, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `GET /organizations/{organizationId}/locations/{locationId}/records/{resource}` contract family for `consultations`. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

The current fictional fixture family is `consultations`. Proposed reads use `GET /organizations/{organizationId}/locations/{locationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Preserve the record and original clinical authorship and provide a linked amendment path.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

This read-only view opens in a native modal drawer anchored to the right on desktop and full width on mobile.

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Review finalized record” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Preserve the record and original clinical authorship and provide a linked amendment path”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Review finalized record”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Preserve the record and original clinical authorship and provide a linked amendment path”.

## Visual reference

The directory shows current encounter metadata. A finalized encounter was not captured.

![Browser reference from Consultation queue](../visuals/s-039.png)
