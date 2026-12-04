# Coding standards

## TypeScript

Use strict TypeScript, explicit domain names, discriminated unions for finite states, and `unknown` at data boundaries. Parse external JSON and persisted values with runtime schemas. Separate transport DTOs from UI models when their shapes differ. Generated backend contract types must be regenerated from the versioned spec. Record the reason and removal condition for any error suppression.

## React and Next.js

Use functional components and server-first App Router entry points. Add client boundaries for interactive forms, browser storage, and query providers. Keep permissions, validation, filtering, and state transitions outside presentation. Use stable identifiers, semantic HTML, explicit action names, and loading, empty, error, and success feedback.

## Naming and modules

Use PascalCase components, camelCase variables and hooks, kebab-case files, UPPER_SNAKE_CASE environment variables, and domain-scoped permissions such as `appointment.read`. Features own screens, forms, and workflow rules. Shared UI owns behavior common to multiple features. Prefer explicit imports over barrels and avoid cyclic dependencies.

## Styling and accessibility

Use centralized brand and semantic tokens, responsive spacing, and visible focus. Use native controls where possible. Verify labels, contrast, keyboard navigation, focus restoration, zoom behavior, and interaction feedback against the applicable WCAG 2.2 AA criteria. Record the verification performed before making accessibility claims.

## Test and review

Cover workflow transitions and authorization at service level, keyboard behavior at component or browser level, and cross-tenant navigation end to end. Keep test fixtures fictional. Review API errors and cancellation, tenant isolation, and finalized-record edits before merging changes. Run formatting, lint, typecheck, unit tests, production build, and the relevant Playwright suite.
