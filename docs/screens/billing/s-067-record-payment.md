# Record payment

## Screen identification

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Screen ID             | S-067                                     |
| Screen name           | Record payment                            |
| Module                | Billing                                   |
| Route or parent       | `/billing`                                |
| Presentation          | Payment dialog                            |
| Implementation file   | `src/features/records/records-screen.tsx` |
| Implementation status | Implemented demo subset                   |
| Release phase         | Phase 4 target sequence                   |

**Baseline.** Paid can be entered as status text with no payment record.
**Current demo.** Paid is an invoice metadata status.
Recording a payment event requires a dedicated workflow.

## Business purpose

Record a payment and its method, reference and time.

## Access control

Organization admins, clinic managers and receptionists with `billing.read`. Current metadata writes require `billing.manage`. Proposed billing.manage and validation of the invoice balances.

Use the active organization and its selected location. Requests for a different location are out of scope.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/billing` when the parent route or workflow is available. Dismiss the dialog to return to the initiating page and control.

Related screens are [Invoice details](../billing/s-066-invoice-details.md), [Payment history](../billing/s-068-payment-history.md), [Receipt preview](../billing/s-069-receipt-preview.md).
Related workflow is [Billing Workflow](../../workflows/BILLING_WORKFLOW.md).

## UI structure

The heading identifies the current action. The fields appear in the order below with inline validation. A primary action follows the inputs, and a cancel or close control returns to the parent when this is a dialog.

## Field-level data dictionary

Current metadata uses string values in the record service. Fields marked proposed describe the expected target model. Defaults apply to new records and existing records prefill saved values.

| Field                | Label             | Description                 | TypeScript type | Required | Editability | Default        | Example              | Validation                                                             | Source             | Proposed API property | Classification | Visibility                        |
| -------------------- | ----------------- | --------------------------- | --------------- | -------- | ----------- | -------------- | -------------------- | ---------------------------------------------------------------------- | ------------------ | --------------------- | -------------- | --------------------------------- |
| `invoice.id`         | Invoice           | Invoice · invoice           | `string`        | Required | Read-only   | Existing value | INV-101              | Use an agreed invoice identifier                                       | `billing` metadata | `values.invoice`      | Financial      | When the authorized state renders |
| `payment.amount`     | Payment amount    | Payment · payment amount    | `number`        | Required | Editable    | Blank          | 500                  | Require positive INR amount and enforce agreed remaining-balance rules | Proposed entity    | `payment.amount`      | Financial      | When the authorized state renders |
| `payment.method`     | Payment method    | Payment · payment method    | `string`        | Required | Editable    | Blank          | Cash                 | Use an approved payment method                                         | Proposed entity    | `payment.method`      | Financial      | When the authorized state renders |
| `payment.reference`  | Payment reference | Payment · payment reference | `string`        | Optional | Editable    | Blank          | PAY-DEMO-01          | Validate references per method and duplicate contract                  | Proposed entity    | `payment.reference`   | Financial      | When available or applicable      |
| `payment.recordedAt` | Recorded at       | Payment · recorded at       | `string`        | Required | Read-only   | Existing value | 2026-12-07T06:00:00Z | ISO 8601 instant                                                       | Proposed entity    | `payment.recordedAt`  | Financial      | When the authorized state renders |

## User actions

- **Record payment event.** Requires `billing.manage`, the eligible state and correct scope described above. Check input and report validation before submission. Use the labeled control to trigger the action. The demonstrated metadata uses the proposed `PATCH /organizations/{organizationId}/locations/{locationId}/records/{resource}/{recordId}` contract family for `billing`. The full workflow requires a dedicated approved contract. On success, refresh the active list and return to the parent context as applicable. On failure, retain current context and report recoverable validation or service feedback.
- **Cancel or close.** Dismiss the interaction and return to the parent. Unsaved edits stay uncommitted.

## Data dependencies

The current fictional fixture family is `billing`. Proposed reads use `GET /organizations/{organizationId}/locations/{locationId}/records/{resource}` with the resource and optional page, page size, search, status, sortField and sortDirection. The response contains a page of stable record IDs, revisions and field values plus totals and statuses.

Query keys contain the resource, tenant, location for location-scoped records, role, mock scenario and list options. Eligible writes invalidate queries for the resource and refresh dependent views. The [API endpoint inventory](../../api/API_ENDPOINT_INVENTORY.md) describes the proposed transport.

## Screen states

No payment, invalid amount, pending write, success, duplicate or conflict, read-only.

## Business rules

Associate the payment with the invoice and reject duplicate references or invalid amounts per the agreed contract.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Keep the dialog bounded on desktop. On tablet and mobile allow its content to scroll while retaining access to all fields and actions.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Record payment event” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Associate the payment with the invoice and reject duplicate references or invalid amounts per the agreed contract”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible open invoice and a positive amount within the accepted balance rules, when a unique payment is recorded, then history shows its amount, method and time.
- Given a duplicate reference or invalid balance, when the payment is submitted, then no duplicate receipt or settlement event is added.

## Visual reference

The list shows invoice payment status. Payment event recording remains proposed.

![Browser reference from Billing dashboard](../visuals/s-064.png)
