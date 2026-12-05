# Prescription lifecycle

The prescription directory covers demo metadata. The [Pet chart](PET_CHART.md) opens the existing draft form for the selected Pet and can pass a verified consultation reference. A saved linked draft remains available in the chart and in the prescription directory. Issued records use a read-only view. Structured medications, printable draft preview, issuance and correction flows require the approved expanded scope. Future production issuance requires the backend.

```mermaid
stateDiagram-v2
  [*] --> Draft: Create
  Draft --> Draft: Edit or preview with draft watermark
  Draft --> Issued: Authorized veterinarian approves
  Issued --> ReplacementDraft: Start linked replacement
  ReplacementDraft --> ReplacementDraft: Edit or preview
  ReplacementDraft --> Replaced: Approve linked replacement
```

A structured draft must show clinic, pet and selected caregiver details, clinician name and professional registration, and repeatable medication entries. Each medication entry captures name, strength, formulation, dose, route, frequency, duration and instructions as recorded by the veterinarian. Application-suggested dosages are outside scope.

A draft preview must show **DRAFT — NOT VALID FOR DISPENSING** on screen and in the print representation. When ready to issue, show a final confirmation to the permitted veterinarian. The server verifies authority, registration and revision, then assigns the unique prescription identifier and issue date or timestamp and returns the immutable document revision.

The issued review shows author, issue date and the relationship to any replacement or amendment. Only finalized versions may be eligible for authorized caregiver release. A correction retains the prior version and records which later version supersedes it.
