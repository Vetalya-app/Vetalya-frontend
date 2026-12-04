# Forgot password

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-002                                                      |
| Screen name           | Forgot password                                            |
| Module                | Authentication and onboarding                              |
| Route or parent       | `/forgot-password`                                         |
| Presentation          | Public page                                                |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 1 target sequence                                    |

**Baseline.** No recovery route.

## Business purpose

Ask the identity provider to deliver a recovery link.

## Access control

Public visitor or affected user. Use identity-provider proof when the transition requires it.

Public or system entry with no tenant records rendered in this state.

Organization plan access is outside this state. Platform role eligibility or identity proof may still apply.

## Entry and exit points

Enter from `/forgot-password` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Login](../authentication-and-onboarding/s-001-login.md), [Reset password](../authentication-and-onboarding/s-003-reset-password.md).
Related workflow is [Organization Onboarding](../../workflows/ORGANIZATION_ONBOARDING.md).

## UI structure

The heading identifies the selected workspace or task. Group related fields, then provide a clearly labeled action.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field        | Label | Description      | TypeScript type | Required | Editability | Default | Example           | Validation                                      | Source          | Proposed API property | Classification  | Visibility                        |
| ------------ | ----- | ---------------- | --------------- | -------- | ----------- | ------- | ----------------- | ----------------------------------------------- | --------------- | --------------------- | --------------- | --------------------------------- |
| `auth.email` | Email | Identity · email | `string`        | Required | Editable    | Blank   | demo@example.test | Valid email address for identity-provider forms | Proposed entity | `auth.email`          | Account contact | When the authorized state renders |

## User actions

- **Request recovery link.** Requires the documented access policy, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The proposed service action requires workflow and contract approval. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Return the same confirmation to recognized and unknown addresses to prevent account enumeration.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Request recovery link” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Return the same confirmation to recognized and unknown addresses to prevent account enumeration”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Request recovery link”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Return the same confirmation to recognized and unknown addresses to prevent account enumeration”.

## Visual reference

No browser screenshot is recorded for this state.
