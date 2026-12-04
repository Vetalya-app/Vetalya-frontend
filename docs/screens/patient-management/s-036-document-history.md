# Document history

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-036                                                      |
| Screen name           | Document history                                           |
| Module                | Patient management                                         |
| Route or parent       | `/patients`                                                |
| Presentation          | Patient profile tab                                        |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 3 target sequence                                    |

**Baseline.** No document relationship or file view.

## Business purpose

Find finalized or released documents for the selected pet.

## Access control

Proposed for an eligible clinic role. Approve exact grants in the role and permission matrix before release. Proposed authorized clinical document access and version-level visibility.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/patients` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Patient profile](../patient-management/s-032-patient-profile.md), [Prescription document preview](../prescription-management/s-056-prescription-document-preview.md), [Caregiver document release](../prescription-management/s-058-caregiver-document-release.md).
Related workflow is [Patient Registration](../../workflows/PATIENT_REGISTRATION.md).

## UI structure

The parent title remains visible and the active tab is named. The content area shows the selected scoped fields, its action and feedback.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field                 | Label              | Description                   | TypeScript type | Required | Editability | Default        | Example              | Validation                                             | Source          | Proposed API property | Classification | Visibility                        |
| --------------------- | ------------------ | ----------------------------- | --------------- | -------- | ----------- | -------------- | -------------------- | ------------------------------------------------------ | --------------- | --------------------- | -------------- | --------------------------------- |
| `document.id`         | Document reference | Document · document reference | `string`        | Required | Read-only   | Existing value | doc-demo-001         | Use a persisted identifier for the selected artifact   | Proposed entity | `document.id`         | Clinical       | When the authorized state renders |
| `document.title`      | Document title     | Document · document title     | `string`        | Required | Read-only   | Existing value | Prescription         | Render a label from the authorized document projection | Proposed entity | `document.title`      | Clinical       | When the authorized state renders |
| `document.version`    | Document version   | Document · document version   | `string`        | Required | Read-only   | Existing value | v1                   | Identify the immutable issued version                  | Proposed entity | `document.version`    | Clinical       | When the authorized state renders |
| `document.releasedAt` | Released at        | Document · released at        | `string`        | Optional | Read-only   | Existing value | 2026-12-07T03:45:00Z | Use server-owned ISO 8601 release instant              | Proposed entity | `document.releasedAt` | Clinical audit | When available or applicable      |

## User actions

- **Open document.** Requires the documented access policy, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The proposed service action requires workflow and contract approval. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Document availability follows the viewer's authorization and the selected artifact version.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Open document” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Document availability follows the viewer's authorization and the selected artifact version”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Open document”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Document availability follows the viewer's authorization and the selected artifact version”.

## Visual reference

No browser screenshot is recorded for this state.
