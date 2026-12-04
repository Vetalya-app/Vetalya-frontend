# Security boundaries

The local demo stores fictional records and supports simulated permissions and failures for development. Workspace IDs partition its caches and local records. A demo role or a client-supplied workspace ID provides no authority to the future backend.

## API mode

- Use TLS and approved origins. Resolve user identity, organization membership, location permissions, and entitlements on the server for each request.
- Finalize and issue clinical records through dedicated server commands. Enforce version checks, immutable records, linked amendments, no implicit sharing of notes, and explicit authorized caregiver release.
- Prefer the approved OIDC session design. Keep tokens out of browser storage, keep secrets outside public frontend configuration, and agree cookie, CSRF, CORS and revocation behavior before launch.
- Return safe problem responses and correlation IDs. Allow credentialed requests only from configured origins. Expose the correlation header for approved browser clients.
- Process uploads in a restricted service with size and media constraints, quarantine, scanning, and protected downloads. The frontend adapter provides only multipart transport.
- Review operational retention in India, jurisdiction-specific obligations, and historical document access with the appropriate product, security, and legal owners.

A production build verifies compilation and prerendering. Clinical use requires backend authorization, identity integration, operational controls, an approved retention policy, and separate validation.
