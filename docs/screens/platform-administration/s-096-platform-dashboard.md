# Platform dashboard

## Screen identification

| Field                 | Value                                          |
| --------------------- | ---------------------------------------------- |
| Screen ID             | S-096                                          |
| Screen name           | Platform dashboard                             |
| Module                | Platform administration                        |
| Route or parent       | `/admin`                                       |
| Presentation          | Platform page                                  |
| Implementation file   | `src/features/platform-admin/admin-screen.tsx` |
| Implementation status | Implemented demo subset                        |
| Release phase         | Phase 5 target sequence                        |

**Baseline.** Cards show counts and link to six platform areas.
**Current demo.** Platform administration links.

## Business purpose

Navigate to support and platform administration queues.

## Access control

Platform administrators with `platform.read`.

Platform scope. Platform administrators use the platform role without selecting a clinic.

Organization plan access is outside this state. Platform role eligibility or identity proof may still apply.

## Entry and exit points

Enter from `/admin` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Organization directory](../platform-administration/s-097-organization-directory.md), [Veterinarian verification queue](../platform-administration/s-099-veterinarian-verification-queue.md), [Subscription plan management](../platform-administration/s-101-subscription-plan-management.md), [Coupon management](../platform-administration/s-103-coupon-management.md), [Platform audit history](../platform-administration/s-106-platform-audit-history.md).
Related workflow is [Veterinarian Verification](../../workflows/VETERINARIAN_VERIFICATION.md).

## UI structure

The platform heading is followed by links to organizations, professional approvals, plans, coupons and audit history.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field                 | Label         | Description           | TypeScript type | Required | Editability | Default        | Example | Validation                              | Source          | Proposed API property | Classification | Visibility                        |
| --------------------- | ------------- | --------------------- | --------------- | -------- | ----------- | -------------- | ------- | --------------------------------------- | --------------- | --------------------- | -------------- | --------------------------------- |
| `admin.organizations` | Organizations | Admin · organizations | `number`        | Required | Read-only   | Existing value | 2       | Nonnegative count of authorized records | Proposed entity | `admin.organizations` | Aggregate      | When the authorized state renders |
| `admin.veterinarians` | Vet approvals | Admin · vet approvals | `number`        | Required | Read-only   | Existing value | 1       | Nonnegative count of authorized records | Proposed entity | `admin.veterinarians` | Aggregate      | When the authorized state renders |
| `admin.plans`         | Plans         | Admin · plans         | `number`        | Required | Read-only   | Existing value | 3       | Nonnegative count of authorized records | Proposed entity | `admin.plans`         | Aggregate      | When the authorized state renders |
| `admin.coupons`       | Coupons       | Admin · coupons       | `number`        | Required | Read-only   | Existing value | 1       | Nonnegative count of authorized records | Proposed entity | `admin.coupons`       | Aggregate      | When the authorized state renders |
| `admin.audit`         | Audit history | Admin · audit history | `number`        | Required | Read-only   | Existing value | 1       | Nonnegative count of authorized records | Proposed entity | `admin.audit`         | Aggregate      | When the authorized state renders |

## User actions

- **Open administration list.** Requires `platform.read`, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. Current behavior uses the active session, route or service state. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

No feature-specific query or fixture is needed for this state.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Grant cross-organization platform visibility only to authorized support roles.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Open administration list” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Grant cross-organization platform visibility only to authorized support roles”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Open administration list”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Grant cross-organization platform visibility only to authorized support roles”.

## Visual reference

![Demo screenshot of Platform dashboard](../visuals/s-096.png)
