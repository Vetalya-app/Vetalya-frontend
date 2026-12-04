# Clinic audit history

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-088                                                      |
| Screen name           | Clinic audit history                                       |
| Module                | Clinic administration                                      |
| Route or parent       | `/settings`                                                |
| Presentation          | Settings tab                                               |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 4 target sequence                                    |

**Baseline.** Platform log only.

## Business purpose

Review auditable activity for the active clinic organization.

## Access control

Proposed for an eligible clinic role. Approve exact grants in the role and permission matrix before release. Proposed organization-scoped audit permission.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/settings` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Clinical amendment workflow](../consultation-management/s-049-clinical-amendment-workflow.md), [Caregiver document release](../prescription-management/s-058-caregiver-document-release.md), [Organization profile](../clinic-administration/s-079-organization-profile.md), [Platform audit history](../platform-administration/s-106-platform-audit-history.md).

## UI structure

The parent title remains visible and the active tab is named. The content area shows the selected scoped fields, its action and feedback.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field              | Label      | Description        | TypeScript type | Required | Editability | Default        | Example              | Validation                                            | Source          | Proposed API property | Classification | Visibility                        |
| ------------------ | ---------- | ------------------ | --------------- | -------- | ----------- | -------------- | -------------------- | ----------------------------------------------------- | --------------- | --------------------- | -------------- | --------------------------------- |
| `audit.event`      | Event      | Audit · event      | `string`        | Required | Read-only   | Existing value | Record released      | Use an allowed event category                         | Proposed entity | `audit.event`         | Audit          | When the authorized state renders |
| `audit.actor`      | Actor      | Audit · actor      | `string`        | Required | Read-only   | Existing value | Dr. Mehta            | Resolve the attributable actor from the server record | Proposed entity | `audit.actor`         | Staff          | When the authorized state renders |
| `audit.occurredAt` | Event time | Audit · event time | `string`        | Required | Read-only   | Existing value | 2026-12-07T03:45:00Z | Use ISO 8601 instant for the event                    | Proposed entity | `audit.occurredAt`    | Audit          | When the authorized state renders |
| `audit.status`     | Status     | Audit · status     | `string`        | Required | Read-only   | Existing value | Recorded             | Use the approved projection status                    | Proposed entity | `audit.status`        | Audit          | When the authorized state renders |

## User actions

- **Find clinic audit event.** Requires the documented access policy, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The proposed service action requires workflow and contract approval. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

A tenant audit view limits events to approved records and exposes no private note content.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Find clinic audit event” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “A tenant audit view limits events to approved records and exposes no private note content”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Find clinic audit event”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “A tenant audit view limits events to approved records and exposes no private note content”.

## Visual reference

No browser screenshot is recorded for this state.
