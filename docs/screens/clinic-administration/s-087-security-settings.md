# Security settings

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-087                                                      |
| Screen name           | Security settings                                          |
| Module                | Clinic administration                                      |
| Route or parent       | `/settings`                                                |
| Presentation          | Settings tab                                               |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 4 target sequence                                    |

**Baseline.** No security settings.

## Business purpose

Show sign-in and account-security options provided by the identity provider.

## Access control

Proposed for an eligible clinic role. Approve exact grants in the role and permission matrix before release. Signed-in account owner with recent identity-provider authentication where required.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/settings` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Login](../authentication-and-onboarding/s-001-login.md), [Account profile](../clinic-administration/s-086-account-profile.md), [Session expired](../common-system-screens/s-110-session-expired.md).

## UI structure

The parent title remains visible and the active tab is named. The content area shows the selected scoped fields, its action and feedback.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field                   | Label              | Description                   | TypeScript type | Required | Editability | Default        | Example              | Validation                                      | Source          | Proposed API property   | Classification      | Visibility                        |
| ----------------------- | ------------------ | ----------------------------- | --------------- | -------- | ----------- | -------------- | -------------------- | ----------------------------------------------- | --------------- | ----------------------- | ------------------- | --------------------------------- |
| `auth.email`            | Email              | Identity · email              | `string`        | Required | Read-only   | Existing value | demo@example.test    | Valid email address for identity-provider forms | Proposed entity | `auth.email`            | Account contact     | When the authorized state renders |
| `auth.sessionExpiresAt` | Session expires at | Identity · session expires at | `string`        | Optional | Read-only   | Existing value | 2026-12-07T12:00:00Z | ISO 8601 instant from the identity provider     | Proposed entity | `auth.sessionExpiresAt` | Credential metadata | When available or applicable      |

## User actions

- **Open identity security controls.** Requires the documented access policy, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The proposed service action requires workflow and contract approval. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Security settings must be managed by approved identity-provider flows.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Open identity security controls” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Security settings must be managed by approved identity-provider flows”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Open identity security controls”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Security settings must be managed by approved identity-provider flows”.

## Visual reference

No browser screenshot is recorded for this state.
