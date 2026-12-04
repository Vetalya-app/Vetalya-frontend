# Vetalya frontend instructions

- Read the feature's documentation and the proposed contracts before editing a workflow. Confirm scope against the MVP baseline and keep working demo URLs during migrations.
- Use strict TypeScript, semantic and keyboard-accessible UI, centralized tokens, and scoped query keys. Keep route entry points thin. See [coding standards](docs/architecture/CODING_STANDARDS.md).
- Put network access behind services. Validate external data at entry points. Keep existing mock and API adapters interchangeable.
- Treat feature permissions and client guards as UI behavior. Future API authorization must enforce scope on every request. Keep access tokens and real clinical data out of browser storage and fixtures.
- Preserve finalized clinical records, audit history, and historical releases. Never add automatic clinical recommendations or infer permissions, pricing, legal requirements, or approved product scope.
- Update contracts, screen specs, and tests with behavior changes. Run the same checks as CI and record any unverified behavior.
