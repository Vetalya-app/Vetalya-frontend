# Performance strategy

Thin App Router pages keep unrelated feature rendering out of the route. Client components are reserved for interaction and browser state. Feature reads depend on the active workspace scope and use paginated transport for large collections. Avoid placeholder values from the previous scope. Select only values a component needs from query responses. Reuse stable identifiers and keep option and status dictionaries outside render paths.

## Measure before optimization

| Surface               | What to record                                                                                      | How to investigate                                                   |
| --------------------- | --------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| First workspace entry | Production build route sizes, first render timing and session bootstrap requests                    | Compare a cold start and a repeat navigation                         |
| Appointment directory | Time to populate, payload size, number of requests per search or filter and keyboard responsiveness | Exercise a large fictional set and a slow request scenario           |
| Tenant switch         | Time to current-scope data, canceled or outstanding reads and stale-data visibility                 | Switch during a delayed request in a browser test                    |
| Mobile layout         | Overflows, cumulative layout shift and interaction delay                                            | Use a representative phone viewport and throttling                   |
| Save                  | Mutation latency and dependent reads                                                                | Use browser network inspection and correlate scope and operation IDs |

Start measurements with a production build. Fixture performance alone cannot establish server-side latency or peak-volume budgets. Set quantitative budgets after representative clinic workloads and target devices are agreed. If pagination becomes insufficient, measure row rendering before adding virtualization, and verify keyboard navigation when it is introduced.
