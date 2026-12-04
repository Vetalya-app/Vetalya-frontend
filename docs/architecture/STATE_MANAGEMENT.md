# State management

| State                                                    | Owned by                            | Lifecycle                                                                 |
| -------------------------------------------------------- | ----------------------------------- | ------------------------------------------------------------------------- |
| Route and shareable destination                          | Next.js App Router                  | URL changes with navigation                                               |
| Demo identity, role and current organization or location | Workspace provider                  | Changes when a user starts a session or selects another context           |
| List results and mutations                               | TanStack Query                      | Cache identity includes resource, access scope and request parameters     |
| Search, sort, pagination and open editor                 | Feature or shared view              | Local to the relevant listing and reset when necessary for a scope change |
| Form fields and validation errors                        | React Hook Form and Zod             | Draft until successful submit                                             |
| Fictional records and legacy migration                   | Mock repository                     | Versioned browser persistence and explicit reset                          |
| API session                                              | API service and workspace bootstrap | Follows the backend session contract when API mode is configured          |

The feature query key includes the active scope and request parameters. Include the same scope in mutation and invalidation code. An old response may finish after switching tenants, so consumers render only the active key. A mutation that finishes after switching scopes must use the scope captured when it started. Preserve access boundaries when invalidating related dashboard and list data.

Use local state for view controls. Add shared client state only where ownership crosses route or feature boundaries. The workspace provider covers current shared requirements, so a separate global state store is unnecessary. Server-state, persisted demo data and form state must have one owner each.

When implementing an optimistic mutation, capture the previous cache, limit it to the precise scope, and handle failure and concurrent updates. Sensitive clinical actions are better served by waiting for an authoritative response.
