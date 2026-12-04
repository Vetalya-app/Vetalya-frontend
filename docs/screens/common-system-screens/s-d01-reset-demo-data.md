# Reset demo data confirmation

## Screen identification

| Field                 | Value                                 |
| --------------------- | ------------------------------------- |
| Screen ID             | S-D01                                 |
| Screen name           | Reset demo data confirmation          |
| Module                | Demo workspace                        |
| Route or parent       | Workspace and platform shell routes   |
| Implementation file   | `src/components/layout/app-shell.tsx` |
| Implementation status | Implemented demo foundation           |
| Release phase         | Phase 1                               |

## Business purpose

Restore the original fictional demo data so a viewer can repeat a workflow from a known state.

## Access control

Available in mock mode only. The action changes the local demo repository across its organizations and locations and uses no backend credentials or permissions.

## Entry and exit points

Choose **Reset demo data** in the demo toolbar. Use **Cancel**, **Close** or Escape to return to the current workspace and preserve edits. Confirming reset keeps the route and refreshes the listed data.

## UI structure

The labeled modal displays the scope of the reset and two actions, **Cancel** and **Reset demo data**. The shell announces a success message after confirmation.

## Field-level data dictionary

| Field       | Label          | Description                      | TypeScript type | Required | Editability | Default | Example              | Validation             | Source                | Proposed API property | Classification | Visibility    |
| ----------- | -------------- | -------------------------------- | --------------- | -------- | ----------- | ------- | -------------------- | ---------------------- | --------------------- | --------------------- | -------------- | ------------- |
| `showReset` | Dialog open    | Controls confirmation visibility | `boolean`       | Required | User action | false   | true                 | Mock mode available    | Shell component state | None                  | UI state       | Mock shell    |
| `notice`    | Status message | Reports successful reset         | `string`        | Optional | Read-only   | Empty   | Demo data was reset. | Confirmation completed | Shell component state | None                  | UI feedback    | After success |

## User actions

- **Open confirmation.** Choose Reset demo data in mock mode. Opening the confirmation leaves stored data unchanged.
- **Reset demo data.** Activate the confirming button. Restore default fixtures in local storage or demo memory, invalidate record queries, dismiss the dialog and announce success. There is no HTTP operation.
- **Cancel or close.** Dismiss the dialog and return focus to the initiating control while preserving stored edits.

## Data dependencies

The `demoRepository.reset` implementation in `src/mocks/repository.ts` writes an empty current snapshot so subsequent reads fall back to fixtures. The workspace provider invalidates the `records` query family for all demo scopes. Fixtures live in `src/mocks/fixtures.ts`.

## Screen states

Closed, awaiting confirmation, cancelled and successful reset. On unavailable local storage the repository falls back to its in-memory snapshot. The control is unavailable in API mode.

## Business rules

Reset applies to all fictional demo edits managed by the repository in the current browser. It restores fixtures without sending data to any external service.

## Responsive behavior

The modal remains viewport-bounded on desktop, tablet and mobile. Both actions stay reachable if the toolbar wraps.

## Accessibility

The native modal has a visible label. Focus returns to the opening control after close. Escape cancels, both buttons have visible text and successful reset is announced.

## Test cases

- Save edits under two organizations, confirm reset and check that fixture data returns in each.
- Cancel a reset after saving edits and verify both scopes retain their edits.
- Open and cancel the confirmation by keyboard alone.
- Load API mode and verify the demo control does not render.

## Acceptance criteria

- Given a modified demo record, when the viewer confirms Reset demo data, then the fixture dataset is restored and the shell announces success.
- Given the viewer cancels the dialog, when the same list is reloaded, then the demo edit remains present.

## Visual reference

![Demo screenshot of Reset demo data confirmation](../visuals/s-d01.png)
