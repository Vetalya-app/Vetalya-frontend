# API integration guide

Set `NEXT_PUBLIC_DATA_MODE=api` and set `NEXT_PUBLIC_API_BASE_URL` before building or starting the app. Configure the backend to serve the proposed contract and supply an authenticated session. The query hooks call the same typed service in both modes.

```mermaid
flowchart LR
  screen["Feature screen"] --> hooks["TanStack Query hooks"]
  hooks --> service["Record service contract"]
  service --> mode{"Public build configuration"}
  mode --> mock["Scoped mock repository"]
  mode --> http["HTTP client"]
  http -.-> spring["Future Spring Boot"]
```

Propagate query abort signals to the transport. Include an operation correlation ID and display it on failures when appropriate. Use bounded read retries only for transient failures and disable mutation retries. Refetch the mutated resource and other views using that resource within the same scope.
