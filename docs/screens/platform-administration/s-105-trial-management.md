# Trial management

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-105                                                      |
| Screen name           | Trial management                                           |
| Module                | Platform administration                                    |
| Route or parent       | `/admin/organizations`                                     |
| Presentation          | Organization detail section                                |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 5 target sequence                                    |

**Baseline.** Trial appears as plan text with no actions.

## Business purpose

Review and manage organization trial lifecycles.

## Access control

Proposed for an eligible clinic role. Approve exact grants in the role and permission matrix before release. Proposed platform.manage plus auditable privilege for changing a trial.

Platform scope. Platform administrators use the platform role without selecting a clinic.

Organization plan access is outside this state. Platform role eligibility or identity proof may still apply.

## Entry and exit points

Enter from `/admin/organizations` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Trial status](../subscription-management/s-091-trial-status.md), [Organization directory](../platform-administration/s-097-organization-directory.md), [Organization details](../platform-administration/s-098-organization-details.md), [Platform audit history](../platform-administration/s-106-platform-audit-history.md).
Related workflow is [Veterinarian Verification](../../workflows/VETERINARIAN_VERIFICATION.md).

## UI structure

The heading identifies the selected workspace or task. Group related fields, then provide a clearly labeled action.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field                      | Label             | Description                   | TypeScript type | Required | Editability | Default        | Example           | Validation                                              | Source          | Proposed API property      | Classification | Visibility                        |
| -------------------------- | ----------------- | ----------------------------- | --------------- | -------- | ----------- | -------------- | ----------------- | ------------------------------------------------------- | --------------- | -------------------------- | -------------- | --------------------------------- |
| `org.name`                 | Organization name | Workspace · organization name | `string`        | Required | Read-only   | Existing value | Green Paws Clinic | Trim whitespace and require a nonempty name             | Proposed entity | `org.name`                 | Internal       | When the authorized state renders |
| `subscription.status`      | Status            | Subscription · status         | `string`        | Required | Read-only   | Existing value | Trial             | Use a supported subscription lifecycle state            | Proposed entity | `subscription.status`      | Commercial     | When the authorized state renders |
| `subscription.trialEndsAt` | Trial ends at     | Subscription · trial ends at  | `string`        | Optional | Read-only   | Existing value | 2027-01-31        | Use an agreed local date or ISO 8601 instant for expiry | Proposed entity | `subscription.trialEndsAt` | Commercial     | When available or applicable      |

## User actions

- **Review or change trial.** Requires the documented access policy, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The proposed service action requires workflow and contract approval. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

A privileged trial change requires explicit authority and attributable history.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Review or change trial” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “A privileged trial change requires explicit authority and attributable history”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Review or change trial”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “A privileged trial change requires explicit authority and attributable history”.

## Visual reference

No browser screenshot is recorded for this state.
