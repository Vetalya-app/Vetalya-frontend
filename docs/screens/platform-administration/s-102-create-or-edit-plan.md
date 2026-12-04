# Create or edit plan

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-102                                     |
| Screen name           | Create or edit plan                       |
| Module                | Platform administration                   |
| Route or parent       | `/admin/plans`                            |
| Presentation          | Record dialog                             |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 5 target sequence                   |

**Baseline.** Generic plan metadata create and edit.
**Current demo.** Plan metadata dialog.

## Business purpose

Maintain draft plan definitions and approved entitlements.

## Access control

Platform administrators with `platform.read`. Current metadata writes require `platform.manage`.

Platform scope. Platform administrators use the platform role without selecting a clinic.

Organization plan access is outside this state. Platform role eligibility or identity proof may still apply.

## Entry and exit points

Enter from `/admin/plans` when the parent route or workflow is available. Dismiss the dialog to return to the initiating page and control.

Related screens are [Subscription plan management](../platform-administration/s-101-subscription-plan-management.md), [Platform audit history](../platform-administration/s-106-platform-audit-history.md).
Related workflow is [Veterinarian Verification](../../workflows/VETERINARIAN_VERIFICATION.md).

## UI structure

The heading identifies the current action. The fields appear in the order below with inline validation. A primary action follows the inputs, and a cancel or close control returns to the parent when this is a dialog.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field                           | Label                       | Description                                | TypeScript type | Required | Editability | Default | Example | Validation                                                     | Source                 | Proposed API property | Classification | Visibility                        |
| ------------------------------- | --------------------------- | ------------------------------------------ | --------------- | -------- | ----------- | ------- | ------- | -------------------------------------------------------------- | ---------------------- | --------------------- | -------------- | --------------------------------- |
| `subscription.plan`             | Plan                        | Subscription · plan                        | `string`        | Required | Editable    | Blank   | Clinic  | Select a known plan from the approved catalog                  | `admin/plans` metadata | `values.plan`         | Commercial     | When the authorized state renders |
| `subscription.examplePrice`     | Illustrative price          | Subscription · illustrative price          | `string`        | Required | Editable    | Blank   | ₹799    | Show as fictional unless pricing is approved                   | `admin/plans` metadata | `values.price`        | Commercial     | When the authorized state renders |
| `subscription.exampleSeats`     | Illustrative seat count     | Subscription · illustrative seat count     | `string`        | Required | Editable    | Blank   | 1       | Use a labeled fictional example unless entitlement is approved | `admin/plans` metadata | `values.seats`        | Commercial     | When the authorized state renders |
| `subscription.exampleLocations` | Illustrative location count | Subscription · illustrative location count | `string`        | Required | Editable    | Blank   | 1       | Use a labeled fictional example unless entitlement is approved | `admin/plans` metadata | `values.locations`    | Commercial     | When the authorized state renders |
| `subscription.status`           | Status                      | Subscription · status                      | `string`        | Required | Editable    | Blank   | Trial   | Use a supported subscription lifecycle state                   | `admin/plans` metadata | `values.status`       | Commercial     | When the authorized state renders |

## User actions

- **Save plan metadata.** Requires `platform.manage`, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `PATCH /platform/records/{resource}/{recordId}` contract family for `admin/plans`. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.
- **Cancel or close.** Dismiss the interaction and return to the parent. Unsaved edits stay uncommitted.

## Data dependencies

The current fictional fixture family is `admin/plans`. Proposed reads use `GET /platform/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

An edit to an active plan should require versioning if the applicable entitlement changes.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Keep the dialog bounded on desktop. On tablet and mobile allow its content to scroll while retaining access to all fields and actions.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Save plan metadata” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “An edit to an active plan should require versioning if the applicable entitlement changes”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Save plan metadata”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “An edit to an active plan should require versioning if the applicable entitlement changes”.

## Visual reference

The plan list is the entry point for plan metadata editing.

![Browser reference from Subscription plan management](../visuals/s-101.png)
