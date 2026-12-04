# Organization selection

## Screen identification

| Field                 | Value                                                                                        |
| --------------------- | -------------------------------------------------------------------------------------------- |
| Screen ID             | S-011                                                                                        |
| Screen name           | Organization selection                                                                       |
| Module                | Authentication and onboarding                                                                |
| Route or parent       | `/select-workspace` and protected workspace routes                                           |
| Presentation          | Initial selection page and workspace sidebar control                                         |
| Implementation file   | `src/features/auth/workspace-selection-screen.tsx` and `src/components/layout/app-shell.tsx` |
| Implementation status | Implemented demo foundation                                                                  |
| Release phase         | Phase 1 target sequence                                                                      |

**Baseline.** One hardcoded organization.
**Current demo.** Initial organization choice after login and organization switching in the workspace.

## Business purpose

Select a workspace from the authenticated user's memberships.

## Access control

A signed-in demo session with an eligible organization membership.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

After signing in, choose **Organization** on `/select-workspace`. The available locations update to match. Choose **Continue to workspace** to open the permitted return destination or the dashboard. To switch later, use the **Organization** select in the sidebar or mobile navigation. The route stays open while the new organization and its first eligible location load.

Related screens are [Location selection](../authentication-and-onboarding/s-012-location-selection.md), [Clinic overview](../dashboard/s-013-clinic-overview.md).
Related workflow is [Organization Onboarding](../../workflows/ORGANIZATION_ONBOARDING.md).

## UI structure

The initial page shows **Choose your workspace**, labeled Organization and Location selectors, and **Continue to workspace**. The signed-in workspace keeps organization selection in the desktop sidebar and mobile navigation.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field         | Label             | Description                   | TypeScript type | Required | Editability | Default        | Example           | Validation                                                    | Source                  | Proposed API property | Classification | Visibility                        |
| ------------- | ----------------- | ----------------------------- | --------------- | -------- | ----------- | -------------- | ----------------- | ------------------------------------------------------------- | ----------------------- | --------------------- | -------------- | --------------------------------- |
| `org.id`      | Organization ID   | Workspace · organization id   | `string`        | Required | Read-only   | Existing value | green-paws        | Select an eligible membership identifier                      | Demo session membership | `org.id`              | Internal       | When the authorized state renders |
| `org.name`    | Organization name | Workspace · organization name | `string`        | Required | Read-only   | Existing value | Green Paws Clinic | Trim whitespace and require a nonempty name                   | Demo session membership | `org.name`            | Internal       | When the authorized state renders |
| `location.id` | Location ID       | Location · location id        | `string`        | Required | Read-only   | Existing value | pune-main         | Must belong to selected organization and permitted membership | Demo session membership | `location.id`         | Internal       | When the authorized state renders |

## User actions

- **Choose and continue.** Select an eligible organization and location and activate **Continue to workspace**. Persist the selected scope for this tab and open the available destination.
- **Switch organization.** Requires the documented access policy, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. Current behavior uses the active session, route or service state. On success, maintain the route, update the sidebar selection and replace the list with the active organization data. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

Session membership and active organization. The workspace provider cancels record requests and removes inactive records on a scope change.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Waiting for the tab session to restore, choosing workspace scope, and scope active.

## Business rules

Load eligible memberships and clear dependent location state before rendering a different organization's data.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Keep the selector labeled in the desktop sidebar and the mobile navigation dialog.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Switch organization” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Load eligible memberships and clear dependent location state before rendering a different organization's data”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given a newly signed-in demo user, when the user chooses an organization and continues after selecting an eligible location, then workspace content uses the selected scope.
- Given Green Paws Clinic is active and shows Bruno, when the user selects Demo Solo Practice, then Green Paws records disappear and the selected organization’s records load.
- Given organization A has a delayed read in flight, when the user switches to organization B, then A records never render in B.

## Visual reference

![Organization and location selectors in the initial workspace chooser](../visuals/s-d03-workspace-selection.png)
