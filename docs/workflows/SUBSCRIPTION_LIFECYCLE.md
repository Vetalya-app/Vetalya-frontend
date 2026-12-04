# Subscription lifecycle

The demo displays a trial and example plans. Commercial terms, coupon validation, activation, payment collection and renewal need product and backend approval. Displayed example prices, seat counts and locations have no commercial or authorization effect.

```mermaid
stateDiagram-v2
  [*] --> Trial: Start approved trial
  Trial --> Active: Activate subscription
  Trial --> Restricted: Trial ends
  Active --> Active: Renew or change plan
  Active --> Grace: Renewal deferred
  Grace --> Active: Restore subscription
  Grace --> Restricted: Grace ends
  Restricted --> Active: Reactivate
```

The subscription screen should show current plan, status, effective date, changes in progress, relevant usage and actionable restrictions based on server-owned entitlements. Apply coupons only under agreed rules for eligibility, expiry, scope and repetition. Any grace period, limits, downgrade behavior and assistance policy require approval.

Changing organization refreshes subscription data for the new organization. When a status transition affects a requested workflow, surface the capability state through an accessible message and provide a route to permitted management actions. See [subscription expiry access](SUBSCRIPTION_EXPIRY_ACCESS.md).
