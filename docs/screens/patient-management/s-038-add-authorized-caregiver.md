# Add authorized caregiver

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-038                                                      |
| Screen name           | Add authorized caregiver                                   |
| Module                | Patient management                                         |
| Route or parent       | `/caregivers`                                              |
| Presentation          | Record dialog                                              |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 2 target sequence                                    |

**Baseline.** No linked caregiver authorization action.

## Business purpose

Explicitly authorize an existing or new caregiver for a pet.

## Access control

Proposed for an eligible clinic role. Approve exact grants in the role and permission matrix before release. Proposed caregiver assignment permission scoped to the patient organization.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/caregivers` when the parent route or workflow is available. Dismiss the dialog to return to the initiating page and control.

Related screens are [Patient profile](../patient-management/s-032-patient-profile.md), [Caregiver management](../patient-management/s-037-caregiver-management.md), [Caregiver document release](../prescription-management/s-058-caregiver-document-release.md).
Related workflow is [Patient Registration](../../workflows/PATIENT_REGISTRATION.md).

## UI structure

The heading identifies the current action. The fields appear in the order below with inline validation. A primary action follows the inputs, and a cancel or close control returns to the parent when this is a dialog.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field                    | Label                 | Description                       | TypeScript type | Required | Editability | Default | Example              | Validation                                                                | Source          | Proposed API property    | Classification   | Visibility                        |
| ------------------------ | --------------------- | --------------------------------- | --------------- | -------- | ----------- | ------- | -------------------- | ------------------------------------------------------------------------- | --------------- | ------------------------ | ---------------- | --------------------------------- |
| `patient.name`           | Pet                   | Patient · pet                     | `string`        | Required | Editable    | Blank   | Bruno                | Trim whitespace and require a name or select an existing pet              | Proposed entity | `patient.name`           | Patient          | When the authorized state renders |
| `caregiver.name`         | Caregiver             | Caregiver · caregiver             | `string`        | Required | Editable    | Blank   | Aarav Sharma         | Trim and require a name or select an existing caregiver                   | Proposed entity | `caregiver.name`         | Personal         | When the authorized state renders |
| `caregiver.phone`        | Phone                 | Caregiver · phone                 | `string`        | Required | Editable    | Blank   | +1 202 555 0142      | Accept usable international or Indian format and normalize when supported | Proposed entity | `caregiver.phone`        | Personal contact | When the authorized state renders |
| `caregiver.relationship` | Relationship          | Caregiver · relationship          | `string`        | Optional | Editable    | Blank   | Authorized caregiver | Use the approved relationship taxonomy                                    | Proposed entity | `caregiver.relationship` | Personal         | When available or applicable      |
| `caregiver.authorized`   | Release authorization | Caregiver · release authorization | `boolean`       | Required | Editable    | Blank   | true                 | Require explicit grant and verification under clinic policy               | Proposed entity | `caregiver.authorized`   | Authorization    | When the authorized state renders |

## User actions

- **Save caregiver authority.** Requires the documented access policy, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The proposed service action requires workflow and contract approval. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.
- **Cancel or close.** Dismiss the interaction and return to the parent. Unsaved edits stay uncommitted.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Only an explicit authorized relationship may receive a clinical release.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Keep the dialog bounded on desktop. On tablet and mobile allow its content to scroll while retaining access to all fields and actions.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Save caregiver authority” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Only an explicit authorized relationship may receive a clinical release”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Save caregiver authority”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Only an explicit authorized relationship may receive a clinical release”.

## Visual reference

No browser screenshot is recorded for this state.
