# Staff invitation acceptance

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-010                                                      |
| Screen name           | Staff invitation acceptance                                |
| Module                | Authentication and onboarding                              |
| Route or parent       | `/onboarding`                                              |
| Presentation          | Public workflow state                                      |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 4 target sequence                                    |

**Baseline.** No invitation token or acceptance route.

## Business purpose

Allow the intended invitee to join an organization.

## Access control

Public visitor or affected user. Use identity-provider proof when the transition requires it.

Public or system entry with no tenant records rendered in this state.

Organization plan access is outside this state. Platform role eligibility or identity proof may still apply.

## Entry and exit points

Enter from `/onboarding` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Login](../authentication-and-onboarding/s-001-login.md), [Organization selection](../authentication-and-onboarding/s-011-organization-selection.md), [Invite staff](../team-and-scheduling/s-073-invite-staff.md).
Related workflow is [Organization Onboarding](../../workflows/ORGANIZATION_ONBOARDING.md).

## UI structure

A heading identifies the condition. The body shows any safe diagnostic information and an actionable recovery control.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field                   | Label             | Description                   | TypeScript type | Required | Editability | Default | Example           | Validation                                               | Source          | Proposed API property   | Classification  | Visibility                        |
| ----------------------- | ----------------- | ----------------------------- | --------------- | -------- | ----------- | ------- | ----------------- | -------------------------------------------------------- | --------------- | ----------------------- | --------------- | --------------------------------- |
| `staff.invitationToken` | Invitation token  | Staff · invitation token      | `string`        | Required | Editable    | Blank   | Opaque proof      | Validate expiry, purpose and intended identity           | Proposed entity | `staff.invitationToken` | Credential      | Internal workflow only            |
| `staff.invitedEmail`    | Invitee email     | Staff · invitee email         | `string`        | Required | Editable    | Blank   | demo@example.test | Validate email and verify invitee identity at acceptance | Proposed entity | `staff.invitedEmail`    | Account contact | When the authorized state renders |
| `staff.role`            | Role              | Staff · role                  | `Role`          | Required | Editable    | Blank   | RECEPTIONIST      | Choose an assignable role from allowed enum values       | Proposed entity | `staff.role`            | Authorization   | When the authorized state renders |
| `org.name`              | Organization name | Workspace · organization name | `string`        | Required | Editable    | Blank   | Green Paws Clinic | Trim whitespace and require a nonempty name              | Proposed entity | `org.name`              | Internal        | When the authorized state renders |

## User actions

- **Accept invitation.** Requires the documented access policy, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The proposed service action requires workflow and contract approval. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Only the invited identity may accept a valid, unexpired invitation.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Accept invitation” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Only the invited identity may accept a valid, unexpired invitation”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Accept invitation”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Only the invited identity may accept a valid, unexpired invitation”.

## Visual reference

No browser screenshot is recorded for this state.
