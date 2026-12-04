# Caregiver document release

The demo audit directory includes illustrative release metadata. A real or simulated release action, document delivery, recipient authorization and release history require the expanded workflow.

```mermaid
flowchart LR
  A["Authorized clinic member opens document release"] --> B["Select finalized document revision"]
  B --> C["Select an authorized caregiver"]
  C --> D["Preview exact content to be released"]
  D --> E{"Confirm release"}
  E -->|Continue editing| B
  E -->|Confirmed| F{"Server validates permission and recipient authority"}
  F -->|Rejected| G["Show actionable error"]
  F -->|Accepted| H["Record release, actor and timestamp"]
  H --> I["Show release history"]
```

The caller must have `clinical_record.release` and access to the active organization and patient context. The document must be in an eligible finalized state, and the caregiver must have recorded authority for the patient. Review should show exactly the selected revision and recipient, with the privacy boundary for internal notes enforced by the document representation.

A successful release displays the recipient, released revision, releasing user and timestamp. The backend must create an audit event and use the approved rule for duplicate or replayed release requests. A caregiver retains access to previously released versions according to the historical access policy. See [subscription expiry access](SUBSCRIPTION_EXPIRY_ACCESS.md).
