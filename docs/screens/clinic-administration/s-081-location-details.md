# Location details

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-081                                                      |
| Screen name           | Location details                                           |
| Module                | Clinic administration                                      |
| Route or parent       | `/locations`                                               |
| Presentation          | Detail drawer or page                                      |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 4 target sequence                                    |

**Baseline.** No location editing.

## Business purpose

Review and maintain a specific clinic location.

## Access control

Proposed for an eligible clinic role. Approve exact grants in the role and permission matrix before release.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/locations` when the parent route or workflow is available. Dismiss the dialog to return to the initiating page and control.

Related screens are [Clinic locations](../clinic-administration/s-080-clinic-locations.md), [Clinic operating hours](../clinic-administration/s-083-clinic-operating-hours.md).

## UI structure

The heading identifies the current action. The fields appear in the order below with inline validation. A primary action follows the inputs, and a cancel or close control returns to the parent when this is a dialog.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field                 | Label           | Description                | TypeScript type | Required | Editability | Default | Example         | Validation                                                          | Source          | Proposed API property | Classification | Visibility                        |
| --------------------- | --------------- | -------------------------- | --------------- | -------- | ----------- | ------- | --------------- | ------------------------------------------------------------------- | --------------- | --------------------- | -------------- | --------------------------------- |
| `location.name`       | Clinic name     | Location · clinic name     | `string`        | Required | Editable    | Blank   | Pune Central    | Trim whitespace and require a nonempty name                         | Proposed entity | `location.name`       | Internal       | When the authorized state renders |
| `location.address`    | Street address  | Location · street address  | `string`        | Required | Editable    | Blank   | Demo Road       | Require an address for a physical clinic                            | Proposed entity | `location.address`    | Location       | When the authorized state renders |
| `location.city`       | City            | Location · city            | `string`        | Required | Editable    | Blank   | Pune            | Use a valid city for the state where supported                      | Proposed entity | `location.city`       | Location       | When the authorized state renders |
| `location.state`      | State           | Location · state           | `string`        | Required | Editable    | Blank   | Maharashtra     | Choose a supported state or union territory                         | Proposed entity | `location.state`      | Location       | When the authorized state renders |
| `location.postalCode` | PIN code        | Location · pin code        | `string`        | Required | Editable    | Blank   | 411001          | Validate Indian PIN syntax for Indian addresses                     | Proposed entity | `location.postalCode` | Location       | When the authorized state renders |
| `location.phone`      | Clinic phone    | Location · clinic phone    | `string`        | Optional | Editable    | Blank   | +1 202 555 0142 | Accept Indian and international input and normalize where supported | Proposed entity | `location.phone`      | Contact        | When available or applicable      |
| `location.timezone`   | Timezone        | Location · timezone        | `string`        | Required | Editable    | Blank   | Asia/Kolkata    | Select a supported IANA timezone                                    | Proposed entity | `location.timezone`   | Location       | When the authorized state renders |
| `location.hours`      | Operating hours | Location · operating hours | `string`        | Required | Editable    | Blank   | 09:00–18:00     | End after start in the intended local day or indicate overnight     | Proposed entity | `location.hours`      | Location       | When the authorized state renders |

## User actions

- **Save clinic location.** Requires the documented access policy, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The proposed service action requires workflow and contract approval. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.
- **Cancel or close.** Dismiss the interaction and return to the parent. Unsaved edits stay uncommitted.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Local opening times and readable contact information belong to the selected clinic location.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Keep the dialog bounded on desktop. On tablet and mobile allow its content to scroll while retaining access to all fields and actions.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Save clinic location” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Local opening times and readable contact information belong to the selected clinic location”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Save clinic location”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Local opening times and readable contact information belong to the selected clinic location”.

## Visual reference

No browser screenshot is recorded for this state.
