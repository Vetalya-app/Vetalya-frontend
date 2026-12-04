# OpenAPI guide

The versioned YAML under `src/contracts/openapi` is a proposed contract. It records the frontend's integration expectations with placeholders for backend decisions. Review the contract with the Spring Boot team before treating it as authoritative. Add generated TypeScript types once the backend publishes a stable spec. Put generated artifacts under `src/contracts/generated`, pin the generator version and make CI check for changes. Maintain runtime validation for untrusted input.
