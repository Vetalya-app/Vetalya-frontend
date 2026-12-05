# Pet profile

## Screen identification

| Field                 | Value                   |
| --------------------- | ----------------------- |
| Screen ID             | S-032                   |
| Screen name           | Pet profile             |
| Module                | Pet management          |
| Route or parent       | `/pets/[petId]`         |
| Presentation          | Workspace page          |
| Implementation file   | `src/features/pets`     |
| Implementation status | Implemented demo subset |
| Release phase         | Phase 2 target sequence |

**Baseline.** Editor exposes row metadata only.
**Current demo.** The chart shows Pet identity, a visit overview, searchable history and linked prescription metadata. It opens shared booking and draft forms for eligible mock users.

## Business purpose

Review Pet identity, the Pet parent contact and permitted visit history. Start existing booking and draft workflows with the verified Pet selected.

## Access control

Organization admins, clinic managers, veterinarians, receptionists and veterinary assistants with `patient.read`.

Use the active organization membership. Pet identity is shared across that organization's permitted locations. Appointments, consultations, prescriptions and invoices require each resource's existing read grant in the active location.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Choose a Pet name from `/pets` or **Open Pet** from a linked appointment or consultation. Open bookmarked chart URLs after signing in and selecting a permitted workspace. Return to the directory or initiating view using the chart's navigation.

Related screens are [Edit pet details](../pet-management/s-031-edit-pet-details.md), [Medical history](../pet-management/s-033-medical-history.md), [Vaccination history](../pet-management/s-034-vaccination-history.md), [Allergy and health-alert management](../pet-management/s-035-allergy-and-health-alert-management.md), [Document history](../pet-management/s-036-document-history.md), [Caregiver management](../pet-management/s-037-caregiver-management.md).
Related workflows are [Pet chart](../../workflows/PET_CHART.md) and [Pet registration](../../workflows/PET_REGISTRATION.md).

## UI structure

The header identifies the Pet and offers the eligible actions. **Overview** shows the available last visit, upcoming appointment and recent prescriptions. **History** groups authorized appointments, consultations, prescriptions and invoices where links exist. **Prescriptions** provides direct access to the Pet's draft and issued metadata.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field              | Label           | Description           | TypeScript type | Required | Editability | Default        | Example         | Validation                                                                | Source          | Proposed API property | Classification   | Visibility                        |
| ------------------ | --------------- | --------------------- | --------------- | -------- | ----------- | -------------- | --------------- | ------------------------------------------------------------------------- | --------------- | --------------------- | ---------------- | --------------------------------- |
| `pet.name`         | Pet             | Pet · pet             | `string`        | Required | Read-only   | Existing value | Bruno           | Trim whitespace and require a name or select an existing pet              | `pets` metadata | `values.pet`          | Pet              | When the authorized state renders |
| `pet.speciesBreed` | Species / breed | Pet · species / breed | `string`        | Required | Read-only   | Existing value | Dog / Labrador  | Use approved species options when available                               | `pets` metadata | `values.speciesBreed` | Pet              | When the authorized state renders |
| `petParent.name`   | Pet parent      | Pet parent name       | `string`        | Required | Read-only   | Existing value | Aarav Sharma    | Trim and require a contact name                                           | `pets` metadata | `values.caregiver`    | Personal         | When the authorized state renders |
| `petParent.phone`  | Phone           | Pet parent phone      | `string`        | Optional | Read-only   | Existing value | +1 202 555 0142 | Accept usable international or Indian format and normalize when supported | `pets` metadata | `values.phone`        | Personal contact | When available or applicable      |
| `pet.status`       | Pet status      | Pet · pet status      | `string`        | Required | Read-only   | Existing value | Active          | Use an allowed pet status                                                 | `pets` metadata | `values.status`       | Pet              | When the authorized state renders |

## User actions

- **Review Pet profile.** Requires `patient.read` in the active organization. Choose a section or open a related record. The record service uses the preview wire resource `patients` to resolve Pet identity.
- **Book appointment**, **Start consultation** and **Add prescription**. The demo opens the shared form with the Pet fixed. Each action requires the existing resource create grant and a writable workspace.
- **Continue consultation.** Reopen an eligible linked draft in the active location with the resource update grant.

## Data dependencies

The current fictional fixture family is `pets`. The record service maps it to the preview wire resource documented in the [Pet record compatibility contract](../../api/REQUEST_RESPONSE_CONTRACTS.md#pet-record-compatibility). Reads take optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Chart data uses the existing record query families, scoped to the workspace and Pet. Eligible writes invalidate resource queries and refresh dependent views. See the [chart data contract](../../api/REQUEST_RESPONSE_CONTRACTS.md#pet-chart-data).

## Screen states

Loading, populated, unavailable Pet, empty related history, recoverable service error and restricted. Expired subscriptions retain permitted reads. The mock chart's writable forms report validation, submission failure and success.

## Business rules

Related records must refer to the selected Pet's stable identity and respect viewer permissions. Pet parent display details remain separate from verified recipient authority.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

The chart retains Pet identity above the selected section. Summary and history cards stack on narrow screens. The standard record dialogs and drawers provide scrollable details and actions.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- Open a linked Pet from today's schedule, review a previous visit and save a prescription draft.
- Refresh the chart and reopen the saved draft through the chart and the prescription directory.
- Verify that two Pets with the same name show their own histories and that legacy name-only records remain available in the directory.
- Switch location or organization and verify that the chart displays only data scoped to that selection. Verify read-only subscription behavior and keyboard use on a narrow viewport.

## Acceptance criteria

- An authorized viewer can bookmark and reopen a chart in the selected workspace and see the permitted record groups.
- A missing or out-of-scope Pet opens a recovery state. A permitted Pet with empty history still opens its overview.

## Visual reference

The existing demographic editor remains available from the directory.

![Browser reference from Edit pet details](../visuals/s-031.png)
