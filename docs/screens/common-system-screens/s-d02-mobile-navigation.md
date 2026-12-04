# Mobile navigation dialog

## Screen identification

| Field                 | Value                                 |
| --------------------- | ------------------------------------- |
| Screen ID             | S-D02                                 |
| Screen name           | Mobile navigation dialog              |
| Module                | Workspace shell                       |
| Route or parent       | Workspace and platform shell routes   |
| Implementation file   | `src/components/layout/app-shell.tsx` |
| Implementation status | Implemented demo foundation           |
| Release phase         | Phase 1                               |

## Business purpose

Provide access to organization selection, location selection and the routes available to the viewer when the desktop sidebar is outside the viewport.

## Access control

The shell uses the active workspace or platform role and shows navigation links only when their read permissions are granted. Workspace selectors use session membership. Direct route access also checks the current role and scope.

## Entry and exit points

On a narrow viewport, activate **Open navigation** in the top bar. Choose a route to open it or dismiss the dialog to remain on the current route. The desktop equivalent is the sidebar. See [Organization selection](../authentication-and-onboarding/s-011-organization-selection.md) and [Location selection](../authentication-and-onboarding/s-012-location-selection.md).

## UI structure

The dialog has a Navigation heading, Close control, Vetalya brand, workspace switchers when applicable, and sections containing permitted route links. The mobile workspace header provides the separate [Log out action](s-d03-demo-logout.md).

## Field-level data dictionary

| Field            | Label            | Description                        | TypeScript type | Required | Editability | Default          | Example      | Validation                          | Source             | Proposed API property | Classification | Visibility      |
| ---------------- | ---------------- | ---------------------------------- | --------------- | -------- | ----------- | ---------------- | ------------ | ----------------------------------- | ------------------ | --------------------- | -------------- | --------------- |
| `mobileRoute`    | Navigation       | Route at which the dialog opened   | `string`        | Optional | User action | Unset            | /patients    | Match the active pathname           | Component state    | None                  | UI state       | Small viewport  |
| `organizationId` | Organization     | Active workspace membership        | `string`        | Required | Editable    | First membership | green-paws   | Select from session memberships     | Session membership | organizationId        | Internal       | Workspace scope |
| `locationId`     | Location         | Active clinic within the workspace | `string`        | Required | Editable    | First location   | pune-main    | Belong to active organization       | Session membership | locationId            | Internal       | Workspace scope |
| `permission`     | Navigation links | Permission required by each link   | `Permission`    | Required | Read-only   | Per route        | patient.read | Check against current frontend role | Navigation config  | None                  | Authorization  | Granted routes  |

## User actions

- **Open navigation.** Open the native modal from the top bar in the narrow layout. The current workspace and route remain selected.
- **Open route.** Follow a permitted link. The navigation dialog closes as the linked route opens.
- **Change organization or location.** Choose an eligible scope using its select. Scoped record requests refresh as described in the relevant selector specification.
- **Close.** Close the dialog by its button or Escape and return to the previous focus when the control is still present.

## Data dependencies

The shell reads session membership and permissions through the workspace provider. The sidebar can read the organization-scoped profile to show its saved name. Selector changes cancel and remove stale workspace record queries and select the new query key.

## Screen states

Closed, open with workspace links, open with platform links and closed after route navigation. Session loading or permission denial uses the workspace shell feedback.

## Business rules

Mobile navigation uses the same route permissions and scope selection as desktop navigation.

## Responsive behavior

The top-bar control replaces the fixed sidebar at narrow widths. The dialog keeps all navigation sections reachable through scroll. Desktop navigation remains visible in the sidebar.

## Accessibility

The modal has an accessible name, marks the current route link, supports keyboard selection and restores focus when dismissed. Headings and labels identify navigation groups and workspace selectors.

## Test cases

- Open and dismiss the dialog with keyboard controls.
- Activate Patients and check that the dialog closes and the Patients route loads.
- Use a restricted role and verify its links match desktop availability.
- Switch location from the mobile dialog and check that location-scoped rows update.

## Acceptance criteria

- Given a narrow viewport, when the viewer opens navigation, then permitted route links and current scope controls are visible in a named dialog.
- Given a visible navigation link, when the viewer activates it, then the linked route opens and the previous dialog is no longer visible.

## Visual reference

![Earlier demo screenshot of Mobile navigation dialog](../visuals/s-d02.png)
