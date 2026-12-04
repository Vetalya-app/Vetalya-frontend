# Vitals entry

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-041                                                      |
| Screen name           | Vitals entry                                               |
| Module                | Consultation management                                    |
| Route or parent       | `/consultations`                                           |
| Presentation          | Workspace section                                          |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 3 target sequence                                    |

**Baseline.** No structured vitals fields.

## Business purpose

Record measured observations and their units.

## Access control

Proposed for an eligible clinic role. Approve exact grants in the role and permission matrix before release.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/consultations` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Consultation workspace](../consultation-management/s-040-consultation-workspace.md), [Clinical history and symptoms](../consultation-management/s-042-clinical-history-and-symptoms.md).
Related workflow is [Consultation Lifecycle](../../workflows/CONSULTATION_LIFECYCLE.md).

## UI structure

The heading identifies the selected workspace or task. Group related fields, then provide a clearly labeled action.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field                      | Label                       | Description                                      | TypeScript type | Required | Editability | Default | Example | Validation                                           | Source          | Proposed API property      | Classification | Visibility                   |
| -------------------------- | --------------------------- | ------------------------------------------------ | --------------- | -------- | ----------- | ------- | ------- | ---------------------------------------------------- | --------------- | -------------------------- | -------------- | ---------------------------- |
| `clinical.weightKg`        | Weight in kilograms         | Clinical encounter · weight in kilograms         | `number`        | Optional | Editable    | Blank   | 5.2     | Require positive finite measured value if supplied   | Proposed entity | `clinical.weightKg`        | Clinical       | When available or applicable |
| `clinical.temperatureC`    | Temperature in Celsius      | Clinical encounter · temperature in celsius      | `number`        | Optional | Editable    | Blank   | 38.4    | Store a finite measurement with explicit unit        | Proposed entity | `clinical.temperatureC`    | Clinical       | When available or applicable |
| `clinical.heartRate`       | Heart rate per minute       | Clinical encounter · heart rate per minute       | `number`        | Optional | Editable    | Blank   | 110     | Require a positive finite measured value if supplied | Proposed entity | `clinical.heartRate`       | Clinical       | When available or applicable |
| `clinical.respiratoryRate` | Respiratory rate per minute | Clinical encounter · respiratory rate per minute | `number`        | Optional | Editable    | Blank   | 25      | Require a positive finite measured value if supplied | Proposed entity | `clinical.respiratoryRate` | Clinical       | When available or applicable |

## User actions

- **Save measured observations.** Requires the documented access policy, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The proposed service action requires workflow and contract approval. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

The clinician records measurements with explicit units and owns the recorded assessment.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Save measured observations” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “The clinician records measurements with explicit units and owns the recorded assessment”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Save measured observations”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “The clinician records measurements with explicit units and owns the recorded assessment”.

## Visual reference

No browser screenshot is recorded for this state.
