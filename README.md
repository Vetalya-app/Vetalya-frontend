# Vetalya

Every Pet. Health. Always.

Vetalya is a veterinary practice-management frontend for fictional clinics. It runs with scoped mock services by default and includes a proposed integration contract for a future Spring Boot API.

## Run locally

Use Node 22.13 or newer in the Node 22 series, and npm.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Sign in with the fictional account `demo@example.com` and password `vetalya-demo`, then choose an organization and location. Use the role, workspace, and scenario selectors to explore the demo. The desktop sidebar and mobile workspace header provide **Log out**.

Keep all demo inputs fictional. The demo session stays in the current browser tab across a reload. The app stores fictional records separately and provides a **Reset demo data** action. A versioned migration imports the previous demo's saved records for the original clinic.

## Verify

```sh
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

See [implementation status](docs/IMPLEMENTATION_STATUS.md), [architecture](docs/architecture/FRONTEND_ARCHITECTURE.md), [scope](docs/product/MVP_SCOPE.md), [screen specifications](docs/screens/SCREEN_INDEX.md), and [environment configuration](docs/deployment/ENVIRONMENT_CONFIGURATION.md).

# Vetalya-frontend
