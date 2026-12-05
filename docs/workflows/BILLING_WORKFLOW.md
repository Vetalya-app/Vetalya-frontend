# Billing workflow

The billing directory tracks fictional invoice metadata in INR. Line items, GST validation, transactional payment recording, outstanding balances and receipt generation are proposed. The frontend refactor does not connect a payment gateway.

The [Pet chart](PET_CHART.md) shows linked invoice metadata to viewers with `billing.read` in the active location. Authenticated payment processing, tax decisions and third-party settlement require the approved backend workflow.

```mermaid
flowchart LR
  A["Choose pet, location and services"] --> B["Build invoice draft in INR"]
  B --> C["Validate line items and applicable tax fields"]
  C --> D["Review and issue invoice"]
  D --> E["Record an authorized payment"]
  E --> F{"Balance remains?"}
  F -->|Yes| G["Show outstanding balance"]
  G --> E
  F -->|No| H["Show paid invoice"]
  E --> I["View payment receipt"]
```

An issued invoice must map to the clinic, pet, billed party, item descriptions, amount, currency and balance. When required by the approved tax policy, present the clinic's registration and GST-ready item fields. Represent monetary amounts as integer minor units across the wire where agreed. Use INR display formatting in the UI.

The backend validates totals, audit and status transitions, issues document numbers and creates payment entries transactionally. Retrying a payment request requires the agreed idempotency contract. A correction to payment history must preserve the original audit trail under the approved finance policy. A failed payment submission keeps the invoice balance unchanged until the server confirms otherwise.
