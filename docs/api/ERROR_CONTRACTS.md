# Error contracts

Use RFC 9457 Problem Details with `title`, `detail`, `status`, and extensions `code`, `correlationId`, and `fieldErrors`. Field errors use proposed API field names as keys and a single display message as each value. A server exception must be mapped to a safe problem response, without stack traces or clinical values.

| Status   | Client handling                                                                                     |
| -------- | --------------------------------------------------------------------------------------------------- |
| 401      | Session required. Demo mode offers the demo login                                                   |
| 403      | Explain the restriction, preserving safe navigation                                                 |
| 404      | Show the missing resource state                                                                     |
| 409      | Refresh stale records before re-editing                                                             |
| 422      | Map known field errors to React Hook Form using `setError`; unknown fields stay in the form summary |
| 429, 5xx | Allow retry and show a correlation ID when present                                                  |

Cancellation follows query lifecycle. An elapsed client deadline produces a retryable timeout. A write timeout leaves the outcome uncertain. Refresh data before trying again.
