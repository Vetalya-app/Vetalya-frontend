# Multi-tenancy

An organization is the tenant. A location belongs to one organization. A membership associates a user with an organization and supplies its role and available locations. Veterinarians may serve at multiple locations. Staff, clinical and operational permissions depend on membership and location, and subscription and entitlement data belong to the organization. Platform administration uses a distinct permission scope.

## Scope changes

```mermaid
sequenceDiagram
    actor Staff
    participant Workspace
    participant Query as Query cache
    participant Service as Record service
    Staff->>Workspace: Select an allowed organization
    Workspace->>Workspace: Resolve membership and current location
    Workspace->>Query: Use new organization and location key
    Query->>Service: Read records for active scope
    Service-->>Query: Return current-scope page
    Query-->>Workspace: Render current-scope data
```

Validate organization and location combinations before using them. A switch must constrain the selected location to the new membership. Use globally stable record IDs and constrain operations to the scope in addition to identifying the record. Keep the active scope in the query key. Do not seed the new scope with data from the old scope. Mock repositories apply scope filters separately from navigation. Negative tests should include reading and writing foreign record IDs and switching while a request is pending.

Organization or location identifiers sent by the browser are selection context. Spring Security must verify the authenticated subject, tenant membership and operation permission, and the persistence query must apply tenant predicates. The API must apply equivalent rules to lists, searches, details, exports, mutations and document access. Treat platform access as an explicitly authorized and audited capability. See the [authorization matrix](../product/ROLE_PERMISSION_MATRIX.md) for proposed roles.
