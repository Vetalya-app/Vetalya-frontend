# Document configuration

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-084                                                      |
| Screen name           | Document configuration                                     |
| Module                | Clinic administration                                      |
| Route or parent       | `/settings`                                                |
| Presentation          | Settings tab                                               |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 4 target sequence                                    |

**Baseline.** No document configuration.

## Business purpose

Maintain approved print and document metadata.

## Access control

Proposed for an eligible clinic role. Approve exact grants in the role and permission matrix before release.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/settings` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Issued prescription details](../prescription-management/s-055-issued-prescription-details.md), [Prescription document preview](../prescription-management/s-056-prescription-document-preview.md), [Receipt preview](../billing/s-069-receipt-preview.md), [Organization profile](../clinic-administration/s-079-organization-profile.md).

## UI structure

The parent title remains visible and the active tab is named. The content area shows the selected scoped fields, its action and feedback.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field                     | Label             | Description                   | TypeScript type | Required | Editability | Default | Example             | Validation                                            | Source          | Proposed API property     | Classification | Visibility                        |
| ------------------------- | ----------------- | ----------------------------- | --------------- | -------- | ----------- | ------- | ------------------- | ----------------------------------------------------- | --------------- | ------------------------- | -------------- | --------------------------------- |
| `document.templateName`   | Template name     | Document · template name      | `string`        | Required | Editable    | Blank   | Clinic prescription | Require a nonempty name within the approved templates | Proposed entity | `document.templateName`   | Internal       | When the authorized state renders |
| `document.templateStatus` | Template status   | Document · template status    | `string`        | Required | Editable    | Blank   | Active              | Use the agreed configuration state                    | Proposed entity | `document.templateStatus` | Internal       | When the authorized state renders |
| `org.name`                | Organization name | Workspace · organization name | `string`        | Required | Editable    | Blank   | Green Paws Clinic   | Trim whitespace and require a nonempty name           | Proposed entity | `org.name`                | Internal       | When the authorized state renders |
| `location.name`           | Clinic name       | Location · clinic name        | `string`        | Required | Editable    | Blank   | Pune Central        | Trim whitespace and require a nonempty name           | Proposed entity | `location.name`           | Internal       | When the authorized state renders |

## User actions

- **Save print settings.** Requires the documented access policy, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The proposed service action requires workflow and contract approval. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

A configuration update does not change finalized documents already created.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Save print settings” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “A configuration update does not change finalized documents already created”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Save print settings”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “A configuration update does not change finalized documents already created”.

## Visual reference

No browser screenshot is recorded for this state.
