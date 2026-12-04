# Location selection

## Screen identification

| Field                 | Value                                                                                        |
| --------------------- | -------------------------------------------------------------------------------------------- |
| Screen ID             | S-012                                                                                        |
| Screen name           | Location selection                                                                           |
| Module                | Authentication and onboarding                                                                |
| Route or parent       | `/select-workspace` and protected workspace routes                                           |
| Presentation          | Initial selection page and workspace sidebar control                                         |
| Implementation file   | `src/features/auth/workspace-selection-screen.tsx` and `src/components/layout/app-shell.tsx` |
| Implementation status | Implemented demo foundation                                                                  |
| Release phase         | Phase 1 target sequence                                                                      |

**Baseline.** No location scope.
**Current demo.** Initial location choice after login and location switching in the workspace.

## Business purpose

Choose an eligible clinic location within the active organization.

## Access control

A signed-in demo session with an eligible organization membership.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

After choosing an organization on `/select-workspace`, choose one of its eligible locations and activate **Continue to workspace**. To switch later, use **Location** in the sidebar or mobile navigation. Location-scoped data refreshes on the current route.

Related screens are [Organization selection](../authentication-and-onboarding/s-011-organization-selection.md), [Clinic overview](../dashboard/s-013-clinic-overview.md).
Related workflow is [Organization Onboarding](../../workflows/ORGANIZATION_ONBOARDING.md).

## UI structure

The initial selection form shows labeled Organization and Location fields and **Continue to workspace**. The Location select only lists the selected organization’s locations. The signed-in workspace offers the same contextual choices in its desktop sidebar and mobile navigation.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field               | Label       | Description            | TypeScript type | Required | Editability | Default        | Example      | Validation                                                    | Source                  | Proposed API property | Classification | Visibility                        |
| ------------------- | ----------- | ---------------------- | --------------- | -------- | ----------- | -------------- | ------------ | ------------------------------------------------------------- | ----------------------- | --------------------- | -------------- | --------------------------------- |
| `location.id`       | Location ID | Location · location id | `string`        | Required | Read-only   | Existing value | pune-main    | Must belong to selected organization and permitted membership | Demo session membership | `location.id`         | Internal       | When the authorized state renders |
| `location.name`     | Clinic name | Location · clinic name | `string`        | Required | Read-only   | Existing value | Pune Main    | Trim whitespace and require a nonempty name                   | Demo session membership | `location.name`       | Internal       | When the authorized state renders |
| `location.timezone` | Timezone    | Location · timezone    | `string`        | Required | Read-only   | Existing value | Asia/Kolkata | Select a supported IANA timezone                              | Proposed entity         | `location.timezone`   | Location       | When the authorized state renders |

## User actions

- **Choose and continue.** Select an eligible location and activate **Continue to workspace** to open the destination using the selected scope.
- **Switch location.** Requires the documented access policy, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. Current behavior uses the active session, route or service state. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

Locations on the selected membership. Location-scoped queries use the selected location ID while organization-scoped resources remain shared within the membership.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Waiting for the tab session to restore, choosing workspace scope, and scope active.

## Business rules

A location selection must belong to the current organization and permitted membership.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Keep the selector labeled in the desktop sidebar and the mobile navigation dialog.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Switch location” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “A location selection must belong to the current organization and permitted membership”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given a user confirmed a location, when the same tab reloads, then the selected location is restored.
- Given a multi-location membership, when the user switches locations, then location-scoped appointments refresh and the same organization’s patient directory remains available.
- Given the user switches organizations, when location options render, then every location in the select belongs to the new membership.

## Visual reference

![Location selector in the initial workspace chooser](../visuals/s-d03-workspace-selection.png)
