# Invoice details

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-066                                     |
| Screen name           | Invoice details                           |
| Module                | Billing                                   |
| Route or parent       | `/billing`                                |
| Presentation          | Detail drawer or page                     |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 4 target sequence                   |

**Baseline.** Selecting a row opens a generic metadata editor.
**Current demo.** Review invoice metadata in a record dialog.
Invoice payment history and tax details are proposed.

## Business purpose

Review invoice totals, line items and payments.

## Access control

Organization admins, clinic managers and receptionists with `billing.read`. Current metadata writes require `billing.manage`.

Use the active organization and its selected location. Requests for a different location are out of scope.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/billing` when the parent route or workflow is available. Dismiss the dialog to return to the initiating page and control.

Related screens are [Billing dashboard](../billing/s-064-billing-dashboard.md), [Record payment](../billing/s-067-record-payment.md), [Payment history](../billing/s-068-payment-history.md), [Receipt preview](../billing/s-069-receipt-preview.md).
Related workflow is [Billing Workflow](../../workflows/BILLING_WORKFLOW.md).

## UI structure

The heading identifies the current action. The fields appear in the order below with inline validation. A primary action follows the inputs, and a cancel or close control returns to the parent when this is a dialog.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field               | Label      | Description          | TypeScript type                | Required | Editability | Default        | Example                | Validation                                                   | Source             | Proposed API property | Classification | Visibility                        |
| ------------------- | ---------- | -------------------- | ------------------------------ | -------- | ----------- | -------------- | ---------------------- | ------------------------------------------------------------ | ------------------ | --------------------- | -------------- | --------------------------------- |
| `invoice.id`        | Invoice    | Invoice · invoice    | `string`                       | Required | Read-only   | Existing value | INV-101                | Use an agreed invoice identifier                             | `billing` metadata | `values.invoice`      | Financial      | When the authorized state renders |
| `patient.name`      | Pet        | Patient · pet        | `string`                       | Required | Editable    | Blank          | Bruno                  | Trim whitespace and require a name or select an existing pet | `billing` metadata | `values.patient`      | Patient        | When the authorized state renders |
| `invoice.amount`    | Amount (₹) | Invoice · amount (₹) | `string` demo, `number` target | Required | Editable    | Blank          | 500                    | Use a valid nonnegative INR amount and agreed precision      | `billing` metadata | `values.amount`       | Financial      | When the authorized state renders |
| `invoice.status`    | Status     | Invoice · status     | `string`                       | Required | Editable    | Blank          | Pending                | Use a supported state and eventually derive payment status   | `billing` metadata | `values.status`       | Financial      | When the authorized state renders |
| `invoice.gstin`     | GSTIN      | Invoice · gstin      | `string`                       | Optional | Editable    | Blank          | Fictional registration | Validate GSTIN only when applicable and with approved rules  | Proposed entity    | `invoice.gstin`       | Financial      | When available or applicable      |
| `invoice.lineItems` | Line items | Invoice · line items | `InvoiceLineItem[]`            | Required | Editable    | Blank          | Demo consultation      | Require a positive quantity and validated amount per line    | Proposed entity    | `invoice.lineItems`   | Financial      | When the authorized state renders |

## User actions

- **Review invoice.** Requires `billing.manage`, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `PATCH /organizations/{organizationId}/locations/{locationId}/records/{resource}/{recordId}` contract family for `billing`. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.
- **Cancel or close.** Dismiss the interaction and return to the parent. Unsaved edits stay uncommitted.

## Data dependencies

The current fictional fixture family is `billing`. Proposed reads use `GET /organizations/{organizationId}/locations/{locationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

An invoice's paid status should eventually derive from recorded payment events.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Read-only views open in a native modal drawer anchored to the right on desktop and full width on mobile. Editable records continue to open in the standard record form dialog.

Keep the dialog bounded on desktop. On tablet and mobile allow its content to scroll while retaining access to all fields and actions.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Review invoice” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “An invoice's paid status should eventually derive from recorded payment events”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Review invoice”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “An invoice's paid status should eventually derive from recorded payment events”.

## Visual reference

The list is the entry point for reviewing the current invoice metadata.

![Browser reference from Billing dashboard](../visuals/s-064.png)
