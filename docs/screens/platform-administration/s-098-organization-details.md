# Organization details

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-098                                     |
| Screen name           | Organization details                      |
| Module                | Platform administration                   |
| Route or parent       | `/admin/organizations`                    |
| Presentation          | Detail drawer or page                     |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 5 target sequence                   |

**Baseline.** Generic organization, city, plan and status editor.
**Current demo.** Organization metadata dialog.

## Business purpose

Review organization details and platform actions.

## Access control

Platform administrators with `platform.read`. Current metadata writes require `platform.manage`.

Platform scope. Platform administrators use the platform role without selecting a clinic.

Organization plan access is outside this state. Platform role eligibility or identity proof may still apply.

## Entry and exit points

Enter from `/admin/organizations` when the parent route or workflow is available. Dismiss the dialog to return to the initiating page and control.

Related screens are [Organization directory](../platform-administration/s-097-organization-directory.md), [Trial management](../platform-administration/s-105-trial-management.md), [Platform audit history](../platform-administration/s-106-platform-audit-history.md).
Related workflow is [Veterinarian Verification](../../workflows/VETERINARIAN_VERIFICATION.md).

## UI structure

The heading identifies the current action. The fields appear in the order below with inline validation. A primary action follows the inputs, and a cancel or close control returns to the parent when this is a dialog.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field               | Label               | Description                     | TypeScript type | Required | Editability | Default | Example           | Validation                                       | Source                         | Proposed API property | Classification | Visibility                        |
| ------------------- | ------------------- | ------------------------------- | --------------- | -------- | ----------- | ------- | ----------------- | ------------------------------------------------ | ------------------------------ | --------------------- | -------------- | --------------------------------- |
| `org.name`          | Organization name   | Workspace · organization name   | `string`        | Required | Editable    | Blank   | Green Paws Clinic | Trim whitespace and require a nonempty name      | `admin/organizations` metadata | `values.organization` | Internal       | When the authorized state renders |
| `org.city`          | City                | Workspace · city                | `string`        | Required | Editable    | Blank   | Pune              | Use the selected Indian locality where supported | `admin/organizations` metadata | `values.city`         | Internal       | When the authorized state renders |
| `subscription.plan` | Plan                | Subscription · plan             | `string`        | Required | Editable    | Blank   | Clinic            | Select a known plan from the approved catalog    | `admin/organizations` metadata | `values.plan`         | Commercial     | When the authorized state renders |
| `org.status`        | Organization status | Workspace · organization status | `string`        | Required | Editable    | Blank   | Active            | Use an allowed lifecycle state                   | `admin/organizations` metadata | `values.status`       | Internal       | When the authorized state renders |

## User actions

- **Review organization metadata.** Requires `platform.manage`, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `PATCH /platform/records/{resource}/{recordId}` contract family for `admin/organizations`. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.
- **Cancel or close.** Dismiss the interaction and return to the parent. Unsaved edits stay uncommitted.

## Data dependencies

The current fictional fixture family is `admin/organizations`. Proposed reads use `GET /platform/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Add platform actions only when each action's permitted context and audit requirements are approved.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Read-only views open in a native modal drawer anchored to the right on desktop and full width on mobile. Editable records continue to open in the standard record form dialog.

Keep the dialog bounded on desktop. On tablet and mobile allow its content to scroll while retaining access to all fields and actions.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Review organization metadata” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Add platform actions only when each action's permitted context and audit requirements are approved”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Review organization metadata”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Add platform actions only when each action's permitted context and audit requirements are approved”.

## Visual reference

The organization details entry point is the platform directory.

![Browser reference from Organization directory](../visuals/s-097.png)
