# Invite staff

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-073                                     |
| Screen name           | Invite staff                              |
| Module                | Team and scheduling                       |
| Route or parent       | `/team`                                   |
| Presentation          | Invitation dialog                         |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 4 target sequence                   |

**Baseline.** Generic add dialog creates local staff metadata with no invitation.
**Current demo.** Create staff metadata without invitation delivery.
Token creation and delivery are proposed.

## Business purpose

Create a role-scoped invitation for an intended recipient.

## Access control

Organization admins and clinic managers with `staff.read`. Current metadata writes require `staff.manage`. Proposed staff.manage plus grantable-role checks.

Use the active organization membership. An organization-scoped record is shared across that organization’s permitted locations.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/team` when the parent route or workflow is available. Dismiss the dialog to return to the initiating page and control.

Related screens are [Staff invitation acceptance](../authentication-and-onboarding/s-010-staff-invitation-acceptance.md), [Staff directory](../team-and-scheduling/s-072-staff-directory.md), [Staff profile](../team-and-scheduling/s-074-staff-profile.md).
Related workflow is [Staff Management](../../workflows/STAFF_MANAGEMENT.md).

## UI structure

The heading identifies the current action. The fields appear in the order below with inline validation. A primary action follows the inputs, and a cancel or close control returns to the parent when this is a dialog.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field                    | Label             | Description               | TypeScript type              | Required | Editability | Default        | Example           | Validation                                                    | Source          | Proposed API property    | Classification  | Visibility                        |
| ------------------------ | ----------------- | ------------------------- | ---------------------------- | -------- | ----------- | -------------- | ----------------- | ------------------------------------------------------------- | --------------- | ------------------------ | --------------- | --------------------------------- |
| `staff.invitedEmail`     | Invitee email     | Staff · invitee email     | `string`                     | Required | Editable    | Blank          | demo@example.test | Validate email and verify invitee identity at acceptance      | Proposed entity | `staff.invitedEmail`     | Account contact | When the authorized state renders |
| `staff.role`             | Role              | Staff · role              | `string` demo, `Role` target | Required | Editable    | Blank          | RECEPTIONIST      | Choose an assignable role from allowed enum values            | `team` metadata | `values.role`            | Authorization   | When the authorized state renders |
| `location.id`            | Location ID       | Location · location id    | `string`                     | Required | Read-only   | Existing value | pune-central      | Must belong to selected organization and permitted membership | Proposed entity | `location.id`            | Internal        | When the authorized state renders |
| `staff.invitationStatus` | Invitation status | Staff · invitation status | `string`                     | Required | Read-only   | Existing value | Pending           | Use approved invitation status values                         | Proposed entity | `staff.invitationStatus` | Authorization   | When the authorized state renders |

## User actions

- **Send staff invitation.** Requires `staff.manage`, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `POST /organizations/{organizationId}/records/{resource}` contract family for `team`. The full workflow requires a dedicated approved contract. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.
- **Cancel or close.** Dismiss the interaction and return to the parent. Unsaved edits stay uncommitted.

## Data dependencies

The current fictional fixture family is `team`. Proposed reads use `GET /organizations/{organizationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Empty invitation, validation error, pending send, sent, already invited, forbidden role.

## Business rules

An invitation grants no access before acceptance and must honor assignable roles.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Keep the dialog bounded on desktop. On tablet and mobile allow its content to scroll while retaining access to all fields and actions.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Send staff invitation” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “An invitation grants no access before acceptance and must honor assignable roles”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an administrator chooses an assignable role and valid recipient address, when the dedicated invitation is issued, then it appears as Pending and no membership access is granted yet.
- Given an invitation is revoked or expired, when the intended recipient attempts acceptance, then the workspace remains unavailable until a new invitation is issued.

## Visual reference

The team directory offers metadata creation. Invitation delivery remains proposed.

![Browser reference from Staff directory](../visuals/s-072.png)
