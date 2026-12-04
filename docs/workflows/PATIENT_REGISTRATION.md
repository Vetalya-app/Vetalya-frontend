# Patient registration

The patient directory supports adding or editing fictional demographic metadata. The expanded workflow creates a structured pet record with caregiver relationships and duplicate review. Prefer a single workflow with progressive disclosure for uncommon fields, while keeping required booking details usable on mobile.

```mermaid
flowchart TD
  A["Open patient registration in active organization"] --> B["Search for a matching pet or caregiver"]
  B --> C{"Existing patient confirmed?"}
  C -->|Yes| D["Open patient profile"]
  C -->|No| E["Enter pet details and select or add caregiver"]
  E --> F{"Validate and review potential duplicates"}
  F -->|Needs review| E
  F -->|Valid| G["Create patient and caregiver relationship"]
  G --> H["Open patient profile or return to booking"]
```

The expanded form should capture pet name, species, optional breed and traits needed by the clinic, and a caregiver contact path. Normalize phone formatting while supporting international numbers. The caregiver's document authority requires a separate recorded choice. Return field errors next to the relevant controls and retain user input for retry.

When registration starts in a booking flow, return the created identifier to that flow after success. The server associates the pet and caregiver within the authorized organization, checks potential duplicates under clinic policy, and controls later edits to historical or access-sensitive data.
