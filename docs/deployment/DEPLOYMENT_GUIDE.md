# Deployment guide

Use a host that supports the repository's Node.js runtime and Next.js App Router. Build and run the frontend from the same dependency lock.

```sh
npm ci
npm run build
npm run start
```

Set the public environment variables in the build environment. Verify the home route, a direct navigation to a feature route, an unknown URL and the selected data mode. Deploy the supplied logo with the `public` directory. Retain the previous build artifact and its public environment configuration for rollback.

A mock build can be deployed as an explicitly fictional demonstration. API-mode deployment requires the agreed Spring Boot API, HTTPS, identity and session bootstrap, browser origin configuration and server-side authorization. Verify representative roles, cross-tenant isolation and error handling against the target environment before using it with operational data. This repository has no deployment destination selected.
