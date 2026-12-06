# Plan comparison

## Screen identification

| Field                 | Value                                                |
| --------------------- | ---------------------------------------------------- |
| Screen ID             | S-090                                                |
| Screen name           | Plan comparison                                      |
| Module                | Subscription management                              |
| Route or parent       | `/subscriptions`                                     |
| Presentation          | Comparison section                                   |
| Implementation file   | `src/features/subscriptions/subscription-screen.tsx` |
| Implementation status | Implemented demo subset                              |
| Release phase         | Phase 4 target sequence                              |

**Baseline.** Illustrative plan cards and interest toast.
**Current demo.** Illustrative plan comparison.
Amounts and capacities are fictional examples.

## Business purpose

Compare approved plan details and indicate plan interest.

## Access control

Organization admins and clinic managers with `subscription.read`.

Use the active organization membership. An organization-scoped record is shared across that organization’s permitted locations.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/subscriptions` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Current subscription](../subscription-management/s-089-current-subscription.md), [Trial status](../subscription-management/s-091-trial-status.md), [Apply coupon](../subscription-management/s-093-apply-coupon.md).
Related workflow is [Subscription Lifecycle](../../workflows/SUBSCRIPTION_LIFECYCLE.md).

## UI structure

The subscription summary shows the current demo status and illustrative plan cards with their example amounts and capacities.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field                           | Label                       | Description                                | TypeScript type | Required | Editability | Default        | Example | Validation                                                     | Source                        | Proposed API property | Classification | Visibility                        |
| ------------------------------- | --------------------------- | ------------------------------------------ | --------------- | -------- | ----------- | -------------- | ------- | -------------------------------------------------------------- | ----------------------------- | --------------------- | -------------- | --------------------------------- |
| `subscription.plan`             | Plan                        | Subscription · plan                        | `string`        | Required | Read-only   | Existing value | Clinic  | Select a known plan from the approved catalog                  | `subscription-plans` metadata | `values.plan`         | Commercial     | When the authorized state renders |
| `subscription.examplePrice`     | Illustrative price          | Subscription · illustrative price          | `string`        | Required | Read-only   | Existing value | ₹799    | Show as fictional unless pricing is approved                   | `subscription-plans` metadata | `values.price`        | Commercial     | When the authorized state renders |
| `subscription.exampleSeats`     | Illustrative seat count     | Subscription · illustrative seat count     | `string`        | Required | Read-only   | Existing value | 1       | Use a labeled fictional example unless entitlement is approved | `subscription-plans` metadata | `values.seats`        | Commercial     | When the authorized state renders |
| `subscription.exampleLocations` | Illustrative location count | Subscription · illustrative location count | `string`        | Required | Read-only   | Existing value | 1       | Use a labeled fictional example unless entitlement is approved | `subscription-plans` metadata | `values.locations`    | Commercial     | When the authorized state renders |

## User actions

- **Select plan.** In a writable demo workspace, `subscription.manage` exposes the plan action. Selecting a card updates the local interest message and does not persist a subscription or open a purchase flow.
- **Compare demo plan cards.** Requires `subscription.read`, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `GET /organizations/{organizationId}/records/{resource}` contract family for `subscription-plans`. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

The current fictional fixture family is `subscription-plans`. Proposed reads use `GET /organizations/{organizationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Illustrative amounts and capacities are not approved pricing or limits.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Compare demo plan cards” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Illustrative amounts and capacities are not approved pricing or limits”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Compare demo plan cards”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Illustrative amounts and capacities are not approved pricing or limits”.

## Visual reference

The current subscription page contains the plan comparison section.

![Browser reference from Current subscription](../visuals/s-089.png)

## View, filters and Pet navigation

The plan comparison uses the shared Table and Cards controls, with search, sorting and status filters. The demo Select plan action follows the existing subscription permission and entitlement rules.
