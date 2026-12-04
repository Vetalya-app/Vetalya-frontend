# Organization registration

## Screen identification

| Field                 | Value                                      |
| --------------------- | ------------------------------------------ |
| Screen ID             | S-005                                      |
| Screen name           | Organization registration                  |
| Module                | Authentication and onboarding              |
| Route or parent       | `/onboarding`                              |
| Presentation          | Form step                                  |
| Implementation file   | `src/features/settings/profile-screen.tsx` |
| Implementation status | Implemented demo subset                    |
| Release phase         | Phase 1 target sequence                    |

**Baseline.** A shared clinic profile form with no registration action.
**Current demo.** Clinic profile form under the onboarding path.
Organization creation and initial role setup require a dedicated workflow.

## Business purpose

Establish the organization that owns a new clinic workspace.

## Access control

Organization admins and clinic managers with `profile.read`. Current metadata writes require `profile.manage`.

Use the active organization membership. An organization-scoped record is shared across that organization’s permitted locations.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/onboarding` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Clinic setup](../authentication-and-onboarding/s-006-clinic-setup.md), [Organization selection](../authentication-and-onboarding/s-011-organization-selection.md).
Related workflow is [Organization Onboarding](../../workflows/ORGANIZATION_ONBOARDING.md).

## UI structure

The heading identifies the current action. The fields appear in the order below with inline validation. A primary action follows the inputs, and a cancel or close control returns to the parent when this is a dialog.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field          | Label                 | Description                       | TypeScript type | Required | Editability | Default | Example             | Validation                                       | Source             | Proposed API property | Classification | Visibility                        |
| -------------- | --------------------- | --------------------------------- | --------------- | -------- | ----------- | ------- | ------------------- | ------------------------------------------------ | ------------------ | --------------------- | -------------- | --------------------------------- |
| `org.name`     | Organization name     | Workspace · organization name     | `string`        | Required | Editable    | Blank   | Green Paws Clinic   | Trim whitespace and require a nonempty name      | `profile` metadata | `values.name`         | Internal       | When the authorized state renders |
| `org.city`     | City                  | Workspace · city                  | `string`        | Required | Editable    | Blank   | Pune                | Use the selected Indian locality where supported | `profile` metadata | `values.city`         | Internal       | When the authorized state renders |
| `org.state`    | State                 | Workspace · state                 | `string`        | Required | Editable    | Blank   | Maharashtra         | Use a supported state or union territory         | Proposed entity    | `org.state`           | Internal       | When the authorized state renders |
| `org.email`    | Clinic email          | Workspace · clinic email          | `string`        | Required | Editable    | Blank   | clinic@example.test | Valid email syntax                               | `profile` metadata | `values.email`        | Contact        | When the authorized state renders |
| `org.timezone` | Organization timezone | Workspace · organization timezone | `string`        | Required | Editable    | Blank   | Asia/Kolkata        | Use a supported IANA identifier                  | Proposed entity    | `org.timezone`        | Internal       | When the authorized state renders |

## User actions

- **Register organization.** Requires `profile.manage`, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `PATCH /organizations/{organizationId}/records/{resource}/{recordId}` contract family for `profile`. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

The current fictional fixture family is `profile`. Proposed reads use `GET /organizations/{organizationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

A new organization grants access only after its initial membership has been established.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Register organization” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “A new organization grants access only after its initial membership has been established”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Register organization”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “A new organization grants access only after its initial membership has been established”.

## Visual reference

![Demo screenshot of Organization registration](../visuals/s-005.png)
