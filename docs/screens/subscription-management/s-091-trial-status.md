# Trial status

## Screen identification

| Field                 | Value                                                |
| --------------------- | ---------------------------------------------------- |
| Screen ID             | S-091                                                |
| Screen name           | Trial status                                         |
| Module                | Subscription management                              |
| Route or parent       | `/subscriptions`                                     |
| Presentation          | Summary state                                        |
| Implementation file   | `src/features/subscriptions/subscription-screen.tsx` |
| Implementation status | Implemented demo subset                              |
| Release phase         | Phase 4 target sequence                              |

**Baseline.** Static six-month pilot copy.
**Current demo.** Trial indication in the summary.
An approved trial duration requires product input.

## Business purpose

Show when a trial expires and the resulting access.

## Access control

Organization admins and clinic managers with `subscription.read`.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/subscriptions` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Current subscription](../subscription-management/s-089-current-subscription.md), [Subscription expired or restricted-access screen](../subscription-management/s-095-subscription-expired-or-restricted-access-screen.md).
Related workflow is [Subscription Lifecycle](../../workflows/SUBSCRIPTION_LIFECYCLE.md).

## UI structure

The subscription summary shows the current demo status and illustrative plan cards with their example amounts and capacities.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field                      | Label         | Description                  | TypeScript type | Required | Editability | Default        | Example    | Validation                                              | Source                  | Proposed API property      | Classification | Visibility                        |
| -------------------------- | ------------- | ---------------------------- | --------------- | -------- | ----------- | -------------- | ---------- | ------------------------------------------------------- | ----------------------- | -------------------------- | -------------- | --------------------------------- |
| `subscription.status`      | Status        | Subscription · status        | `string`        | Required | Read-only   | Existing value | Trial      | Use a supported subscription lifecycle state            | Demo session membership | `subscription.status`      | Commercial     | When the authorized state renders |
| `subscription.trialEndsAt` | Trial ends at | Subscription · trial ends at | `string`        | Optional | Read-only   | Existing value | 2027-01-31 | Use an agreed local date or ISO 8601 instant for expiry | Proposed entity         | `subscription.trialEndsAt` | Commercial     | When available or applicable      |

## User actions

- **Review trial status.** Requires `subscription.read`, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. Current behavior uses the active session, route or service state. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

Selected membership subscription state.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Only a validated trial end governs actual access.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Review trial status” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Only a validated trial end governs actual access”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Review trial status”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Only a validated trial end governs actual access”.

## Visual reference

The current subscription summary shows trial status for the demo.

![Browser reference from Current subscription](../visuals/s-089.png)
