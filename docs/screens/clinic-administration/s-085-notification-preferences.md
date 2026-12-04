# Notification preferences

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-085                                                      |
| Screen name           | Notification preferences                                   |
| Module                | Clinic administration                                      |
| Route or parent       | `/settings`                                                |
| Presentation          | Settings tab                                               |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 4 target sequence                                    |

**Baseline.** No notification preferences.

## Business purpose

Manage enabled sources and delivery settings.

## Access control

Proposed for an eligible clinic role. Approve exact grants in the role and permission matrix before release.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/settings` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Follow-up reminders](../vaccination-and-reminders/s-062-follow-up-reminders.md), [Organization profile](../clinic-administration/s-079-organization-profile.md), [Notification center](../common-system-screens/s-107-notification-center.md).

## UI structure

The parent title remains visible and the active tab is named. The content area shows the selected scoped fields, its action and feedback.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field                  | Label   | Description            | TypeScript type | Required | Editability | Default | Example | Validation                                   | Source          | Proposed API property  | Classification     | Visibility                        |
| ---------------------- | ------- | ---------------------- | --------------- | -------- | ----------- | ------- | ------- | -------------------------------------------- | --------------- | ---------------------- | ------------------ | --------------------------------- |
| `notification.channel` | Channel | Notification · channel | `string`        | Required | Editable    | Blank   | In-app  | Use an approved delivery channel             | Proposed entity | `notification.channel` | Contact preference | When the authorized state renders |
| `notification.enabled` | Enabled | Notification · enabled | `boolean`       | Required | Editable    | Blank   | true    | Respect organization policy and user consent | Proposed entity | `notification.enabled` | Contact preference | When the authorized state renders |

## User actions

- **Update notification preference.** Requires the documented access policy, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The proposed service action requires workflow and contract approval. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Apply consent and communication preferences to future delivery.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Update notification preference” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Apply consent and communication preferences to future delivery”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Update notification preference”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Apply consent and communication preferences to future delivery”.

## Visual reference

No browser screenshot is recorded for this state.
