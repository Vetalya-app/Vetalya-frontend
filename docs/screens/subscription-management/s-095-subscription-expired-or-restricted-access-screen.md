# Subscription expired or restricted-access screen

## Screen identification

| Field                 | Value                                                |
| --------------------- | ---------------------------------------------------- |
| Screen ID             | S-095                                                |
| Screen name           | Subscription expired or restricted-access screen     |
| Module                | Subscription management                              |
| Route or parent       | `/subscriptions`                                     |
| Presentation          | Restriction state                                    |
| Implementation file   | `src/features/subscriptions/subscription-screen.tsx` |
| Implementation status | Implemented demo subset                              |
| Release phase         | Phase 4 target sequence                              |

**Baseline.** No entitlement check.
**Current demo.** Demo expiry and workspace write restriction.
Historical document access requires a document entitlement service.

## Business purpose

Explain restrictions and show allowed historical access.

## Access control

Organization admins and clinic managers with `subscription.read`.

Use the active organization membership and its selected location where the action requires it.

The expiry scenario blocks workspace writes for the affected membership. Historical document access requires an artifact-level authorization contract.

## Entry and exit points

Enter from `/subscriptions` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Document history](../patient-management/s-036-document-history.md), [Caregiver document release](../prescription-management/s-058-caregiver-document-release.md), [Current subscription](../subscription-management/s-089-current-subscription.md).
Related workflow is [Subscription Expiry Access](../../workflows/SUBSCRIPTION_EXPIRY_ACCESS.md).

## UI structure

The subscription summary shows the current demo status and illustrative plan cards with their example amounts and capacities.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field                      | Label         | Description                  | TypeScript type | Required | Editability | Default        | Example          | Validation                                              | Source                  | Proposed API property      | Classification | Visibility                        |
| -------------------------- | ------------- | ---------------------------- | --------------- | -------- | ----------- | -------------- | ---------------- | ------------------------------------------------------- | ----------------------- | -------------------------- | -------------- | --------------------------------- |
| `subscription.status`      | Status        | Subscription · status        | `string`        | Required | Read-only   | Existing value | Trial            | Use a supported subscription lifecycle state            | Demo session membership | `subscription.status`      | Commercial     | When the authorized state renders |
| `subscription.trialEndsAt` | Trial ends at | Subscription · trial ends at | `string`        | Optional | Read-only   | Existing value | 2027-01-31       | Use an agreed local date or ISO 8601 instant for expiry | Proposed entity         | `subscription.trialEndsAt` | Commercial     | When available or applicable      |
| `subscription.entitlement` | Entitlement   | Subscription · entitlement   | `string`        | Required | Read-only   | Existing value | Workspace access | Use an approved plan entitlement key                    | Proposed entity         | `subscription.entitlement` | Authorization  | When the authorized state renders |

## User actions

- **View permitted areas.** Requires `subscription.read`, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. Current behavior uses the active session, route or service state. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

Selected membership subscription and expiry scenario.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Trial or active, expired with restricted writes, permitted reads, historical artifact check.

## Business rules

Restrictions must preserve permitted historical and previously released document access.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “View permitted areas” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Restrictions must preserve permitted historical and previously released document access”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given the Subscription expired scenario, when an organization admin opens appointments, then eligible rows remain readable and Add record and Check in are unavailable.
- Given the same context attempts a direct mock write with normal write permissions, when the repository authorizes it, then it returns the subscription-expired error.

## Visual reference

![Demo screenshot of Subscription expired or restricted-access screen](../visuals/s-095.png)
