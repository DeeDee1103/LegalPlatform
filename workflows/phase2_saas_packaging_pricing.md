# Phase 2 SaaS Packaging and Pricing

## Objective
Define the configuration scaffolding for legal SaaS tiers, entitlements, add-ons, and package-aware module visibility.

## Business / legal context
Commercial packaging must stay aligned with what the product can actually enable. Package names may be market-facing, but access must still be enforced by configuration and server-side authorization.

## Required inputs
- `config/package-catalog.json`
- `config/module-registry.json`
- package/tier types in `packages/contracts/`
- role/scope definitions in `config/role-permissions.json`

## Prerequisites
- shared contracts compile cleanly
- enabled modules remain hidden unless explicitly turned on
- pricing placeholders are marked non-binding

## Repository locations involved
- `config/package-catalog.json`
- `packages/contracts/src/index.ts`
- `packages/config/src/index.ts`
- `apps/web/src/lib/moduleRegistry.ts`
- `docs/architecture/saas-packaging-model.md`

## Tools to check first
- `tools/validate-feature-flags.mjs`
- `tools/validate-phase2-scaffolding.mjs`

## Execution steps
1. Define the tier model (`starter`, `professional`, `enterprise`) and package notes.
2. Add module metadata for `minimumTier`, `packageAvailability`, and `domainGroup`.
3. Add config helpers that can answer tier and entitlement questions safely.
4. Keep pricing content honest: planning scaffold only, not production billing logic.
5. Document package boundaries for admins and end users.

## Validation steps
- verify every module has a valid package tier assignment
- confirm eDiscovery remains deferred and hidden by default
- verify new helpers are covered by tests

## Failure handling
If package metadata causes route or visibility regressions, restore the previous route behavior first and then add tier helpers incrementally.

## Documentation updates required
- `docs/architecture/saas-packaging-model.md`
- `docs/user-guide/pricing-and-packages.md`
- `docs/admin-guide/package-configuration.md`

## Completion checklist
- [ ] package catalog created
- [ ] contracts and config helpers updated
- [ ] tier-aware tests pass
- [ ] non-binding pricing note is present

## Stop conditions
Stop if package labels imply unavailable functionality or if pricing is presented as a live billing commitment.
