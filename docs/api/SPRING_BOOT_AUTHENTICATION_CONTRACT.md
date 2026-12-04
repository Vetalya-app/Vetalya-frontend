# Proposed Spring Boot authentication contract

This is an integration proposal for API mode. The current adapter consumes `GET /session`. Login, callback, and logout require identity-provider and Spring Boot integration. Final routes depend on the approved provider and deployment topology.

| Operation           | Proposed interface                       | Expected behavior                                                                                                                                |
| ------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Start sign-in       | `GET /auth/login`                        | Validate the application return destination, start the OIDC authorization flow, and redirect the browser to the configured provider.             |
| Complete sign-in    | Provider-registered Spring Boot callback | Validate the authorization response, establish the application session, resolve memberships and redirect to an approved application destination. |
| Resolve the session | `GET /session`                           | Return `200` with the user and eligible memberships and locations using the existing session contract. Return `401` when sign-in is required.    |
| End the session     | `POST /auth/logout`                      | Invalidate the application session and expire its cookie. Return `204` on success, including repeat logout when the session has already ended.   |

The sign-in and callback operations are browser navigations. The frontend submits real credentials only through the approved identity provider. Spring Security supports configuring the authorization and redirection endpoints. [Spring Security OAuth2 login](https://docs.spring.io/spring-security/reference/servlet/oauth2/login/advanced.html)

## Proposed API session flow

```mermaid
sequenceDiagram
    actor User
    participant Frontend
    participant API as Spring Boot session endpoint
    participant Identity as Future OIDC provider
    User->>Frontend: Open a workspace route
    Frontend->>API: Resolve current session with credentials
    alt Session exists
        API-->>Frontend: Subject, memberships and access context
        Frontend-->>User: Render permitted workspace
    else Sign-in required
        API-->>Frontend: 401
        Frontend-->>User: Show sign-in entry
        Note over Frontend,Identity: Provider sign-in and callback are proposed
        User->>Identity: Authenticate through approved integration
        Identity-->>API: Verify exchange through approved topology
    end
    User->>Frontend: Log out
    Frontend->>API: End the application session
    API-->>Frontend: 204
    Frontend-->>User: Clear workspace state and show sign-in
```

For a cookie-backed deployment, agree the HttpOnly session cookie, Secure and SameSite settings, credentialed CORS if origins differ, and CSRF handling for logout and other state-changing requests. Use application and provider redirects registered for each environment. If the project needs identity-provider sign-out, agree how it follows the application logout. Spring Security supports session invalidation and configurable logout handling. [Spring Security logout](https://docs.spring.io/spring-security/reference/servlet/authentication/logout.html)

After a successful backend logout or an expired session, the frontend should clear identity and workspace caches and show the sign-in entry. A logout transport failure requires visible error feedback and retry. The server remains authoritative for session state and verifies organization, location, and permissions on every protected request.

Acceptance checks for later integration include an approved return route after sign-in, rejection of cross-origin return targets, `401` from `GET /session` after logout, denial of stale-session record requests, and tenant isolation when switching memberships. The [proposed frontend API specification](../../src/contracts/openapi/vetalya-proposed.yaml) describes the current session response shape.
