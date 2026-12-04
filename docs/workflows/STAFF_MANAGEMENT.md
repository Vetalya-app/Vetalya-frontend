# Staff management workflow

The demo directory supports doctor and staff metadata. Production invitations, location assignments, separate identity and staff records, and role changes require approved workflows.

1. An authorized administrator opens the team directory and chooses the organization and eligible locations.
2. The invitation form collects the staff member's contact information and proposed role. It shows which location assignments will be granted.
3. The server validates delegation authority and checks for existing or pending membership before creating the invitation.
4. The invited user authenticates, accepts the invitation and selects an eligible location to open the workspace.
5. Later role or assignment changes are subject to access checks and recorded as audit events.
6. Revocation ends routine staff access while preserving historical actions and clinical authorship.

Use explicit statuses for pending, active, expired and revoked invitations if the final workflow supports each state. A failed invitation keeps user input and displays an actionable error. Prevent stale active sessions from retaining removed permissions through server-side authorization and session refresh.
