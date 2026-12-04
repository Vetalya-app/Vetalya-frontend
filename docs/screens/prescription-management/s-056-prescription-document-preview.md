# Prescription document preview

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-056                                                      |
| Screen name           | Prescription document preview                              |
| Module                | Prescription management                                    |
| Route or parent       | `/prescriptions`                                           |
| Presentation          | Document preview page or dialog                            |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 3 target sequence                                    |

**Baseline.** No printable document preview.

## Business purpose

View or print the designated persisted document version.

## Access control

Proposed for an eligible clinic role. Approve exact grants in the role and permission matrix before release.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/prescriptions` when the parent route or workflow is available. Dismiss the dialog to return to the initiating page and control.

Related screens are [Draft prescription preview](../prescription-management/s-053-draft-prescription-preview.md), [Issued prescription details](../prescription-management/s-055-issued-prescription-details.md), [Caregiver document release](../prescription-management/s-058-caregiver-document-release.md).
Related workflow is [Prescription Lifecycle](../../workflows/PRESCRIPTION_LIFECYCLE.md).

## UI structure

The heading identifies the current action. The fields appear in the order below with inline validation. A primary action follows the inputs, and a cancel or close control returns to the parent when this is a dialog.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field              | Label              | Description                   | TypeScript type | Required | Editability | Default        | Example              | Validation                                                  | Source          | Proposed API property | Classification | Visibility                        |
| ------------------ | ------------------ | ----------------------------- | --------------- | -------- | ----------- | -------------- | -------------------- | ----------------------------------------------------------- | --------------- | --------------------- | -------------- | --------------------------------- |
| `document.id`      | Document reference | Document · document reference | `string`        | Required | Read-only   | Existing value | doc-demo-001         | Use a persisted identifier for the selected artifact        | Proposed entity | `document.id`         | Clinical       | When the authorized state renders |
| `document.version` | Document version   | Document · document version   | `string`        | Required | Read-only   | Existing value | v1                   | Identify the immutable issued version                       | Proposed entity | `document.version`    | Clinical       | When the authorized state renders |
| `rx.id`            | Rx ID              | Prescription · rx id          | `string`        | Required | Read-only   | Existing value | RX-1002              | Use an opaque stable identifier or backend-issued reference | Proposed entity | `rx.id`               | Clinical       | When the authorized state renders |
| `rx.issuedAt`      | Issue date         | Prescription · issue date     | `string`        | Required | Read-only   | Existing value | 2026-12-07T04:30:00Z | ISO 8601 date or instant agreed with backend                | Proposed entity | `rx.issuedAt`         | Clinical       | When the authorized state renders |

## User actions

- **Open or print authorized document.** Requires the documented access policy, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The proposed service action requires workflow and contract approval. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.
- **Cancel or close.** Dismiss the interaction and return to the parent. Unsaved edits stay uncommitted.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Printing identifies the selected issued version and applies draft watermarking wherever appropriate.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Keep the dialog bounded on desktop. On tablet and mobile allow its content to scroll while retaining access to all fields and actions.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Open or print authorized document” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Printing identifies the selected issued version and applies draft watermarking wherever appropriate”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Open or print authorized document”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Printing identifies the selected issued version and applies draft watermarking wherever appropriate”.

## Visual reference

No browser screenshot is recorded for this state.
