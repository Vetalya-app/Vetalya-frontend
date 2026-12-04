# Subscription history

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-094                                                      |
| Screen name           | Subscription history                                       |
| Module                | Subscription management                                    |
| Route or parent       | `/subscriptions`                                           |
| Presentation          | History tab                                                |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 4 target sequence                                    |

**Baseline.** No historical organization plans.

## Business purpose

Review dated plan and access changes.

## Access control

Proposed for an eligible clinic role. Approve exact grants in the role and permission matrix before release.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/subscriptions` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Current subscription](../subscription-management/s-089-current-subscription.md), [Subscription usage](../subscription-management/s-092-subscription-usage.md), [Subscription expired or restricted-access screen](../subscription-management/s-095-subscription-expired-or-restricted-access-screen.md).
Related workflow is [Subscription Lifecycle](../../workflows/SUBSCRIPTION_LIFECYCLE.md).

## UI structure

The subscription summary shows the current demo status and illustrative plan cards with their example amounts and capacities.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field                      | Label        | Description                 | TypeScript type | Required | Editability | Default        | Example              | Validation                                    | Source          | Proposed API property      | Classification | Visibility                        |
| -------------------------- | ------------ | --------------------------- | --------------- | -------- | ----------- | -------------- | -------------------- | --------------------------------------------- | --------------- | -------------------------- | -------------- | --------------------------------- |
| `subscription.plan`        | Plan         | Subscription · plan         | `string`        | Required | Read-only   | Existing value | Clinic               | Select a known plan from the approved catalog | Proposed entity | `subscription.plan`        | Commercial     | When the authorized state renders |
| `subscription.status`      | Status       | Subscription · status       | `string`        | Required | Read-only   | Existing value | Trial                | Use a supported subscription lifecycle state  | Proposed entity | `subscription.status`      | Commercial     | When the authorized state renders |
| `subscription.effectiveAt` | Effective at | Subscription · effective at | `string`        | Required | Read-only   | Existing value | 2026-12-07T04:30:00Z | Use approved plan transition period start     | Proposed entity | `subscription.effectiveAt` | Commercial     | When the authorized state renders |

## User actions

- **Review subscription history.** Requires the documented access policy, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The proposed service action requires workflow and contract approval. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Each historical state has a dated effective period and retains its association with the organization.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Review subscription history” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Each historical state has a dated effective period and retains its association with the organization”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Review subscription history”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Each historical state has a dated effective period and retains its association with the organization”.

## Visual reference

No browser screenshot is recorded for this state.
