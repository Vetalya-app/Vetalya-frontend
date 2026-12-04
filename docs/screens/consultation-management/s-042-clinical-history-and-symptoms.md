# Clinical history and symptoms

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-042                                     |
| Screen name           | Clinical history and symptoms             |
| Module                | Consultation management                   |
| Route or parent       | `/consultations`                          |
| Presentation          | Workspace section                         |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 3 target sequence                   |

**Baseline.** Reason is available as free text.
**Current demo.** Reason field within encounter metadata.
Structured history and symptoms are proposed.

## Business purpose

Capture the presenting complaint and relevant history.

## Access control

Organization admins, clinic managers and veterinarians with `consultation.read`.

Use the active organization and its selected location. Requests for a different location are out of scope.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/consultations` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Consultation workspace](../consultation-management/s-040-consultation-workspace.md), [Vitals entry](../consultation-management/s-041-vitals-entry.md), [Clinical examination](../consultation-management/s-043-clinical-examination.md).
Related workflow is [Consultation Lifecycle](../../workflows/CONSULTATION_LIFECYCLE.md).

## UI structure

The heading identifies the selected workspace or task. Group related fields, then provide a clearly labeled action.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field               | Label            | Description                           | TypeScript type | Required | Editability | Default | Example                    | Validation                                         | Source                   | Proposed API property | Classification | Visibility                        |
| ------------------- | ---------------- | ------------------------------------- | --------------- | -------- | ----------- | ------- | -------------------------- | -------------------------------------------------- | ------------------------ | --------------------- | -------------- | --------------------------------- |
| `clinical.reason`   | Reason           | Clinical encounter · reason           | `string`        | Required | Editable    | Blank   | Follow-up                  | Trim and require the encounter reason              | `consultations` metadata | `values.reason`       | Clinical       | When the authorized state renders |
| `clinical.history`  | Relevant history | Clinical encounter · relevant history | `string`        | Optional | Editable    | Blank   | Clinician-entered history  | Trim text and bound the length per agreed contract | Proposed entity          | `clinical.history`    | Clinical       | When available or applicable      |
| `clinical.symptoms` | Symptoms         | Clinical encounter · symptoms         | `string`        | Optional | Editable    | Blank   | Clinician-entered symptoms | Trim text and bound the length per agreed contract | Proposed entity          | `clinical.symptoms`   | Clinical       | When available or applicable      |

## User actions

- **Save history section.** Requires `consultation.read`, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `GET /organizations/{organizationId}/locations/{locationId}/records/{resource}` contract family for `consultations`. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

The current fictional fixture family is `consultations`. Proposed reads use `GET /organizations/{organizationId}/locations/{locationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

History and symptoms are clinician-authored and remain internal by default.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Save history section” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “History and symptoms are clinician-authored and remain internal by default”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Save history section”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “History and symptoms are clinician-authored and remain internal by default”.

## Visual reference

The encounter draft dialog shows the Reason field.

![Browser reference from Consultation workspace](../visuals/s-040.png)
