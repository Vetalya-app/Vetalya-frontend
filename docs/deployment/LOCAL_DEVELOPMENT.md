# Local development

Use the Node.js line configured by the repository and the committed npm lock file. Start the app from the project root.

```sh
npm ci
npm run dev
```

Open [the local frontend](http://localhost:3000). Mock mode is the local default. Sign in with the fictional account `demo@example.com` and password `vetalya-demo`, then choose an organization and location. **Log out** ends the current tab’s session. Fictional records use separate browser storage, and the workspace reset restores seed data. A new browser context starts with its own demo state.

Use these commands to verify the frontend.

```sh
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Run `npm run start` after building to verify the production server. If port 3000 is already occupied, use `npm run dev -- --port 3001` and open port 3001. Stop a conflicting development server before running Playwright if the suite manages its own port. Environment variables and service mode are documented in [environment configuration](ENVIRONMENT_CONFIGURATION.md).

Playwright normally uses the browser revision it installs. On a workstation where that browser cannot run, `PLAYWRIGHT_CHROMIUM_EXECUTABLE` can point to an existing Chromium executable for a local smoke test. Record the version used. CI uses the locked Playwright browser.

For a shared local browser session, start the mock frontend on port 3100 and run `VETALYA_PLAYWRIGHT_REUSE_SERVER=1 npm run test:e2e`. The tests use a fresh browser context for each scenario.
