# Medical history

## Screen identification

| Field                 | Value                   |
| --------------------- | ----------------------- |
| Screen ID             | S-033                   |
| Screen name           | Medical history         |
| Module                | Pet management          |
| Route or parent       | `/pets/[petId]`         |
| Presentation          | Pet chart section       |
| Implementation file   | `src/features/pets`     |
| Implementation status | Implemented demo subset |
| Release phase         | Phase 3 target sequence |

**Baseline.** No clinical history projection.
**Current demo.** Searchable, grouped history for linked appointment, consultation, prescription and invoice metadata. Read-only clinical details show the available metadata. Full clinical documents and audit history are proposed.

## Business purpose

Review authorized visit and prescription history. Open the source record and distinguish draft metadata from finalized or issued records.

## Access control

The chart requires `patient.read`. Each record requires the existing read grant for its resource in the active location. The current mock renders only records with a matching verified Pet ID.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Open a Pet chart and choose **History**. Open a record within the chart and close it to return to the filtered history.

Related screens are [Pet profile](../pet-management/s-032-pet-profile.md), [Finalized consultation details](../consultation-management/s-048-finalized-consultation-details.md), [Clinical amendment workflow](../consultation-management/s-049-clinical-amendment-workflow.md).
Related workflow is [Pet chart](../../workflows/PET_CHART.md).

## UI structure

The Pet header remains visible. Search and filters narrow the visit groups by keyword, record type, date and status. Entries show the available clinic-local date, record type, location and status. Open a visit to inspect its linked records.

## Field-level data dictionary

Current metadata comes from the authorized appointment, consultation, prescription or invoice feed. Versioned clinical documents and finalized timestamps depend on a future contract.

| Frontend field                         | Label            | Source and behavior                                                             |
| -------------------------------------- | ---------------- | ------------------------------------------------------------------------------- |
| `record.id`                            | Record reference | Opens the record in its resource under the active scope.                        |
| `values.petId`                         | Pet reference    | Matches the selected Pet before a related record can appear in its history.     |
| `values.date` or `values.recordedDate` | Date             | Existing clinic-local appointment date or recorded date from the source record. |
| `values.doctor`                        | Veterinarian     | Displays the recorded clinician name when available.                            |
| `values.status`                        | Status           | Displays the source record's status when available.                             |

## User actions

- **Search or filter history.** Narrow the current Pet's authorized records by keyword, type, dates or status.
- **Open a record.** Open the displayed record's details. Finalized consultations and issued prescriptions use read-only details.

## Data dependencies

The chart reads permitted record feeds from the existing record service and groups entries by explicit appointment and consultation IDs. It compares the stable Pet ID before displaying any related entry. The [chart data contract](../../api/REQUEST_RESPONSE_CONTRACTS.md#pet-chart-data) defines its metadata.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Expose only projections the current viewer is permitted to review. Show source dates and statuses when available. Time-only bookings remain unscheduled.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Open finalized encounter” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Expose only the finalized projections the current viewer is permitted to review”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Open finalized encounter”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Expose only the finalized projections the current viewer is permitted to review”.

## Visual reference

No browser screenshot is recorded for this state.

## View, filters and Pet navigation

**View** switches between the visit-grouped Timeline and a flat List. Search, record type, status and date range apply to both layouts. **Sort** changes chronological order. Matching counts reflect permitted records from the active location.
