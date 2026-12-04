# Service unavailable

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-111                                     |
| Screen name           | Service unavailable                       |
| Module                | Common system screens                     |
| Route or parent       | Affected workspace or platform route      |
| Presentation          | Inline service error state                |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo foundation               |
| Release phase         | Phase 1 target sequence                   |

**Baseline.** No application service or retry state.
**Current demo.** Retryable data-service read failure.

## Business purpose

Explain a failed dependency and offer a safe retry.

## Access control

The user first reaches a route under that route’s role, organization and location permissions. The failed resource is hidden while the service error displays.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

A failed read can show this state on `/appointments`, `/patients` and other scoped record pages. Use **Try again** to refetch the same query, or use the workspace navigation to leave the page.

Related screens are [Clinic overview](../dashboard/s-013-clinic-overview.md), [Unexpected error](../common-system-screens/s-113-unexpected-error.md).

## UI structure

The alert displays Service unavailable, a service message, its reference ID when present and the Try again button when a retryable read is supplied.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field                  | Label        | Description           | TypeScript type | Required | Editability | Default        | Example          | Validation                                        | Source                    | Proposed API property  | Classification | Visibility                        |
| ---------------------- | ------------ | --------------------- | --------------- | -------- | ----------- | -------------- | ---------------- | ------------------------------------------------- | ------------------------- | ---------------------- | -------------- | --------------------------------- |
| `system.message`       | Message      | System · message      | `string`        | Required | Read-only   | Existing value | Access denied    | Use safe user-facing copy without private details | Route or service feedback | `system.message`       | Public         | When the authorized state renders |
| `system.correlationId` | Reference ID | System · reference id | `string`        | Optional | Read-only   | Existing value | demo-request-001 | Display only if supplied by the service           | Route or service feedback | `system.correlationId` | Support        | When available or applicable      |

## User actions

- **Retry a safe read.** Requires `appointment.read`, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `GET /organizations/{organizationId}/locations/{locationId}/records/{resource}` contract family for `appointments`. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

The current fictional fixture family is `appointments`. Proposed reads use `GET /organizations/{organizationId}/locations/{locationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Loading, failure, retrying, restored, persistent failure.

## Business rules

A failed read preserves context and can be retried without issuing a second mutation.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Retry a safe read” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “A failed read preserves context and can be retried without issuing a second mutation”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given the Server error mock scenario, when a list read fails, then Service unavailable shows a reference and a Try again action.
- Given a normal success scenario after failure, when the scoped table reloads, then result rows display without replaying a mutation.

## Visual reference

![Demo screenshot of Service unavailable](../visuals/s-111.png)
