# Phase 2C — Legal Hold Management

## Objective
Activate the first bounded legal-hold workspace with preservation notice tracking, acknowledgement visibility, and explicit approval checkpoints.

## Business / legal context
Legal hold activity is privileged and high risk. The platform must keep hold operations auditable, role-aware, and review-driven without implying that simple notification equals full preservation enforcement.

## Required inputs
- `CLAUDE.md`
- `workflows/legal_hold.md`
- `config/module-registry.json`
- `config/role-permissions.json`
- `packages/database/`
- `services/matter-service/`

## Prerequisites
- Phase 2B intake and matter-management scaffold is complete and validated
- audit, auth, and security baseline checks are passing
- database scaffold remains bounded and non-production

## Repository locations involved
- `apps/web/src/pages/`
- `apps/web/src/data/`
- `packages/contracts/`
- `packages/database/`
- `services/matter-service/`
- `docs/legal-domains/`
- `docs/security/`
- `tests/`
- `tools/`

## Tools to check first
- `tools/validate-security-baseline.mjs`
- `tools/validate-phase2-scaffolding.mjs`
- `tools/run-service-tests.mjs`

## Execution steps
1. enable the `legal-hold` module only through the registry and keep it role-aware
2. add a seeded legal-hold workspace with approval and acknowledgement visibility
3. extend the shared database and matter-service scaffold for legal hold records and summaries
4. update tests, docs, changelog, and validation tooling to reflect the Phase 2C state

## Validation steps
- run `npm.cmd run test:web`
- run `npm.cmd run test:services`
- run `npm.cmd run validate:phase2`
- run `npm.cmd run validate:docs:automation`
- run the web build task

## Failure handling
Stop if the legal-hold flow would imply automatic issuance, release, or preservation enforcement without explicit review and logging.

## Documentation updates required
- `README.md`
- `CHANGELOG.md`
- `docs/legal-domains/legal-hold.md`
- `docs/security/rbac-matrix.md`
- `docs/testing/phase2-test-plan.md`

## Completion checklist
- [ ] legal hold route/page exists and stays configuration-driven
- [ ] acknowledgement and approval states are visible and auditable
- [ ] tests and validation evidence are captured
- [ ] documentation reflects the real Phase 2C scaffold only

## Stop conditions
Stop if privileged review, audit expectations, or deferred-module safeguards are weakened.
