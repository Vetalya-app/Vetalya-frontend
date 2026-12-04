# Verification pending

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-008                                     |
| Screen name           | Verification pending                      |
| Module                | Authentication and onboarding             |
| Route or parent       | `/verification`                           |
| Presentation          | Workflow state                            |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 5 target sequence                   |

**Baseline.** No applicant status view.
**Current demo.** Pending row status.
A dedicated applicant status view is proposed.

## Business purpose

Show the applicant that a submitted verification awaits review.

## Access control

Organization admins, clinic managers and veterinarians with `verification.submit`.

Use the active organization membership. An organization-scoped record is shared across that organization’s permitted locations.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/verification` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Veterinarian professional verification](../authentication-and-onboarding/s-007-veterinarian-professional-verification.md), [Verification rejected](../authentication-and-onboarding/s-009-verification-rejected.md).
Related workflow is [Veterinarian Verification](../../workflows/VETERINARIAN_VERIFICATION.md).

## UI structure

A heading identifies the condition. The body shows any safe diagnostic information and an actionable recovery control.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field                    | Label               | Description                        | TypeScript type | Required | Editability | Default        | Example              | Validation                                                  | Source                  | Proposed API property | Classification | Visibility                        |
| ------------------------ | ------------------- | ---------------------------------- | --------------- | -------- | ----------- | -------------- | -------------------- | ----------------------------------------------------------- | ----------------------- | --------------------- | -------------- | --------------------------------- |
| `vet.verificationStatus` | Verification status | Veterinarian · verification status | `string`        | Required | Read-only   | Existing value | Pending              | Pending, approved or rejected with an authorized transition | `verification` metadata | `values.status`       | Professional   | When the authorized state renders |
| `vet.submittedAt`        | Submitted at        | Veterinarian · submitted at        | `string`        | Required | Read-only   | Existing value | 2026-12-07T04:00:00Z | ISO 8601 instant                                            | Proposed entity         | `vet.submittedAt`     | Professional   | When the authorized state renders |

## User actions

- **Review status.** Requires `verification.submit`, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `GET /organizations/{organizationId}/records/{resource}` contract family for `verification`. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

The current fictional fixture family is `verification`. Proposed reads use `GET /organizations/{organizationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

A pending application does not confer verified status or prescribing privileges.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Review status” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “A pending application does not confer verified status or prescribing privileges”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Review status”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “A pending application does not confer verified status or prescribing privileges”.

## Visual reference

![Demo screenshot of Verification pending](../visuals/s-008.png)
