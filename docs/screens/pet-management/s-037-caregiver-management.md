# Caregiver management

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-037                                     |
| Screen name           | Caregiver management                      |
| Module                | Pet management                            |
| Route or parent       | `/caregivers`                             |
| Presentation          | List page and pet tab                     |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 2 target sequence                   |

**Baseline.** Caregiver names and contacts appear as row text with no authorization model.
**Current demo.** The **Pet parent** and **Phone** fields appear in the record dialog at `/pets`. Caregiver management and explicit authorization are proposed.
A linked authorization directory is proposed.

## Business purpose

Maintain the relationship between a caregiver and a pet.

## Access control

Organization admins, clinic managers, veterinarians, receptionists and veterinary assistants with `patient.read`.

Use the active organization membership. An organization-scoped record is shared across that organization’s permitted locations.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/caregivers` when the parent route or workflow is available. Use parent navigation or the available recovery action.

Related screens are [Pet profile](../pet-management/s-032-pet-profile.md), [Add authorized caregiver](../pet-management/s-038-add-authorized-caregiver.md), [Caregiver document release](../prescription-management/s-058-caregiver-document-release.md).
Related workflow is [Pet Registration](../../workflows/PET_REGISTRATION.md).

## UI structure

The parent title remains visible and the active tab is named. The content area shows the selected scoped fields, its action and feedback.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field                    | Label                 | Description                       | TypeScript type | Required | Editability | Default        | Example              | Validation                                                                | Source          | Proposed API property    | Classification   | Visibility                        |
| ------------------------ | --------------------- | --------------------------------- | --------------- | -------- | ----------- | -------------- | -------------------- | ------------------------------------------------------------------------- | --------------- | ------------------------ | ---------------- | --------------------------------- |
| `pet.name`               | Pet                   | Pet · pet                         | `string`        | Required | Read-only   | Existing value | Bruno                | Trim whitespace and require a name or select an existing pet              | `pets` metadata | `values.pet`             | Pet              | When the authorized state renders |
| `petParent.name`         | Pet parent            | Pet parent name                   | `string`        | Required | Read-only   | Existing value | Aarav Sharma         | Trim and require a contact name                                           | `pets` metadata | `values.caregiver`       | Personal         | When the authorized state renders |
| `petParent.phone`        | Phone                 | Pet parent phone                  | `string`        | Optional | Read-only   | Existing value | +1 202 555 0142      | Accept usable international or Indian format and normalize when supported | `pets` metadata | `values.phone`           | Personal contact | When available or applicable      |
| `caregiver.relationship` | Relationship          | Caregiver · relationship          | `string`        | Optional | Read-only   | Existing value | Authorized caregiver | Use the approved relationship taxonomy                                    | Proposed entity | `caregiver.relationship` | Personal         | When available or applicable      |
| `caregiver.authorized`   | Release authorization | Caregiver · release authorization | `boolean`       | Required | Read-only   | Existing value | true                 | Require explicit grant and verification under clinic policy               | Proposed entity | `caregiver.authorized`   | Authorization    | When the authorized state renders |

## User actions

- **Review caregivers.** Requires `patient.read`, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The record service uses the preview wire resource `patients` for this action. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.

## Data dependencies

The current fictional fixture family is `pets`. The record service maps it to the preview wire resource documented in the [Pet record compatibility contract](../../api/REQUEST_RESPONSE_CONTRACTS.md#pet-record-compatibility). Reads take optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Caregiver details and release authority must be represented separately.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Group related content on desktop and allow controls and summaries to stack on tablet and mobile. Keep the primary action reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Review caregivers” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Caregiver details and release authority must be represented separately”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Review caregivers”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Caregiver details and release authority must be represented separately”.

## Visual reference

The record dialog shows the **Pet parent** and **Phone** fields.

![Browser reference from Edit pet details](../visuals/s-031.png)
