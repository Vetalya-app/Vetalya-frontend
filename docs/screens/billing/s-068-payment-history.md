# Payment history

## Screen identification

| Field                 | Value                                                      |
| --------------------- | ---------------------------------------------------------- |
| Screen ID             | S-068                                                      |
| Screen name           | Payment history                                            |
| Module                | Billing                                                    |
| Route or parent       | `/billing`                                                 |
| Presentation          | Invoice tab or drawer section                              |
| Implementation file   | Proposed. The workflow has no current implementation file. |
| Implementation status | Proposed                                                   |
| Release phase         | Phase 4 target sequence                                    |

**Baseline.** No payment event history.

## Business purpose

Reconcile prior payments for an invoice.

## Access control

Proposed for an eligible clinic role. Approve exact grants in the role and permission matrix before release.

Use the active organization membership and its selected location where the action requires it.

An expired demo subscription can restrict workspace writes. Route read permissions continue to apply.

## Entry and exit points

Enter from `/billing` when the parent route or workflow is available. Dismiss the dialog to return to the initiating page and control.

Related screens are [Invoice details](../billing/s-066-invoice-details.md), [Record payment](../billing/s-067-record-payment.md), [Receipt preview](../billing/s-069-receipt-preview.md).
Related workflow is [Billing Workflow](../../workflows/BILLING_WORKFLOW.md).

## UI structure

The heading identifies the current action. The fields appear in the order below with inline validation. A primary action follows the inputs, and a cancel or close control returns to the parent when this is a dialog.

## Field-level data dictionary

The table describes the target workflow. A current source is identified where applicable.

| Field                | Label             | Description                 | TypeScript type | Required | Editability | Default        | Example              | Validation                                                             | Source          | Proposed API property | Classification | Visibility                        |
| -------------------- | ----------------- | --------------------------- | --------------- | -------- | ----------- | -------------- | -------------------- | ---------------------------------------------------------------------- | --------------- | --------------------- | -------------- | --------------------------------- |
| `invoice.id`         | Invoice           | Invoice · invoice           | `string`        | Required | Read-only   | Existing value | INV-101              | Use an agreed invoice identifier                                       | Proposed entity | `invoice.id`          | Financial      | When the authorized state renders |
| `payment.amount`     | Payment amount    | Payment · payment amount    | `number`        | Required | Read-only   | Existing value | 500                  | Require positive INR amount and enforce agreed remaining-balance rules | Proposed entity | `payment.amount`      | Financial      | When the authorized state renders |
| `payment.method`     | Payment method    | Payment · payment method    | `string`        | Required | Read-only   | Existing value | Cash                 | Use an approved payment method                                         | Proposed entity | `payment.method`      | Financial      | When the authorized state renders |
| `payment.reference`  | Payment reference | Payment · payment reference | `string`        | Optional | Read-only   | Existing value | PAY-DEMO-01          | Validate references per method and duplicate contract                  | Proposed entity | `payment.reference`   | Financial      | When available or applicable      |
| `payment.recordedAt` | Recorded at       | Payment · recorded at       | `string`        | Required | Read-only   | Existing value | 2026-12-07T06:00:00Z | ISO 8601 instant                                                       | Proposed entity | `payment.recordedAt`  | Financial      | When the authorized state renders |

## User actions

- **Review past payments.** Requires the documented access policy, the eligible state and correct scope described above. Check the selected record and context before acting. Use the labeled control to trigger the action. The proposed service action requires workflow and contract approval. On success, show the selected view or the permitted recovery route. On failure, retain current context and report recoverable validation or service feedback.
- **Cancel or close.** Dismiss the interaction and return to the parent. Unsaved edits stay uncommitted.

## Data dependencies

A dedicated query and fixture are proposed where the workflow requires them.

Target entities follow the field namespaces above. If a dedicated operation is added, define its request and response, scope, query keys and invalidation in the [API contracts](../../api/REQUEST_RESPONSE_CONTRACTS.md).

## Screen states

Initial, loading, empty, populated, validation error where editable, service error, unauthorized, forbidden, read-only, subscription-restricted and success where applicable.

## Business rules

Payment history preserves amounts and transaction references after subsequent invoices are viewed.

Frontend checks guide the demo. Authoritative validation, access control and audit attribution belong to the future backend.

## Responsive behavior

Keep the dialog bounded on desktop. On tablet and mobile allow its content to scroll while retaining access to all fields and actions.

## Accessibility

Use semantic headings and keyboard-operable controls. Label inputs and filters, announce errors or success, keep focus visible and return focus after a modal closes. Include a readable text label with status color.

## Test cases

- **Positive.** Exercise “Review past payments” from an eligible state with fictional data and verify the resulting visible state.
- **Negative.** Select an ineligible input or state and test the rule “Payment history preserves amounts and transaction references after subsequent invoices are viewed”.
- **Boundary.** Exercise the first or empty state and a narrow viewport using only keyboard controls.
- **Permission.** Repeat as an ineligible role or in a different organization and verify access varies with the documented scope.

## Acceptance criteria

- Given an eligible user and the required data, when they choose “Review past payments”, then the resulting state or documented recovery path is available.
- Given an ineligible request, when the user invokes the action, then the app preserves the rule “Payment history preserves amounts and transaction references after subsequent invoices are viewed”.

## Visual reference

No browser screenshot is recorded for this state.
