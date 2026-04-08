# Workflow: Bootstrap Monorepo

## Objective
Create and verify the monorepo foundation for the legal platform without advancing into feature implementation.

## Why this matters for a defensible legal platform
A predictable repository structure, repeatable quality gates, and configuration-first defaults are prerequisites for auditability, security reviews, and safe phased delivery.

## Required inputs
- `CLAUDE.md`
- current section scope and acceptance criteria
- target runtime versions for Node.js and npm

## Repository locations involved
- root config files
- `apps/`
- `services/`
- `packages/`
- `config/`
- `docs/`
- `agents/`
- `workflows/`
- `tools/`
- `scripts/`

## Tools to check first
- `tools/run-quality-gates.mjs`
- `tools/validate-feature-flags.mjs`
- `tools/validate-docs-links.mjs`
- `tools/generate-docs-index.mjs`

## Exact execution sequence
1. Read `CLAUDE.md` and this workflow.
2. Inspect `tools/` and reuse existing deterministic scripts when possible.
3. Establish root package/workspace configuration.
4. Create the required top-level directories and placeholder packages.
5. Add the module registry with secure defaults.
6. Add workflows, agent definitions, and baseline docs.
7. Generate the docs index.
8. Run install plus all quality gates.
9. Fix any failures before claiming completion.

## Validation sequence
1. `npm.cmd install`
2. `npm.cmd run lint`
3. `npm.cmd run typecheck`
4. `npm.cmd run test`
5. `npm.cmd run validate:registry`
6. `npm.cmd run validate:docs`

## Documentation updates required
- `README.md`
- `CHANGELOG.md`
- `docs/architecture/system-overview.md`
- `docs/testing/test-strategy.md`

## Known edge cases
- On Windows PowerShell, use `npm.cmd` instead of `npm` when execution policy blocks `npm.ps1`.
- Some Windows environments block symlinked package-manager workspaces; keep the Section A install root-managed until that constraint is removed.
- Empty repositories require placeholder packages so the monorepo structure remains explicit from day one.
- Disabled modules must remain hidden from both UI placeholders and backend exposure placeholders.

## Failure recovery notes
- If install fails, verify Node/npm versions and workspace package names.
- If validation fails, fix the root cause instead of bypassing the gate.
- If docs links break, update links or create the missing file before proceeding.

## Completion checklist
- [ ] workspace installs successfully
- [ ] WAT directories exist
- [ ] quality gates pass
- [ ] docs and changelog reflect the current repo state
- [ ] completion summary includes evidence and next step

## Stop conditions
Stop immediately after Section A evidence is collected. Do not begin the frontend shell or other Phase 1 sections.
