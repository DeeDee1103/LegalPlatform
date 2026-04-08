# Phase 2 Roadmap

## Objective
Expand the platform from the validated Phase 1 foundation into a domain-aware, package-aware legal SaaS operating model without skipping validation gates.

## Business / legal context
Legal teams need a configurable platform that can be packaged by tier, scaled by module, and extended safely across intake, matters, contracts, compliance, privacy, investigations, and reporting. eDiscovery remains deferred until later review.

## Approved section order
1. 2A Platform operating model for legal domains
2. 2B Legal Intake & Matter Management
3. 2C Legal Hold Management
4. 2D Document & Knowledge Management
5. 2E Compliance & Regulatory Management
6. 2F Privacy & Data Protection
7. 2G Investigations & Forensics
8. 2H Contract Lifecycle Management
9. 2I Case & Litigation Management
10. 2J Legal Spend & Billing Management
11. 2K Legal Collaboration & Communication
12. 2L Reporting, Analytics & Dashboards
13. 2M Integration Layer enhancements
14. 2N AI / Automation Layer expansion

## Later phase
- Phase 3 = eDiscovery and advanced legal data operations

## Required inputs
- `CLAUDE.md`
- current `config/module-registry.json`
- `config/package-catalog.json`
- Section 2 charter and acceptance criteria

## Prerequisites
- Phase 1 Sections A-M are complete and validated
- docs automation and CI quality gates are passing
- no new section may begin until the current section is evidenced

## Repository locations involved
- `config/`
- `packages/contracts/`
- `packages/config/`
- `apps/web/`
- `agents/`
- `workflows/`
- `docs/`
- `tools/`

## Tools to check first
- `tools/validate-feature-flags.mjs`
- `tools/validate-docs-automation.mjs`
- `tools/run-quality-gates.mjs`
- `tools/validate-phase2-scaffolding.mjs`

## Execution steps
1. Confirm the current Phase 2 section and success criteria.
2. Update governance docs before broad code changes.
3. Extend the registry/contracts for tiers, entitlements, and domain group metadata.
4. Create the needed workflows, agents, and documentation scaffolds.
5. Add minimal validators/tests for the new Section 2A surface.
6. Run quality gates and document the evidence.
7. Stop and wait for approval before moving to the next section.

## Validation steps
- run `npm.cmd run validate:phase2`
- run `npm.cmd run test:services`
- run `npm.cmd run validate:docs:automation`
- run `npm.cmd run ci`

## Failure handling
- if a new package or domain field breaks type safety, revert to the smallest compatible schema
- if docs drift, regenerate `docs/README.md` and re-run docs validators
- if scope expands beyond the active section, stop and defer it to the next workflow

## Documentation updates required
- `README.md`
- `CHANGELOG.md`
- `docs/architecture/*`
- `docs/security/*`
- `docs/testing/*`
- `docs/user-guide/*`
- `docs/admin-guide/*`

## Completion checklist
- [ ] Phase 2 section status is explicit
- [ ] package-aware config scaffolding exists
- [ ] required workflows and agents exist
- [ ] docs and changelog are synchronized
- [ ] evidence is captured

## Stop conditions
Stop if any required validation fails, if eDiscovery becomes active unexpectedly, or if implementation pressure starts to skip the current section boundary.
