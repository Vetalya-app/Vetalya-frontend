# Subscription expiry access

The expired demo scenario preserves scoped reads and rejects writes to workspace records. The production backend owns time-based subscription transitions and decides each permitted capability using the approved entitlement and access rules.

| Record or action             | Requirement at expiry                                                                                                              |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Previously released document | Preserve the selected finalized revision and continuing caregiver access subject to the historical access policy.                  |
| Finalized clinical history   | Preserve original content and amendments. Current authorized clinicians retain only the read scope approved by product and policy. |
| Audit history                | Preserve actor, event, subject, scope and timestamp.                                                                               |
| New work                     | Restrict operations according to approved entitlements. Avoid discarding in-progress edits when the server reports a state change. |
| Membership change            | Remove routine access for departed clinicians and preserve authorship.                                                             |
| Subscription recovery        | Restore eligible actions after the backend confirms the new capability snapshot.                                                   |

If server state changes while a form is open, process its rejection without assuming a write succeeded. Refresh the subscription snapshot and related capabilities, then show the appropriate blocked or read-only state. Retention durations, document access channels and escalation exceptions remain unresolved policy decisions. See [assumptions and open questions](../product/ASSUMPTIONS_AND_OPEN_QUESTIONS.md).
