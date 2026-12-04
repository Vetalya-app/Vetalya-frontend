# Error handling

Route rendering failures go to route or global error boundaries. An unknown page uses the not-found view. Query, validation and workflow errors are handled within the affected feature so the user can continue navigating and recover. Shared feedback should announce errors without exposing private field values.

| Condition                           | Reader behavior                                                         | Writer behavior                                                           |
| ----------------------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Loading                             | Show progress or a skeleton with a meaningful accessible name.          | Disable duplicate submission and preserve the current form.               |
| Empty                               | Communicate the difference between an empty scope and filtered results. | Present a permitted next action.                                          |
| Invalid input                       | Preserve data already entered and show the affected field.              | Map known validation properties to React Hook Form errors.                |
| Session required                    | Present the sign-in state and safe navigation.                          | Preserve authorized data boundaries on retry.                             |
| Forbidden                           | Explain the restriction.                                                | Recheck role and scope.                                                   |
| Missing or conflicting record       | Explain that the record could not be retrieved or changed.              | Refresh the current scope before editing further.                         |
| Service unavailable or read timeout | Give the user a retry path and correlation reference when available.    | A timed-out write may have completed. Refetch before retrying.            |
| Canceled query                      | End the request as a normal consequence of navigation or key changes.   | Respect explicit cancellation and keep submitted outcome status accurate. |

Central transport translates HTTP and network failures to safe application errors. Use a finite timeout, forward cancellation and retry transient reads within the configured bound. Unsafe writes have no automatic retry. Proposed HTTP details, field error mapping and status conventions are in the [error contracts](../api/ERROR_CONTRACTS.md).
