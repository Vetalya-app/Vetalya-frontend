# Routing architecture

Next.js App Router uses explicit pages. Route groups establish layout and responsibility without appearing in public URLs. Route files delegate interactive content to feature screens. Existing bookmarked paths remain meaningful through the migration.

| Area       | Paths                                                                                                                                                                                                      | Meaning                                                         |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| Public     | `/login`, `/select-workspace`                                                                                                                                                                              | Demo sign-in, initial workspace selection and API session entry |
| Onboarding | `/onboarding`                                                                                                                                                                                              | Fictional organization and clinic setup                         |
| Workspace  | `/dashboard`, `/appointments`, `/calendar`, `/pets`, `/consultations`, `/prescriptions`, `/billing`, `/team`, `/scheduling`, `/services`, `/subscriptions`, `/notifications`, `/settings`, `/verification` | Clinical operations and clinic administration where permitted   |
| Platform   | `/admin`, `/admin/organizations`, `/admin/veterinarians`, `/admin/plans`, `/admin/coupons`, `/admin/audit`                                                                                                 | Platform-only navigation and record views                       |
| System     | `/`, unmatched URL, route and root error states                                                                                                                                                            | Workspace entry and framework boundaries                        |

Use an in-context dialog for a small create or edit operation. Use a route when a view must have a stable address or a distinct lifecycle. The [screen index](../screens/SCREEN_INDEX.md) records which targets are implemented and which route or parent workflow is proposed for each. Password recovery and location details need their feature-specific access and UX decisions before they become live routes.

## Demo navigation and route protection

The root opens the workspace entry. A signed-out visitor opening the root or any protected workspace, onboarding, or platform route is sent to `/login`. While the tab session is being restored, the workspace shell and its data stay gated.

When a visitor signs in, `/select-workspace` lets them select an eligible organization and location. A recognized internal workspace URL can pass through both screens in `returnTo`. The frontend validates the route and checks its permission before resuming it. An unknown, external, or disallowed destination falls back to the dashboard.

The exact legacy `/patients` route permanently redirects to `/pets` and carries its query string through. If an existing sign-in or workspace selection link has `/patients` in `returnTo`, the continuation changes its path to `/pets` and retains its query and fragment before checking permissions. The Pets directory uses the existing `patient.read` grant.

The chart at `/pets/[petId]` uses the same `patient.read` grant. It accepts a single valid opaque ID path segment in `returnTo`. After sign-in, the chart resolves that ID within the active organization and applies location and resource permissions to related records. [Pet chart workflow](../workflows/PET_CHART.md)

An active session restores its selected workspace in the same tab. If a signed-in user lacks a permission when opening a protected route directly, the route shows the existing restricted state. **Log out** clears the demo session and redirects to login. Browser Back and reused URLs pass through the same guard.

API mode continues to retrieve its session through `GET /session`. Future server authorization independently checks access on every API request. Use the route or global error boundary for rendering failures. Data failures remain on the affected screen so the rest of the navigation still works.
