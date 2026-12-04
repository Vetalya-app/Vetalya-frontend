# CI and CD guide

CI is the quality gate for pull requests and release candidates. Use the committed lock with `npm ci`. Match the Node.js version and script definitions in the workflow.

| Gate                 | Expected evidence                                                                          |
| -------------------- | ------------------------------------------------------------------------------------------ |
| Install              | Dependency install succeeds from the committed lock.                                       |
| Format               | `npm run format:check` succeeds without modifying files.                                   |
| Static checks        | `npm run lint` and `npm run typecheck` pass.                                               |
| Unit and integration | `npm test` passes.                                                                         |
| Production build     | `npm run build` generates a startable app.                                                 |
| Browser              | Install the Chromium browser for the locked Playwright version and run `npm run test:e2e`. |

Record any failed tests or job blockers in the implementation report. A feature can only rely on an e2e scenario that exercises its normal entry points. Keep browser logs and screenshots local or in the approved CI artifact storage. Use mock mode, fictional fixtures and fresh browser contexts for CI. Publishing remains a separate authorized release action. See the [release checklist](RELEASE_CHECKLIST.md).
