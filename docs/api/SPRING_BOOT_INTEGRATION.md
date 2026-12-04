# Spring Boot integration

The proposed service targets Java 21, Spring Boot, Spring Security and PostgreSQL. Spring Security will authenticate each protected request and resolve organization and location membership before loading or writing records. Select the OIDC session and CORS strategy with the backend team. The HTTP adapter supports credentialed requests and an optional injected access-token provider.

Before connecting an environment, verify session response, credential and CSRF handling, error bodies, nullability and time serialization, tenant-switch behavior, and rejected stale revisions. Keep authorization, finalization, signing, audit and document release authoritative on the server. Use opaque IDs and return server-generated provenance.

See the [proposed Spring Boot authentication contract](SPRING_BOOT_AUTHENTICATION_CONTRACT.md) for login, session, and logout boundaries.
