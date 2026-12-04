# Organization onboarding

The demo onboarding form captures clinic profile details. A demo session and context switcher expose fictional organizations and locations already available to the active role. Creating a new tenant, validating ownership, sending invitations and collecting verified addresses are proposed backend-backed steps.

## Proposed sequence

1. Establish the user's identity and verify access to the registration route.
2. Capture organization name, clinic contact and address. Preserve user-entered values if validation fails.
3. Capture the first site's address, location display name, timezone and operating hours. Default timezone to Asia/Kolkata. Require a supported state and city when using a structured Indian address.
4. Confirm the entered information and create the organization, initial membership and location as one operation.
5. Open the workspace using the returned membership and location. Additional organization memberships remain independently selectable.

```mermaid
flowchart LR
  A["Identity verified"] --> B["Enter organization details"]
  B --> C["Set up first clinic location"]
  C --> D{"Validate and confirm"}
  D -->|Changes needed| B
  D -->|Confirmed| E["Create organization, membership and location"]
  E --> F["Select workspace context"]
```

A retry after a network interruption must resolve the existing operation using its approved idempotency strategy. If onboarding succeeds, the organization appears only to its authorized members. If the selected location becomes unavailable, prompt for an eligible location before loading clinic data. Organization creation and membership changes require server-side validation and audit events.
