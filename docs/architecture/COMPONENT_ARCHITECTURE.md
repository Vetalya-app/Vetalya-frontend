# Component architecture

Route entry points render a feature screen. A screen owns its purpose, page composition and the decision to show each action. Shared components own interactions that work the same way across features. The record list, editor and filter controls share mechanics while the resource configuration supplies domain labels and validation.

| Layer                     | Responsibilities                                                                         | Examples                                                       |
| ------------------------- | ---------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| App Router                | Route matching, metadata, area layouts and route-level errors                            | Workspace pages, onboarding, public sign-in, platform admin    |
| Feature screens           | Compose queries, permissions and page state                                              | Dashboard counts, record lists, calendar and subscription view |
| Shared layout             | Navigation and presentation of active role, organization and location                    | App shell, sidebar, header and scope selection                 |
| Shared data display       | Filter controls, semantic tables, record status and loading or empty feedback            | Record directories and dashboard tables                        |
| Shared forms and feedback | Visible labels, close and submit affordances, focus management, field and summary errors | Add and edit record dialogs                                    |
| Services and validation   | Resource contracts, access checks, state changes, persistence and transport              | Record service, query hooks, HTTP and mock adapters            |

A feature component receives already-shaped values and explicit callbacks. It does not need to read browser storage, access the active session directly, or translate an HTTP error. Route and component visibility follow the same permission definitions as mock operations. Use a dedicated feature component when a generic form or table would hide a real difference in data or workflow. Clinical finalization, release and audit displays are examples of such boundaries.

See the [component catalog](../design-system/COMPONENT_CATALOG.md) for variants, props and examples. Review [coding standards](CODING_STANDARDS.md) before adding a new component.
