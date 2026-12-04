# Role and permission management

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-075                                     |
| Screen name           | Role and permission management            |
| Module                | Team and scheduling                       |
| Route or parent       | `/team`                                   |
| Presentation          | Membership settings section               |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 4 target sequence                   |

**Baseline.** Editable role name with no permission model.
**Current demo.** Descriptive role metadata.
Viewer permissions derive from the role matrix in code.

## Business purpose

Assign approved access bundles to eligible staff.

## Access control

Organization admins and clinic managers with `staff.read`. Current metadata writes require `staff.manage`. Proposed staff.manage plus role escalation checks.

Use the active organization membership. An organization-scoped record is shared across that organization’s permitted locations.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/team` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Staff directory](../team-and-scheduling/s-072-staff-directory.md), [Staff profile](../team-and-scheduling/s-074-staff-profile.md), [Clinic audit history](../clinic-administration/s-088-clinic-audit-history.md).
Related workflow is [Staff Management](../../workflows/STAFF_MANAGEMENT.md).

## UI structure

The heading identifies the selected workspace or task. Group related fields, then provide a clearly labeled action.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field               | Label       | Description            | TypeScript type              | Required | Editability | Default        | Example          | Validation                                                    | Source          | Proposed API property | Classification | Visibility                        |
| ------------------- | ----------- | ---------------------- | ---------------------------- | -------- | ----------- | -------------- | ---------------- | ------------------------------------------------------------- | --------------- | --------------------- | -------------- | --------------------------------- |
| `staff.name`        | Name        | Staff · name           | `string`                     | Required | Editable    | Blank          | Demo Member      | Trim and require a name                                       | `team` metadata | `values.name`         | Staff          | When the authorized state renders |
| `staff.role`        | Role        | Staff · role           | `string` demo, `Role` target | Required | Editable    | Blank          | RECEPTIONIST     | Choose an assignable role from allowed enum values            | `team` metadata | `values.role`         | Authorization  | When the authorized state renders |
| `staff.permissions` | Permissions | Staff · permissions    | `Permission[]`               | Required | Editable    | Blank          | appointment.read | Derive approved permissions from role assignment              | Proposed entity | `staff.permissions`   | Authorization  | When the authorized state renders |
| `location.id`       | Location ID | Location · location id | `string`                     | Required | Read-only   | Existing value | pune-central     | Must belong to selected organization and permitted membership | Proposed entity | `location.id`         | Internal       | When the authorized state renders |

## User actions

- **Save allowed role assignment.** Requires `staff.manage`, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `PATCH /organizations/{organizationId}/records/{resource}/{recordId}` contract family for `team`. The full workflow requires a dedicated approved contract. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

The current fictional fixture family is `team`. Proposed reads use `GET /organizations/{organizationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

A user cannot grant permissions beyond their approved administrative authority.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Save allowed role assignment” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “A user cannot grant permissions beyond their approved administrative authority”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Save allowed role assignment”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “A user cannot grant permissions beyond their approved administrative authority”.

## Visual reference

Role labels appear in the staff directory. Permission assignment remains proposed.

![Browser reference from Staff directory](../visuals/s-072.png)
