# Authentication architecture

The browser demo starts signed out. Its authentication flow uses one published fictional account, the existing role simulation, and the memberships in the demo fixtures.

## Demo session lifecycle

1. A protected route waits while the client restores this tab's session. The protected shell and record queries become available once the session and workspace are ready.
2. A signed-out visitor goes to `/login`. The `returnTo` parameter carries a recognized internal workspace destination when available. The frontend checks the destination again against permissions after workspace selection.
3. Enter `demo@example.com` and `vetalya-demo`. Successful credential validation opens `/select-workspace`, where the visitor chooses an organization and one of its eligible locations. Continue to the permitted destination or the dashboard.
4. The browser stores the demo session marker, selected workspace identifiers, and any simulated role in `sessionStorage`. A same-tab reload restores that state. Passwords and access tokens are excluded. The mock repository continues using its separate storage for fictional records.
5. **Log out** is available in the desktop sidebar and mobile workspace header. It ends the tab's session, resets selection, and clears cached workspace queries. Returning through browser history or a protected URL requires login again. Saved fictional records remain available for the next sign-in. A protected document restored from the browser's back/forward cache reloads through the session guard before revealing workspace content.

The demo route guard and simulated permissions determine frontend behavior. Spring Boot will own authenticating real users and enforcing organization, location, and record access on each request.

## API mode

API mode continues to bootstrap from the credentialed `GET /session` endpoint. The temporary HTTP preview supplies a fictional session for contract testing. Identity-provider sign-in and API logout are future work. See the [proposed Spring Boot authentication contract](../api/SPRING_BOOT_AUTHENTICATION_CONTRACT.md) and [open decisions](../product/ASSUMPTIONS_AND_OPEN_QUESTIONS.md).

Before rollout, decide the OIDC provider, OAuth flow, session ownership, cookie policy, CSRF protection and redirect allowlist. Agree rules for invitations, password recovery, expiry, reauthentication, account verification and staff termination. Review platform admin enforcement and the required audit events with the security owner.
