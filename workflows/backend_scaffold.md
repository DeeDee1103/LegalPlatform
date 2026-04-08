# Workflow: Backend Scaffold

## Objective
Establish the microservice scaffolding, runtime conventions, and health/audit placeholders required before full backend implementation begins.

## Why this matters for a defensible legal platform
Legal systems need explicit service boundaries, predictable health reporting, and auditable runtime conventions before sensitive APIs and authorization logic are introduced.

## Required inputs
- current module registry state
- service boundary plan
- environment and health endpoint expectations
- audit logging requirements

## Repository locations involved
- `services/`
- `packages/contracts/`
- `packages/config/`
- `packages/env/`
- `docs/architecture/`
- `docs/admin-guide/`

## Tools to check first
- `tools/validate-service-scaffolds.mjs`
- `tools/validate-feature-flags.mjs`
- `tools/run-quality-gates.mjs`

## Exact execution sequence
1. Confirm the module registry is current and remains the source of truth.
2. Create or update shared service contracts and environment config helpers.
3. Scaffold backend services with manifests, health snapshots, and audit-event placeholders.
4. Keep disabled modules out of active service exposure.
5. Add or update deterministic validation for service scaffolds.
6. Run the quality gates and fix any failures.
7. Update architecture, admin, testing, and changelog documentation.

## Validation sequence
- `npm.cmd run validate:services`
- `npm.cmd run validate:registry`
- `npm.cmd run typecheck`
- `npm.cmd run test`
- `npm.cmd run ci`

## Documentation updates required
- `README.md`
- `CHANGELOG.md`
- `docs/architecture/system-overview.md`
- `docs/architecture/backend-conventions.md`
- `docs/admin-guide/admin-guide.md`
- `docs/testing/test-strategy.md`

## Known edge cases
- service scaffolds that hard-code disabled module exposure
- missing or inconsistent health endpoints
- audit hooks that are implied but not actually scaffolded
- environment overrides being treated as production authorization controls

## Failure recovery notes
Revert to the last known-good scaffold, identify the misaligned service manifest or config helper, and re-run the validation tools before proceeding.

## Completion checklist
- [ ] service scaffolds exist for the planned backend boundaries
- [ ] shared runtime config is environment-aware
- [ ] health and audit placeholders are defined
- [ ] docs and changelog reflect the actual scaffold state
- [ ] quality gates pass with fresh evidence

## Stop conditions
Stop after the microservice scaffolding is verified. Do not proceed into full API gateway behavior or authentication implementation until the next sections.
