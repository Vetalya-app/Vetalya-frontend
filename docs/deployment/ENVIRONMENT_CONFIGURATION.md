# Environment configuration

Copy the root `.env.example` to `.env.local` to override development defaults. Next.js embeds `NEXT_PUBLIC_` variables in the browser bundle, so configure them before building.

| Variable                   | Value                                        | Purpose                                              |
| -------------------------- | -------------------------------------------- | ---------------------------------------------------- |
| `NEXT_PUBLIC_DATA_MODE`    | `mock` or `api`                              | Select the fictional mock repository or HTTP service |
| `NEXT_PUBLIC_API_BASE_URL` | Local example `http://localhost:8080/api/v1` | Versioned API base address in API mode               |

Mock mode runs independently. API mode requires a backend that implements the agreed endpoints and session contract. A different environment requires a fresh frontend build for build-time configuration to take effect. Keep credentials, OAuth secrets and private keys in their approved server-side stores. Any value served in the frontend bundle is public.

Review session and browser origin requirements before testing a remote API. Build smoke tests should assert the displayed mode and the availability of the endpoint paths used in that environment. See [Spring Boot integration](../api/SPRING_BOOT_INTEGRATION.md).
