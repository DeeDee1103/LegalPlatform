# Workflow: API Gateway Scaffold

## Objective
Implement **Phase 1 / Section E** by turning the `api-gateway` placeholder into a registry-driven HTTP/BFF scaffold with a health endpoint, typed route stubs, and audit-aware request handling.

## Why this matters for a defensible legal platform
The platform needs a controlled backend entry point that stays configuration-driven, auditable, and honest about what is scaffolded versus what is production-ready.

## Required inputs
- current `config/module-registry.json`
- shared contracts and config helpers
- service manifests from `services/*`
- Section D backend scaffold state

## Repository locations involved
- `services/api-gateway/src/`
- `packages/contracts/src/`
- `packages/config/src/`
- `packages/env/src/`
- `tools/validate-service-scaffolds.mjs`
- `tools/validate-gateway-scaffold.mjs`
- `docs/architecture/backend-conventions.md`
- `docs/testing/test-strategy.md`

## Tools to check first
- `tools/validate-service-scaffolds.mjs`
- `tools/validate-gateway-scaffold.mjs`
- `tools/run-quality-gates.mjs`

## Exact execution sequence
1. Confirm the gateway still respects registry-driven module visibility.
2. Add the HTTP request handler and `/api/health` route.
3. Register module-aware route stubs only for API-visible modules.
4. Record typed audit metadata for health, allowed, blocked, and method mismatch requests.
5. Update deterministic validation and documentation.
6. Run the full quality gate and stop when Section E evidence is captured.

## Validation sequence
- `npm.cmd run typecheck`
- `npm.cmd run test`
- `npm.cmd run validate:services`
- `npm.cmd run validate:gateway`
- `npm.cmd run validate:docs`
- `npm.cmd run ci`

## Documentation updates required
- `README.md`
- `CHANGELOG.md`
- `docs/architecture/system-overview.md`
- `docs/architecture/backend-conventions.md`
- `docs/architecture/technical-diagram.md`
- `docs/testing/test-strategy.md`
- `docs/security/hardening-checklist.md`
- `docs/admin-guide/admin-guide.md`

## Known edge cases
- disabled modules accidentally exposed by hard-coded routes
- over-claiming auth or business logic that does not exist yet
- health responses leaking more detail than needed
- role filtering treated as authorization instead of scaffolded visibility control

## Failure recovery notes
If a route appears for a disabled module or a validator fails, remove the hard-coded exposure path, fix the registry-driven handler, and re-run the full gate.

## Completion checklist
- [ ] `/api/health` returns the gateway scaffold status
- [ ] only API-visible modules are registered as gateway stubs
- [ ] blocked and unsupported requests are handled deterministically
- [ ] audit metadata is attached to gateway responses
- [ ] docs and changelog match the implemented Section E state
- [ ] full validation evidence is captured

## Stop conditions
Stop if the gateway begins to claim production auth, proxying, or business logic that has not yet been implemented and verified.
