# Clinic locations

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-080                                                      |
| Screen name           | Clinic locations                                           |
| Module                | Clinic administration                                      |
| Route or parent       | `/locations`                                               |
| Presentation          | List page                                                  |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 4 target sequence                                    |

**Baseline.** No location management route.

## Business purpose

Browse clinics and open location details.

## Access control

Proposed for an eligible clinic role. Approve exact grants in the role and permission matrix before release.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/locations` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Location selection](../authentication-and-onboarding/s-012-location-selection.md), [Organization profile](../clinic-administration/s-079-organization-profile.md), [Location details](../clinic-administration/s-081-location-details.md).

## UI structure

The heading identifies the selected workspace or task. Group related fields, then provide a clearly labeled action.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field             | Label           | Description                | TypeScript type | Required | Editability | Default        | Example      | Validation                                                    | Source          | Proposed API property | Classification | Visibility                        |
| ----------------- | --------------- | -------------------------- | --------------- | -------- | ----------- | -------------- | ------------ | ------------------------------------------------------------- | --------------- | --------------------- | -------------- | --------------------------------- |
| `location.id`     | Location ID     | Location · location id     | `string`        | Required | Read-only   | Existing value | pune-central | Must belong to selected organization and permitted membership | Proposed entity | `location.id`         | Internal       | When the authorized state renders |
| `location.name`   | Clinic name     | Location · clinic name     | `string`        | Required | Read-only   | Existing value | Pune Central | Trim whitespace and require a nonempty name                   | Proposed entity | `location.name`       | Internal       | When the authorized state renders |
| `location.city`   | City            | Location · city            | `string`        | Required | Read-only   | Existing value | Pune         | Use a valid city for the state where supported                | Proposed entity | `location.city`       | Location       | When the authorized state renders |
| `location.state`  | State           | Location · state           | `string`        | Required | Read-only   | Existing value | Maharashtra  | Choose a supported state or union territory                   | Proposed entity | `location.state`      | Location       | When the authorized state renders |
| `location.status` | Location status | Location · location status | `string`        | Required | Read-only   | Existing value | Active       | Use a supported location state                                | Proposed entity | `location.status`     | Internal       | When the authorized state renders |

## User actions

- **Browse locations.** Requires the documented access policy, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The proposed service action requires workflow and contract approval. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

A listed location must belong to the selected organization.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Browse locations” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “A listed location must belong to the selected organization”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Browse locations”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “A listed location must belong to the selected organization”.

## Visual reference

No browser screenshot is recorded for this state.
