# Consultation lifecycle

The current consultation directory is a metadata workflow. Draft entries are editable by permitted roles. From the [Pet chart](PET_CHART.md), the mock workflow can create a draft for the selected Pet or reopen a linked editable consultation in the active clinic location. The chart can show finalized consultation metadata in a read-only view. Structured clinical authoring, finalization and amendments remain proposed. The following rules apply to any expanded implementation.

**Save and draft prescription** first saves the consultation, then opens the prescription draft form carrying the saved visit ID. **Book follow-up** from a finalized visit preselects the Pet and links the resulting booking to that visit.

```mermaid
stateDiagram-v2
  [*] --> Draft: Start encounter
  Draft --> Draft: Save clinical details
  Draft --> Finalized: Confirm and finalize
  Finalized --> AmendmentDraft: Start linked amendment
  AmendmentDraft --> AmendmentDraft: Edit correction
  AmendmentDraft --> Amended: Finalize amendment
  Amended --> AmendmentDraft: Start another linked amendment
```

1. Open an encounter in the active clinic location and identify the pet and clinician.
2. Record vitals, history and symptoms, examination, assessment, plan and follow-up when the corresponding fields are approved. Keep private notes in the internal record.
3. Save draft edits with a revision or precondition token. Field validation must have identifiable controls. If an update conflicts, show the current server state and preserve recoverable local input.
4. Require an authorized clinician to review and confirm finalization. The server returns the finalized version, recorded clinician and finalized timestamp.
5. For corrections, open a linked amendment with a documented reason. Original contents and authored metadata remain visible to authorized readers.

A consultation can lead to a separate prescription or follow-up appointment. Document release uses explicit document selection and an independently checked permission. See [prescriptions](PRESCRIPTION_LIFECYCLE.md) and [caregiver document release](CAREGIVER_DOCUMENT_RELEASE.md).
