# Frontend architecture

The App Router owns URL matching and server-rendered entry points. Interactive screens obtain a workspace context and use feature hooks. TanStack Query owns fetched and mutation state. A service factory selects the fictional mock repository or the proposed HTTP adapter from build-time public configuration. Use local component state for view controls and React Hook Form for draft form values.

## System context

```mermaid
flowchart LR
    staff["Clinic staff or platform staff"] --> browser["Vetalya browser frontend"]
    browser --> demo["Local fictional repository in mock mode"]
    browser -.-> spring["Future Spring Boot API"]
    spring -.-> identity["Future identity provider"]
    spring -.-> database["Future organizational datastore"]
```

## Frontend layers

```mermaid
flowchart TD
    route["App Router page"] --> screen["Feature screen"]
    screen --> ui["Shared UI"]
    screen --> hook["Query and mutation hooks"]
    hook --> service["Typed resource service"]
    service --> mock["Mock repository"]
    service --> transport["HTTP adapter"]
    mock --> storage["Versioned browser storage"]
    transport -.-> api["Proposed REST API"]
```

## Feature dependencies

```mermaid
flowchart LR
    dash["Dashboard"] --> records["Record feature"]
    calendar["Calendar"] --> records
    profile["Settings and verification"] --> records
    admin["Platform administration"] --> records
    records --> context["Workspace session and scope"]
    subscriptions --> context
    records --> contracts["Resource schemas and permissions"]
```

The generic record feature serves the existing metadata directories. Move a directory into a dedicated feature when it gains a distinct data model, permission rule, or workflow. Keep clinical issuance and release authoritative on the server once the corresponding workflows are approved.
