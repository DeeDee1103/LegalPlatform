# Workflow: Module Registry

## Objective
Manage the configuration-driven module registry so visibility and exposure are controlled from a single authoritative source.

## Why this matters for a defensible legal platform
Feature visibility must be explicit, reviewable, and enforced on the server side. This reduces the risk of accidentally exposing legal workflows that are not approved or fully implemented.

## Required inputs
- desired module list
- default enablement state
- RBAC expectations for each module

## Repository locations involved
- `config/module-registry.json`
- `packages/contracts/`
- `packages/config/`
- `tools/validate-feature-flags.mjs`

## Tools to check first
- `tools/validate-feature-flags.mjs`
- `tools/check-route-visibility.mjs`

## Exact execution sequence
1. Update `config/module-registry.json`.
2. Align shared contracts and config helpers.
3. Verify each module declares routes, roles, intended surfaces, and lifecycle metadata.
4. Verify disabled modules remain hidden through the effective access helpers and route builder.
5. Run registry validation and tests.
6. Update admin and architecture docs if the registry changed.

## Validation sequence
- `npm.cmd run validate:registry`
- `npm.cmd run validate:routes`
- `npm.cmd run test`
- `npm.cmd run test:web`

## Documentation updates required
- `docs/admin-guide/admin-guide.md`
- `docs/architecture/system-overview.md`
- `CHANGELOG.md`

## Known edge cases
- duplicate module identifiers
- modules enabled in navigation but disabled in route exposure
- client-side hiding without server-side enforcement

## Failure recovery notes
Revert to the last known-good registry, identify the inconsistent module entry, and re-run the validation tool.

## Completion checklist
- [ ] registry is the authoritative source
- [ ] disabled modules are not exposed
- [ ] docs reflect the new state

## Stop conditions
Stop if any module requires implementation beyond configuration or if security review is incomplete.
