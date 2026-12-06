# Pet directory

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-029                                     |
| Screen name           | Pet directory                             |
| Module                | Pet management                            |
| Route or parent       | `/pets`                                   |
| Presentation          | List page                                 |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 2 target sequence                   |

**Baseline.** Searchable pet metadata with generic add and edit.
**Current demo.** The **Pets** directory at `/pets` displays pet names, species or breeds, pet parent contact and status. A Pet name opens its chart.

## Business purpose

Find an existing pet and avoid duplicate registration.

## Access control

Organization admins, clinic managers, veterinarians, receptionists and veterinary assistants with `patient.read`.

Use the active organization membership. An organization-scoped record is shared across that organization’s permitted locations.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Open **Pets** in the workspace navigation or visit `/pets`. Older `/patients` bookmarks open the same directory through the redirect. Sign in and select a permitted workspace when prompted. See the [routing compatibility rules](../../architecture/ROUTING_ARCHITECTURE.md#demo-navigation-and-route-protection).

Related screens are [Register new pet](../pet-management/s-030-register-new-pet.md), [Edit pet details](../pet-management/s-031-edit-pet-details.md), [Pet profile](../pet-management/s-032-pet-profile.md).
Related workflow is [Pet Registration](../../workflows/PET_REGISTRATION.md).

## UI structure

A page heading precedes search, status filter and sortable table columns. Rows display status badges. Open and add controls depend on permission. Pagination controls move between result slices.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field              | Label           | Description           | TypeScript type | Required | Editability | Default        | Example         | Validation                                                                | Source          | Proposed API property | Classification   | Visibility                        |
| ------------------ | --------------- | --------------------- | --------------- | -------- | ----------- | -------------- | --------------- | ------------------------------------------------------------------------- | --------------- | --------------------- | ---------------- | --------------------------------- |
| `pet.name`         | Pet             | Pet · pet             | `string`        | Required | Read-only   | Existing value | Bruno           | Trim whitespace and require a name or select an existing pet              | `pets` metadata | `values.pet`          | Pet              | When the authorized state renders |
| `pet.speciesBreed` | Species / breed | Pet · species / breed | `string`        | Required | Read-only   | Existing value | Dog / Labrador  | Use approved species options when available                               | `pets` metadata | `values.speciesBreed` | Pet              | When the authorized state renders |
| `petParent.name`   | Pet parent      | Pet parent name       | `string`        | Required | Read-only   | Existing value | Aarav Sharma    | Trim and require a contact name                                           | `pets` metadata | `values.caregiver`    | Personal         | When the authorized state renders |
| `petParent.phone`  | Phone           | Pet parent phone      | `string`        | Optional | Read-only   | Existing value | +1 202 555 0142 | Accept usable international or Indian format and normalize when supported | `pets` metadata | `values.phone`        | Personal contact | When available or applicable      |
| `pet.status`       | Pet status      | Pet · pet status      | `string`        | Required | Read-only   | Existing value | Active          | Use an allowed pet status                                                 | `pets` metadata | `values.status`       | Pet              | When the authorized state renders |
| `search`           | Search records  | Search term           | `string`        | Optional | Editable    | Empty          | Bruno           | Treat input as plain text                                                 | List control    | `search`              | User input       | Table toolbar                     |
| `status`           | Filter status   | Exact list status     | `string`        | Optional | Editable    | All            | Active          | Use returned choices                                                      | List control    | `status`              | Internal         | Table toolbar                     |
| `page`             | Page            | Result window         | `number`        | Required | Editable    | 1              | 2               | Use positive page in result range                                         | Pagination      | `page`                | Internal         | Multi-page result                 |

## User actions

- **Find or open a pet.** Requires `patient.read` in the active organization. Choose the Pet's name to open its [chart](s-032-pet-profile.md) using the saved record ID. Use the row action to open the existing metadata form. The record service uses the preview wire resource `patients` for both actions.
- **Search and filter.** Use the list read permission. Changing search or status changes the result set and returns to page one. A safe failed read can be retried.
- **Sort and paginate.** Use the column heading or page control. The query updates the result window without modifying records.

## Data dependencies

The current fictional fixture family is `pets`. The record service maps it to the preview wire resource documented in the [Pet record compatibility contract](../../api/REQUEST_RESPONSE_CONTRACTS.md#pet-record-compatibility). Reads take optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Search only records within the permitted workspace and keep registration available to allowed roles.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

On desktop show the complete table and its controls. On tablet keep filters accessible. On mobile allow the wide table to scroll horizontally and keep row actions reachable.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Find or open a pet” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Search only records within the permitted workspace and keep registration available to allowed roles”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an organization-scoped pet exists, when the user changes location in that organization, then the pet remains in the pet directory.
- Given another organization owns a similarly named pet, when the user searches, then only this organization’s rows can appear.
- Given a saved `/patients` bookmark, when an authorized user follows it and completes sign-in if needed, then `/pets` opens with the bookmark’s query string.

## Visual reference

![Demo screenshot of Pet directory](../visuals/s-029.png)

![Mobile demo screenshot of Pet directory](../visuals/s-029-mobile.png)

![Tablet demo screenshot of Pet directory](../visuals/s-029-tablet.png)

## View, filters and Pet navigation

Click the Pet name in **Table** or **Cards** to open its chart. Species is derived from the stored species portion of Species / breed. Species and status support multiple selections. Returning from the chart restores the view, search, filters, sort and page.
