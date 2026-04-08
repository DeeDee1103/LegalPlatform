# Phase 2B Intake & Matter Management

## Objective
Implement the first active Phase 2 legal operations workspace by enabling intake and matter-management flows with a bounded database-backed scaffold.

## Business / legal context
Legal teams need a reliable front door for requests and a clear system of record for active matters. Intake and matter management form the backbone for later hold, contract, compliance, privacy, and reporting modules.

## Required inputs
- `config/module-registry.json`
- `config/package-catalog.json`
- `packages/database/`
- `services/matter-service/`
- shell routing and navigation in `apps/web/`

## Prerequisites
- Phase 2A package and domain scaffolding is complete
- route visibility and RBAC baselines remain in place
- eDiscovery remains deferred

## Repository locations involved
- `packages/database/`
- `services/matter-service/`
- `apps/web/src/pages/`
- `apps/web/src/router/`
- `tests/`
- `docs/legal-domains/`

## Tools to check first
- `tools/check-route-visibility.mjs`
- `tools/validate-feature-flags.mjs`
- `tools/validate-phase2-scaffolding.mjs`
- `tools/run-service-tests.mjs`

## Execution steps
1. enable `intake` and `matter-management` as the active Phase 2B modules
2. add a bounded persistence scaffold for intake and matter data
3. expose package-aware shell pages and routing for the two modules
4. keep privileged later-phase modules disabled and hidden
5. update docs and changelog with evidence-backed wording only

## Validation steps
- `npm.cmd run test:web`
- `npm.cmd run test:services`
- `npm.cmd run validate:phase2`
- `npm.cmd run ci`
- `cd /d apps\web && npm.cmd run build`

## Failure handling
If the new module enablement causes route, role, or shell regressions, restore the registry state first and reintroduce the change incrementally.

## Documentation updates required
- `README.md`
- `CHANGELOG.md`
- `docs/architecture/database-layer.md`
- `docs/legal-domains/intake.md`
- `docs/legal-domains/matter-management.md`
- `docs/user-guide/end-user-guide.md`

## Completion checklist
- [ ] intake and matter pages are accessible for the intended roles
- [ ] database scaffold is present and tested
- [ ] routes remain configuration-driven
- [ ] docs and changelog are synchronized
- [ ] evidence is captured

## Stop conditions
Stop if intake/matter activation weakens access controls, breaks shell validation, or implies production-grade persistence that is not yet implemented.
