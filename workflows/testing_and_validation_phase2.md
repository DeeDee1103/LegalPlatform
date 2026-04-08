# Phase 2 Testing and Validation

## Objective
Extend the existing proof-first validation posture so Phase 2 features remain testable, auditable, and honest about current maturity.

## Business / legal context
Legal platforms fail when packaging, permissions, and documentation drift from actual behavior. Phase 2 requires strong validation around entitlements, deferred modules, and documentation accuracy.

## Required inputs
- root `package.json` scripts
- repo validators in `tools/`
- test suites in `tests/` and `apps/web/src/__tests__/`

## Prerequisites
- baseline CI and shell E2E gates are working
- the active section has a specific validator or test contract where appropriate

## Repository locations involved
- `tests/`
- `tools/`
- `.github/workflows/ci.yml`
- `docs/testing/`

## Tools to check first
- `tools/run-quality-gates.mjs`
- `tools/validate-phase2-scaffolding.mjs`
- `tools/validate-docs-automation.mjs`

## Execution steps
1. Add or update validators for new Phase 2 config and documentation.
2. Add focused tests for tier helpers, entitlement behavior, and deferred module expectations.
3. Keep validation deterministic and lightweight.
4. Run the complete gate sequence before claiming the section complete.

## Validation steps
- `npm.cmd run test`
- `npm.cmd run test:services`
- `npm.cmd run validate:phase2`
- `npm.cmd run ci`

## Failure handling
Treat any gate failure as a stop signal. Fix the root cause before documenting success.

## Documentation updates required
- `docs/testing/test-strategy.md`
- `docs/testing/phase2-test-plan.md`

## Completion checklist
- [ ] new validators added where needed
- [ ] new behavior covered by tests
- [ ] evidence recorded in the summary

## Stop conditions
Stop if the section cannot be proven with current validators or if a failing gate is being rationalized away.
