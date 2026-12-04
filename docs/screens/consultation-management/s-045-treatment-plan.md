# Treatment plan

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-045                                                      |
| Screen name           | Treatment plan                                             |
| Module                | Consultation management                                    |
| Route or parent       | `/consultations`                                           |
| Presentation          | Workspace section                                          |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 3 target sequence                                    |

**Baseline.** No treatment fields.

## Business purpose

Record the treatment plan authored by the clinician.

## Access control

Proposed for an eligible clinic role. Approve exact grants in the role and permission matrix before release.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/consultations` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Consultation workspace](../consultation-management/s-040-consultation-workspace.md), [Assessment and diagnosis](../consultation-management/s-044-assessment-and-diagnosis.md), [Follow-up scheduling](../consultation-management/s-046-follow-up-scheduling.md), [Create prescription](../prescription-management/s-051-create-prescription.md).
Related workflow is [Consultation Lifecycle](../../workflows/CONSULTATION_LIFECYCLE.md).

## UI structure

The heading identifies the selected workspace or task. Group related fields, then provide a clearly labeled action.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field                   | Label          | Description                         | TypeScript type | Required | Editability | Default | Example                       | Validation                                       | Source          | Proposed API property   | Classification | Visibility                        |
| ----------------------- | -------------- | ----------------------------------- | --------------- | -------- | ----------- | ------- | ----------------------------- | ------------------------------------------------ | --------------- | ----------------------- | -------------- | --------------------------------- |
| `clinical.treatment`    | Treatment plan | Clinical encounter · treatment plan | `string`        | Required | Editable    | Blank   | Clinician-entered plan        | Require author-supplied content where applicable | Proposed entity | `clinical.treatment`    | Clinical       | When the authorized state renders |
| `clinical.followUpPlan` | Follow-up plan | Clinical encounter · follow-up plan | `string`        | Optional | Editable    | Blank   | Review scheduled by clinician | Capture author-supplied instructions             | Proposed entity | `clinical.followUpPlan` | Clinical       | When available or applicable      |

## User actions

- **Save treatment plan.** Requires the documented access policy, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The proposed service action requires workflow and contract approval. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

The clinician enters all treatment decisions and responsibility remains attributable.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Save treatment plan” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “The clinician enters all treatment decisions and responsibility remains attributable”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Save treatment plan”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “The clinician enters all treatment decisions and responsibility remains attributable”.

## Visual reference

No browser screenshot is recorded for this state.
