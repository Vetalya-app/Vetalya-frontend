# Clinic setup

## Screen identification

| Field                 | Value                                      |
| --------------------- | ------------------------------------------ |
| Screen ID             | S-006                                      |
| Screen name           | Clinic setup                               |
| Module                | Authentication and onboarding              |
| Route or parent       | `/onboarding`                              |
| Presentation          | Form step                                  |
| Implementation file   | `src/features/settings/profile-screen.tsx` |
| Implementation status | Implemented demo subset                    |
| Release phase         | Phase 1 target sequence                    |

**Baseline.** The shared settings fields appear in onboarding.
**Current demo.** Clinic profile form under the onboarding path.
Structured address and clinic creation are proposed.

## Business purpose

Capture the initial clinic location and operating information.

## Access control

Organization admins and clinic managers with `profile.read`. Current metadata writes require `profile.manage`.

Use the active organization membership. An organization-scoped record is shared across that organization’s permitted locations.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/onboarding` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Organization registration](../authentication-and-onboarding/s-005-organization-registration.md), [Veterinarian professional verification](../authentication-and-onboarding/s-007-veterinarian-professional-verification.md), [Location selection](../authentication-and-onboarding/s-012-location-selection.md).
Related workflow is [Organization Onboarding](../../workflows/ORGANIZATION_ONBOARDING.md).

## UI structure

The heading identifies the current action. The fields appear in the order below with inline validation. A primary action follows the inputs, and a cancel or close control returns to the parent when this is a dialog.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field                 | Label             | Description                   | TypeScript type | Required | Editability | Default | Example             | Validation                                                          | Source             | Proposed API property | Classification | Visibility                        |
| --------------------- | ----------------- | ----------------------------- | --------------- | -------- | ----------- | ------- | ------------------- | ------------------------------------------------------------------- | ------------------ | --------------------- | -------------- | --------------------------------- |
| `org.name`            | Organization name | Workspace · organization name | `string`        | Required | Editable    | Blank   | Green Paws Clinic   | Trim whitespace and require a nonempty name                         | `profile` metadata | `values.name`         | Internal       | When the authorized state renders |
| `org.city`            | City              | Workspace · city              | `string`        | Required | Editable    | Blank   | Pune                | Use the selected Indian locality where supported                    | `profile` metadata | `values.city`         | Internal       | When the authorized state renders |
| `org.email`           | Clinic email      | Workspace · clinic email      | `string`        | Required | Editable    | Blank   | clinic@example.test | Valid email syntax                                                  | `profile` metadata | `values.email`        | Contact        | When the authorized state renders |
| `org.hours`           | Clinic hours      | Workspace · clinic hours      | `string`        | Required | Editable    | Blank   | 09:00–18:00         | Hours should reflect the clinic's local schedule                    | `profile` metadata | `values.hours`        | Internal       | When the authorized state renders |
| `location.name`       | Clinic name       | Location · clinic name        | `string`        | Required | Editable    | Blank   | Pune Central        | Trim whitespace and require a nonempty name                         | Proposed entity    | `location.name`       | Internal       | When the authorized state renders |
| `location.address`    | Street address    | Location · street address     | `string`        | Required | Editable    | Blank   | Demo Road           | Require an address for a physical clinic                            | Proposed entity    | `location.address`    | Location       | When the authorized state renders |
| `location.city`       | City              | Location · city               | `string`        | Required | Editable    | Blank   | Pune                | Use a valid city for the state where supported                      | Proposed entity    | `location.city`       | Location       | When the authorized state renders |
| `location.state`      | State             | Location · state              | `string`        | Required | Editable    | Blank   | Maharashtra         | Choose a supported state or union territory                         | Proposed entity    | `location.state`      | Location       | When the authorized state renders |
| `location.postalCode` | PIN code          | Location · pin code           | `string`        | Required | Editable    | Blank   | 411001              | Validate Indian PIN syntax for Indian addresses                     | Proposed entity    | `location.postalCode` | Location       | When the authorized state renders |
| `location.phone`      | Clinic phone      | Location · clinic phone       | `string`        | Optional | Editable    | Blank   | +1 202 555 0142     | Accept Indian and international input and normalize where supported | Proposed entity    | `location.phone`      | Contact        | When available or applicable      |
| `location.timezone`   | Timezone          | Location · timezone           | `string`        | Required | Editable    | Blank   | Asia/Kolkata        | Select a supported IANA timezone                                    | Proposed entity    | `location.timezone`   | Location       | When the authorized state renders |
| `location.hours`      | Operating hours   | Location · operating hours    | `string`        | Required | Editable    | Blank   | 09:00–18:00         | End after start in the intended local day or indicate overnight     | Proposed entity    | `location.hours`      | Location       | When the authorized state renders |

## User actions

- **Save initial clinic.** Requires `profile.manage`, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `PATCH /organizations/{organizationId}/records/{resource}/{recordId}` contract family for `profile`. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

The current fictional fixture family is `profile`. Proposed reads use `GET /organizations/{organizationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

A location belongs to one organization and starts with an explicit timezone.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Save initial clinic” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “A location belongs to one organization and starts with an explicit timezone”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Save initial clinic”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “A location belongs to one organization and starts with an explicit timezone”.

## Visual reference

The existing clinic setup uses the same onboarding profile form.

![Browser reference from Organization registration](../visuals/s-005.png)
