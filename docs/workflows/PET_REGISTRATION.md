# Pet registration

Open **Pets** at `/pets` to add or edit fictional pet metadata with a **Pet parent** contact. **Register Pet** opens the same form from the clinic overview for authorized users. The proposed expanded workflow adds structured parent relationships and duplicate review. Prefer a single workflow with progressive disclosure for uncommon fields, while keeping required booking details usable on mobile.

Choose a Pet's name in the directory to open its [chart](PET_CHART.md). The chart uses the saved Pet record ID and active organization. Same-name Pets retain their own profiles and visit history.

```mermaid
flowchart TD
  A["Open pet registration in active organization"] --> B["Search for a matching pet or pet parent"]
  B --> C{"Existing pet confirmed?"}
  C -->|Yes| D["Open pet profile"]
  C -->|No| E["Enter pet details and select or add pet parent"]
  E --> F{"Validate and review potential duplicates"}
  F -->|Needs review| E
  F -->|Valid| G["Create the pet and link its parent"]
  G --> H["Open pet profile or return to booking"]
```

The expanded form should capture pet name, species, optional breed and traits needed by the clinic, and a pet parent contact path. Normalize phone formatting while supporting international numbers. Document release requires separately recorded caregiver authority. Return field errors next to the relevant controls and retain user input for retry.

When registration starts in a booking flow, return the created `petId` to that flow after success. The server associates the pet and parent within the authorized organization, checks potential duplicates under clinic policy, and controls later edits to historical or access-sensitive data.
