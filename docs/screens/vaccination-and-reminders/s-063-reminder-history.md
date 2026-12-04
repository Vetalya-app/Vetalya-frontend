# Reminder history

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-063                                                      |
| Screen name           | Reminder history                                           |
| Module                | Vaccination and reminders                                  |
| Route or parent       | `/notifications`                                           |
| Presentation          | Notification history tab                                   |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 3 target sequence                                    |

**Baseline.** No prior reminder delivery records.

## Business purpose

Review when reminders were scheduled and delivered.

## Access control

Proposed for an eligible clinic role. Approve exact grants in the role and permission matrix before release.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/notifications` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Follow-up reminders](../vaccination-and-reminders/s-062-follow-up-reminders.md), [Notification center](../common-system-screens/s-107-notification-center.md).

## UI structure

The parent title remains visible and the active tab is named. The content area shows the selected scoped fields, its action and feedback.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field                      | Label        | Description                 | TypeScript type | Required | Editability | Default        | Example              | Validation                                        | Source          | Proposed API property      | Classification | Visibility                        |
| -------------------------- | ------------ | --------------------------- | --------------- | -------- | ----------- | -------------- | -------------------- | ------------------------------------------------- | --------------- | -------------------------- | -------------- | --------------------------------- |
| `notification.title`       | Title        | Notification · title        | `string`        | Required | Read-only   | Existing value | Appointment update   | Trim and require a nonempty title                 | Proposed entity | `notification.title`       | Internal       | When the authorized state renders |
| `notification.status`      | Status       | Notification · status       | `string`        | Required | Read-only   | Existing value | Unread               | Use agreed read or delivery status, as applicable | Proposed entity | `notification.status`      | Internal       | When the authorized state renders |
| `notification.deliveredAt` | Delivered at | Notification · delivered at | `string`        | Optional | Read-only   | Existing value | 2026-12-07T04:01:00Z | Use the provider's verified event time            | Proposed entity | `notification.deliveredAt` | Internal       | When available or applicable      |

## User actions

- **Review reminder events.** Requires the documented access policy, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The proposed service action requires workflow and contract approval. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Track delivery and failure independently of the underlying clinical record.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Review reminder events” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Track delivery and failure independently of the underlying clinical record”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Review reminder events”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Track delivery and failure independently of the underlying clinical record”.

## Visual reference

No browser screenshot is recorded for this state.
