# Phase 2 Documentation Update Workflow

## Objective
Keep the architecture, security, admin, user, and legal-domain documentation aligned with the real Phase 2 state.

## Business / legal context
In a legal platform, misleading documentation creates operational and audit risk. Planned capabilities must be marked as planned until they are implemented and verified.

## Required inputs
- active section summary
- changed files list
- generated `docs/README.md`

## Prerequisites
- the implementation for the active section exists
- validation results are available for citation

## Repository locations involved
- `README.md`
- `CHANGELOG.md`
- `docs/architecture/`
- `docs/security/`
- `docs/testing/`
- `docs/user-guide/`
- `docs/admin-guide/`
- `docs/legal-domains/`

## Tools to check first
- `tools/generate-docs-index.mjs`
- `tools/validate-docs-links.mjs`
- `tools/validate-docs-automation.mjs`

## Execution steps
1. Update the root overview and changelog.
2. Update architecture and security references first.
3. Add or revise admin, user, and domain docs.
4. Regenerate `docs/README.md`.
5. Re-run docs validation.

## Validation steps
- `npm.cmd run docs:index`
- `npm.cmd run validate:docs`
- `npm.cmd run validate:docs:automation`

## Failure handling
If docs imply completed behavior that does not exist, rewrite them immediately to reflect the real scaffold state.

## Documentation updates required
This workflow updates documentation by design and must always finish with an updated `CHANGELOG.md`.

## Completion checklist
- [ ] docs match the implemented state
- [ ] required docs are present
- [ ] generated docs hub is refreshed

## Stop conditions
Stop if documentation cannot be kept truthful or if required docs are still missing.
