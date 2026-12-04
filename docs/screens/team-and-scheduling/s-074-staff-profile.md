# Staff profile

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-074                                     |
| Screen name           | Staff profile                             |
| Module                | Team and scheduling                       |
| Route or parent       | `/team`                                   |
| Presentation          | Detail drawer                             |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 4 target sequence                   |

**Baseline.** A row opens generic name, role and specialty editing.
**Current demo.** Open a staff metadata record.

## Business purpose

Review membership role, locations and staff status.

## Access control

Organization admins and clinic managers with `staff.read`. Current metadata writes require `staff.manage`.

Use the active organization membership. An organization-scoped record is shared across that organization’s permitted locations.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/team` when the parent route or workflow is available. Dismiss the dialog to return to the initiating page and control.

Related screens are [Doctors directory](../team-and-scheduling/s-071-doctors-directory.md), [Staff directory](../team-and-scheduling/s-072-staff-directory.md), [Role and permission management](../team-and-scheduling/s-075-role-and-permission-management.md), [Doctor availability](../team-and-scheduling/s-076-doctor-availability.md).
Related workflow is [Staff Management](../../workflows/STAFF_MANAGEMENT.md).

## UI structure

The heading identifies the current action. The fields appear in the order below with inline validation. A primary action follows the inputs, and a cancel or close control returns to the parent when this is a dialog.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field             | Label         | Description            | TypeScript type              | Required | Editability | Default        | Example      | Validation                                                    | Source          | Proposed API property | Classification | Visibility                        |
| ----------------- | ------------- | ---------------------- | ---------------------------- | -------- | ----------- | -------------- | ------------ | ------------------------------------------------------------- | --------------- | --------------------- | -------------- | --------------------------------- |
| `staff.name`      | Name          | Staff · name           | `string`                     | Required | Editable    | Blank          | Demo Member  | Trim and require a name                                       | `team` metadata | `values.name`         | Staff          | When the authorized state renders |
| `staff.role`      | Role          | Staff · role           | `string` demo, `Role` target | Required | Editable    | Blank          | RECEPTIONIST | Choose an assignable role from allowed enum values            | `team` metadata | `values.role`         | Authorization  | When the authorized state renders |
| `staff.specialty` | Specialty     | Staff · specialty      | `string`                     | Optional | Editable    | Blank          | Front desk   | Apply applicable specialty rules                              | `team` metadata | `values.specialty`    | Staff          | When available or applicable      |
| `staff.status`    | Member status | Staff · member status  | `string`                     | Required | Editable    | Blank          | Active       | Use an allowed membership state                               | `team` metadata | `values.status`       | Authorization  | When the authorized state renders |
| `location.id`     | Location ID   | Location · location id | `string`                     | Required | Read-only   | Existing value | pune-central | Must belong to selected organization and permitted membership | Proposed entity | `location.id`         | Internal       | When the authorized state renders |

## User actions

- **Review or update membership.** Requires `staff.manage`, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `PATCH /organizations/{organizationId}/records/{resource}/{recordId}` contract family for `team`. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.
- **Cancel or close.** Dismiss the interaction and return to the parent. Unsaved edits stay uncommitted.

## Data dependencies

The current fictional fixture family is `team`. Proposed reads use `GET /organizations/{organizationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Membership changes apply within the organization and remain auditable.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Read-only views open in a native modal drawer anchored to the right on desktop and full width on mobile. Editable records continue to open in the standard record form dialog.

Keep the dialog bounded on desktop. On tablet and mobile allow its content to scroll while retaining access to all fields and actions.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Review or update membership” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Membership changes apply within the organization and remain auditable”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Review or update membership”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Membership changes apply within the organization and remain auditable”.

## Visual reference

Team directory rows open staff metadata.

![Browser reference from Staff directory](../visuals/s-072.png)
