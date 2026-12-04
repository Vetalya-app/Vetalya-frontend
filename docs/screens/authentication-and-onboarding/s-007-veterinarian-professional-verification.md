# Veterinarian professional verification

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-007                                     |
| Screen name           | Veterinarian professional verification    |
| Module                | Authentication and onboarding             |
| Route or parent       | `/verification`                           |
| Presentation          | Form page                                 |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 5 target sequence                   |

**Baseline.** Credential labels and a toast with no stored submission.
**Current demo.** Fictional application metadata and list.
The mock creates a linked platform review row. Detailed applicant feedback is proposed.

## Business purpose

Submit professional registration information for manual review.

## Access control

Organization admins, clinic managers and veterinarians with `verification.submit`. Current metadata writes require `verification.submit`.

Use the active organization membership. An organization-scoped record is shared across that organization’s permitted locations.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/verification` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Verification pending](../authentication-and-onboarding/s-008-verification-pending.md), [Verification rejected](../authentication-and-onboarding/s-009-verification-rejected.md), [Veterinarian verification review](../platform-administration/s-100-veterinarian-verification-review.md).
Related workflow is [Veterinarian Verification](../../workflows/VETERINARIAN_VERIFICATION.md).

## UI structure

A page heading precedes search, status filter and sortable table columns. Rows display status badges. Open and add controls depend on permission. Pagination controls move between result slices.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field               | Label               | Description                        | TypeScript type | Required | Editability | Default | Example                     | Validation                                                     | Source                  | Proposed API property  | Classification | Visibility                        |
| ------------------- | ------------------- | ---------------------------------- | --------------- | -------- | ----------- | ------- | --------------------------- | -------------------------------------------------------------- | ----------------------- | ---------------------- | -------------- | --------------------------------- |
| `vet.name`          | Veterinarian        | Veterinarian · veterinarian        | `string`        | Required | Editable    | Blank   | Dr. Mehta                   | Select a veterinarian in scope for linked records              | `verification` metadata | `values.name`          | Staff          | When the authorized state renders |
| `vet.council`       | Council             | Veterinarian · council             | `string`        | Required | Editable    | Blank   | Maharashtra                 | Require a valid issuing council or explicit review option      | `verification` metadata | `values.council`       | Professional   | When the authorized state renders |
| `vet.registration`  | Registration number | Veterinarian · registration number | `string`        | Required | Editable    | Blank   | DEMO-001                    | Require a nonempty council-issued number and manual validation | `verification` metadata | `values.registration`  | Professional   | When the authorized state renders |
| `vet.qualification` | Qualification       | Veterinarian · qualification       | `string`        | Required | Editable    | Blank   | Fictional veterinary degree | Require the applicant-supplied qualification                   | `verification` metadata | `values.qualification` | Professional   | When the authorized state renders |
| `search`            | Search records      | Search term                        | `string`        | Optional | Editable    | Empty   | Bruno                       | Treat input as plain text                                      | List control            | `search`               | User input     | Table toolbar                     |
| `status`            | Filter status       | Exact list status                  | `string`        | Optional | Editable    | All     | Active                      | Use returned choices                                           | List control            | `status`               | Internal       | Table toolbar                     |
| `page`              | Page                | Result window                      | `number`        | Required | Editable    | 1       | 2                           | Use positive page in result range                              | Pagination              | `page`                 | Internal       | Multi-page result                 |

## User actions

- **Submit credentials.** Requires `verification.submit`, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `POST /organizations/{organizationId}/records/{resource}` contract family for `verification`. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.
- **Search and filter.** Use the list read permission. Changing search or status changes the result set and returns to page one. A safe failed read can be retried.
- **Sort and paginate.** Use the column heading or page control. The query updates the result window without modifying records.

## Data dependencies

The current fictional fixture family is `verification`. Proposed reads use `GET /organizations/{organizationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. A new mock submission also creates a matching pending row in the platform review queue. The mutation refreshes verification, platform approvals and audit queries. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Unsubmitted, invalid, pending, approved, rejected, service failure.

## Business rules

A professional registration record requires manual review and an attributable outcome.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

On desktop show the complete table and its controls. On tablet keep filters accessible. On mobile allow the wide table to scroll horizontally and keep row actions reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Submit credentials” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “A professional registration record requires manual review and an attributable outcome”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an organization admin supplies name, council, registration and qualification, when they save, then a Pending submission appears and the platform queue contains the same registration.
- Given an empty registration field, when the applicant tries to save, then a field-level message appears and no review row is created.

## Visual reference

![Demo screenshot of Veterinarian professional verification](../visuals/s-007.png)
