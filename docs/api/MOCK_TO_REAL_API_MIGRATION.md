# Mock to real API migration

1. Approve paths, tenant model, field contracts, proposed error codes, and identity architecture with the backend team.
2. Publish the agreed server spec and generate types in CI. Align runtime schemas using real sanitized responses.
3. Run the service suite against the integration adapter with restricted fictional data.
4. Check API mode in an integration environment, including permission denial, expired sessions, cross-tenant manipulation, revocation, validation errors and write conflicts.
5. Keep local demo fixtures separate. Set API mode and base URL explicitly for the built application.

Browser demo records are fictional and have no migration path into clinical production data.
