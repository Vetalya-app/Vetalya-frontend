# Apply coupon

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-093                                                      |
| Screen name           | Apply coupon                                               |
| Module                | Subscription management                                    |
| Route or parent       | `/subscriptions`                                           |
| Presentation          | Coupon dialog                                              |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 4 target sequence                                    |

**Baseline.** Platform coupon metadata only.

## Business purpose

Apply a valid eligible coupon to an organization.

## Access control

Proposed for an eligible clinic role. Approve exact grants in the role and permission matrix before release. Proposed subscription.manage and coupon eligibility.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/subscriptions` when the parent route or workflow is available. Dismiss the dialog to return to the initiating page and control.

Related screens are [Current subscription](../subscription-management/s-089-current-subscription.md), [Subscription history](../subscription-management/s-094-subscription-history.md), [Coupon management](../platform-administration/s-103-coupon-management.md).
Related workflow is [Subscription Lifecycle](../../workflows/SUBSCRIPTION_LIFECYCLE.md).

## UI structure

The subscription summary shows the current demo status and illustrative plan cards with their example amounts and capacities.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field               | Label | Description         | TypeScript type | Required | Editability | Default | Example   | Validation                                    | Source          | Proposed API property | Classification | Visibility                        |
| ------------------- | ----- | ------------------- | --------------- | -------- | ----------- | ------- | --------- | --------------------------------------------- | --------------- | --------------------- | -------------- | --------------------------------- |
| `coupon.code`       | Code  | Coupon · code       | `string`        | Required | Editable    | Blank   | WELCOME10 | Use a normalized unique eligible code         | Proposed entity | `coupon.code`         | Commercial     | When the authorized state renders |
| `subscription.plan` | Plan  | Subscription · plan | `string`        | Required | Editable    | Blank   | Clinic    | Select a known plan from the approved catalog | Proposed entity | `subscription.plan`   | Commercial     | When the authorized state renders |

## User actions

- **Apply coupon.** Requires the documented access policy, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The proposed service action requires workflow and contract approval. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.
- **Cancel or close.** Dismiss the interaction and return to the parent. Unsaved edits stay uncommitted.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

The service checks valid dates, organization eligibility and previous redemption.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Keep the dialog bounded on desktop. On tablet and mobile allow its content to scroll while retaining access to all fields and actions.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Apply coupon” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “The service checks valid dates, organization eligibility and previous redemption”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Apply coupon”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “The service checks valid dates, organization eligibility and previous redemption”.

## Visual reference

No browser screenshot is recorded for this state.
