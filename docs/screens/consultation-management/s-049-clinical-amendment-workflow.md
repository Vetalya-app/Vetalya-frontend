# Clinical amendment workflow

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-049                                                      |
| Screen name           | Clinical amendment workflow                                |
| Module                | Consultation management                                    |
| Route or parent       | `/consultations`                                           |
| Presentation          | Amendment dialog and timeline                              |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 3 target sequence                                    |

**Baseline.** No amendment entity or history.

## Business purpose

Attach an attributable correction to a finalized record.

## Access control

Proposed for an eligible clinic role. Approve exact grants in the role and permission matrix before release. Proposed clinician amendment capability distinct from ordinary record editing.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/consultations` when the parent route or workflow is available. Dismiss the dialog to return to the initiating page and control.

Related screens are [Finalized consultation details](../consultation-management/s-048-finalized-consultation-details.md), [Clinic audit history](../clinic-administration/s-088-clinic-audit-history.md).
Related workflow is [Consultation Lifecycle](../../workflows/CONSULTATION_LIFECYCLE.md).

## UI structure

The heading identifies the current action. The fields appear in the order below with inline validation. A primary action follows the inputs, and a cancel or close control returns to the parent when this is a dialog.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field                      | Label                | Description                               | TypeScript type | Required | Editability | Default | Example                       | Validation                                              | Source          | Proposed API property      | Classification | Visibility                        |
| -------------------------- | -------------------- | ----------------------------------------- | --------------- | -------- | ----------- | ------- | ----------------------------- | ------------------------------------------------------- | --------------- | -------------------------- | -------------- | --------------------------------- |
| `clinical.recordId`        | Encounter reference  | Clinical encounter · encounter reference  | `string`        | Required | Editable    | Blank   | consultation-001              | Resolve an existing encounter in scope                  | Proposed entity | `clinical.recordId`        | Clinical       | When the authorized state renders |
| `clinical.amendmentReason` | Reason for amendment | Clinical encounter · reason for amendment | `string`        | Required | Editable    | Blank   | Documentation correction      | Require meaningful reason for an attributable amendment | Proposed entity | `clinical.amendmentReason` | Clinical audit | When the authorized state renders |
| `clinical.amendmentText`   | Corrective entry     | Clinical encounter · corrective entry     | `string`        | Required | Editable    | Blank   | Clinician-authored correction | Require author-supplied amended text                    | Proposed entity | `clinical.amendmentText`   | Clinical       | When the authorized state renders |
| `vet.name`                 | Veterinarian         | Veterinarian · veterinarian               | `string`        | Required | Editable    | Blank   | Dr. Mehta                     | Select a veterinarian in scope for linked records       | Proposed entity | `vet.name`                 | Staff          | When the authorized state renders |

## User actions

- **Attach amendment.** Requires the documented access policy, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The proposed service action requires workflow and contract approval. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.
- **Cancel or close.** Dismiss the interaction and return to the parent. Unsaved edits stay uncommitted.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

A correction creates a separately attributable linked record and leaves the finalized original intact.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Keep the dialog bounded on desktop. On tablet and mobile allow its content to scroll while retaining access to all fields and actions.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Attach amendment” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “A correction creates a separately attributable linked record and leaves the finalized original intact”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an authorized clinician opens a finalized encounter, when a correction is confirmed, then a new linked amendment is created and the original content and author remain intact.
- Given an ordinary record update against the finalized original, when it is submitted, then the service rejects the edit instead of overwriting the record.

## Visual reference

No browser screenshot is recorded for this state.
