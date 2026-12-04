# Caregiver document release

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-058                                                      |
| Screen name           | Caregiver document release                                 |
| Module                | Prescription management                                    |
| Route or parent       | `/prescriptions`                                           |
| Presentation          | Release dialog and history                                 |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 3 target sequence                                    |

**Baseline.** No caregiver release action or audit.

## Business purpose

Release selected finalized documents to an authorized caregiver.

## Access control

Proposed for an eligible clinic role. Approve exact grants in the role and permission matrix before release. Proposed clinical_record.release and a validated authorized caregiver relationship.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/prescriptions` when the parent route or workflow is available. Dismiss the dialog to return to the initiating page and control.

Related screens are [Document history](../patient-management/s-036-document-history.md), [Caregiver management](../patient-management/s-037-caregiver-management.md), [Issued prescription details](../prescription-management/s-055-issued-prescription-details.md), [Prescription document preview](../prescription-management/s-056-prescription-document-preview.md), [Clinic audit history](../clinic-administration/s-088-clinic-audit-history.md).
Related workflow is [Caregiver Document Release](../../workflows/CAREGIVER_DOCUMENT_RELEASE.md).

## UI structure

The heading identifies the current action. The fields appear in the order below with inline validation. A primary action follows the inputs, and a cancel or close control returns to the parent when this is a dialog.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field                  | Label                 | Description                       | TypeScript type | Required | Editability | Default        | Example              | Validation                                                  | Source          | Proposed API property  | Classification | Visibility                        |
| ---------------------- | --------------------- | --------------------------------- | --------------- | -------- | ----------- | -------------- | -------------------- | ----------------------------------------------------------- | --------------- | ---------------------- | -------------- | --------------------------------- |
| `document.id`          | Document reference    | Document · document reference     | `string`        | Required | Read-only   | Existing value | doc-demo-001         | Use a persisted identifier for the selected artifact        | Proposed entity | `document.id`          | Clinical       | When the authorized state renders |
| `document.version`     | Document version      | Document · document version       | `string`        | Required | Read-only   | Existing value | v1                   | Identify the immutable issued version                       | Proposed entity | `document.version`     | Clinical       | When the authorized state renders |
| `caregiver.name`       | Caregiver             | Caregiver · caregiver             | `string`        | Required | Editable    | Blank          | Aarav Sharma         | Trim and require a name or select an existing caregiver     | Proposed entity | `caregiver.name`       | Personal       | When the authorized state renders |
| `caregiver.authorized` | Release authorization | Caregiver · release authorization | `boolean`       | Required | Read-only   | Existing value | true                 | Require explicit grant and verification under clinic policy | Proposed entity | `caregiver.authorized` | Authorization  | When the authorized state renders |
| `document.releasedAt`  | Released at           | Document · released at            | `string`        | Optional | Read-only   | Existing value | 2026-12-07T03:45:00Z | Use server-owned ISO 8601 release instant                   | Proposed entity | `document.releasedAt`  | Clinical audit | When available or applicable      |
| `audit.actor`          | Actor                 | Audit · actor                     | `string`        | Required | Read-only   | Existing value | Dr. Mehta            | Resolve the attributable actor from the server record       | Proposed entity | `audit.actor`          | Staff          | When the authorized state renders |

## User actions

- **Confirm explicit release.** Requires the documented access policy, the eligible state and correct scope described above. Check input and report validation before submission. Confirm explicitly before sending the mutation. The proposed service action requires workflow and contract approval. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.
- **Cancel or close.** Dismiss the interaction and return to the parent. Unsaved edits stay uncommitted.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Finalized artifacts, no eligible caregiver, awaiting confirmation, releasing, release recorded, denied.

## Business rules

Release only a specifically selected finalized artifact to a currently authorized caregiver and record attribution.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Keep the dialog bounded on desktop. On tablet and mobile allow its content to scroll while retaining access to all fields and actions.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Confirm explicit release” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Release only a specifically selected finalized artifact to a currently authorized caregiver and record attribution”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an approved artifact version and an authorized caregiver relationship, when an eligible clinician confirms release, then history shows the exact document version, caregiver, releasing actor and time.
- Given a draft, an unauthorized caregiver or an expired access grant, when release is attempted, then no release event occurs and internal notes stay private.

## Visual reference

No browser screenshot is recorded for this state.
