# Veterinarian verification review

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-100                                     |
| Screen name           | Veterinarian verification review          |
| Module                | Platform administration                   |
| Route or parent       | `/admin/veterinarians`                    |
| Presentation          | Review drawer or page                     |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 5 target sequence                   |

**Baseline.** Metadata editor allows status edits without review history.
**Current demo.** A platform status change updates linked applicant metadata and adds a fictional audit event.
The mock captures status change, a fictional platform actor and timestamp. Decision reason and applicant feedback require a dedicated review workflow.

## Business purpose

Decide a verification request with an auditable review reason.

## Access control

Platform administrators with `platform.read`. Current metadata writes require `veterinarian.verify`. Proposed veterinarian.verify plus explicit decision history.

Platform scope. Platform administrators use the platform role without selecting a clinic.

Organization plan access is outside this state. Platform role eligibility or identity proof may still apply.

## Entry and exit points

Enter from `/admin/veterinarians` when the parent route or workflow is available. Dismiss the dialog to return to the initiating page and control.

Related screens are [Verification pending](../authentication-and-onboarding/s-008-verification-pending.md), [Verification rejected](../authentication-and-onboarding/s-009-verification-rejected.md), [Veterinarian verification queue](../platform-administration/s-099-veterinarian-verification-queue.md), [Platform audit history](../platform-administration/s-106-platform-audit-history.md).
Related workflow is [Veterinarian Verification](../../workflows/VETERINARIAN_VERIFICATION.md).

## UI structure

The heading identifies the current action. The fields appear in the order below with inline validation. A primary action follows the inputs, and a cancel or close control returns to the parent when this is a dialog.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field                    | Label               | Description                        | TypeScript type | Required | Editability | Default        | Example                                    | Validation                                                     | Source                         | Proposed API property | Classification | Visibility                        |
| ------------------------ | ------------------- | ---------------------------------- | --------------- | -------- | ----------- | -------------- | ------------------------------------------ | -------------------------------------------------------------- | ------------------------------ | --------------------- | -------------- | --------------------------------- |
| `vet.name`               | Veterinarian        | Veterinarian · veterinarian        | `string`        | Required | Editable    | Blank          | Dr. Mehta                                  | Select a veterinarian in scope for linked records              | `admin/veterinarians` metadata | `values.name`         | Staff          | When the authorized state renders |
| `vet.council`            | Council             | Veterinarian · council             | `string`        | Required | Editable    | Blank          | Maharashtra                                | Require a valid issuing council or explicit review option      | `admin/veterinarians` metadata | `values.council`      | Professional   | When the authorized state renders |
| `vet.registration`       | Registration number | Veterinarian · registration number | `string`        | Required | Editable    | Blank          | DEMO-001                                   | Require a nonempty council-issued number and manual validation | `admin/veterinarians` metadata | `values.registration` | Professional   | When the authorized state renders |
| `vet.verificationStatus` | Verification status | Veterinarian · verification status | `string`        | Required | Editable    | Blank          | Pending                                    | Pending, approved or rejected with an authorized transition    | `admin/veterinarians` metadata | `values.status`       | Professional   | When the authorized state renders |
| `vet.reviewReason`       | Review reason       | Veterinarian · review reason       | `string`        | Optional | Editable    | Blank          | Registration details require clarification | Require a reason when rejecting or when policy requires it     | Proposed entity                | `vet.reviewReason`    | Professional   | When available or applicable      |
| `vet.reviewedAt`         | Reviewed at         | Veterinarian · reviewed at         | `string`        | Optional | Read-only   | Existing value | 2026-12-07T06:00:00Z                       | ISO 8601 instant after a decision                              | Proposed entity                | `vet.reviewedAt`      | Professional   | When available or applicable      |

## User actions

- **Record verification decision.** Requires `veterinarian.verify`, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `PATCH /platform/records/{resource}/{recordId}` contract family for `admin/veterinarians`. The full workflow requires a dedicated approved contract. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.
- **Cancel or close.** Dismiss the interaction and return to the parent. Unsaved edits stay uncommitted.

## Data dependencies

The current fictional fixture family is `admin/veterinarians`. Proposed reads use `GET /platform/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. A mock status transition refreshes the platform approvals, applicant submissions and platform audit lists. Linked applicant rows use the same opaque record ID. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Pending, approved, rejected, conflicting decision, forbidden.

## Business rules

Approval or rejection requires an identifiable reviewer, timestamp and review history.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Read-only views open in a native modal drawer anchored to the right on desktop and full width on mobile. Editable records continue to open in the standard record form dialog.

Keep the dialog bounded on desktop. On tablet and mobile allow its content to scroll while retaining access to all fields and actions.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Record verification decision” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Approval or rejection requires an identifiable reviewer, timestamp and review history”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given a submitted registration is Pending, when a platform admin saves Approved, then the matching submission status updates and an audit row records that transition.
- Given a clinic role uses the platform route, when the page renders, then the review table and controls are replaced by access-denied feedback.

## Visual reference

![Demo screenshot of Veterinarian verification review](../visuals/s-100.png)
