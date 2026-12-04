# Medical history

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-033                                                      |
| Screen name           | Medical history                                            |
| Module                | Patient management                                         |
| Route or parent       | `/patients`                                                |
| Presentation          | Patient profile tab                                        |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 3 target sequence                                    |

**Baseline.** No clinical history projection.

## Business purpose

Review authorized finalized medical records.

## Access control

Proposed for an eligible clinic role. Approve exact grants in the role and permission matrix before release. Proposed clinical access tied to the active organization and patient record.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/patients` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Patient profile](../patient-management/s-032-patient-profile.md), [Finalized consultation details](../consultation-management/s-048-finalized-consultation-details.md), [Clinical amendment workflow](../consultation-management/s-049-clinical-amendment-workflow.md).
Related workflow is [Patient Registration](../../workflows/PATIENT_REGISTRATION.md).

## UI structure

The parent title remains visible and the active tab is named. The content area shows the selected scoped fields, its action and feedback.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field                  | Label               | Description                              | TypeScript type | Required | Editability | Default        | Example                 | Validation                                           | Source          | Proposed API property  | Classification | Visibility                        |
| ---------------------- | ------------------- | ---------------------------------------- | --------------- | -------- | ----------- | -------------- | ----------------------- | ---------------------------------------------------- | --------------- | ---------------------- | -------------- | --------------------------------- |
| `clinical.recordId`    | Encounter reference | Clinical encounter · encounter reference | `string`        | Required | Read-only   | Existing value | consultation-001        | Resolve an existing encounter in scope               | Proposed entity | `clinical.recordId`    | Clinical       | When the authorized state renders |
| `clinical.finalizedAt` | Finalized at        | Clinical encounter · finalized at        | `string`        | Required | Read-only   | Existing value | 2026-12-07T04:30:00Z    | Server-defined ISO 8601 instant                      | Proposed entity | `clinical.finalizedAt` | Clinical       | When the authorized state renders |
| `vet.name`             | Veterinarian        | Veterinarian · veterinarian              | `string`        | Required | Read-only   | Existing value | Dr. Mehta               | Select a veterinarian in scope for linked records    | Proposed entity | `vet.name`             | Staff          | When the authorized state renders |
| `clinical.summary`     | Encounter summary   | Clinical encounter · encounter summary   | `string`        | Required | Read-only   | Existing value | Clinician-entered notes | Render an authorized projection of finalized content | Proposed entity | `clinical.summary`     | Clinical       | When the authorized state renders |

## User actions

- **Open finalized encounter.** Requires the documented access policy, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The proposed service action requires workflow and contract approval. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Expose only the finalized projections the current viewer is permitted to review.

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
