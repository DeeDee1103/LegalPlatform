# Workflow: Frontend Shell

## Objective
Build the React + TypeScript shell with accessible, configuration-driven navigation and pizza-tracker workflow presentation.

## Why this matters for a defensible legal platform
The shell is the user-facing control surface. It must reflect only approved modules, expose clear workflow state, and remain accessible for legal operations teams.

## Required inputs
- approved UI requirements
- module registry state
- route plan and accessibility goals

## Repository locations involved
- `apps/web/`
- `packages/config/`
- `docs/user-guide/`

## Tools to check first
- `tools/validate-feature-flags.mjs`
- `tools/check-route-visibility.mjs`
- `tools/run-quality-gates.mjs`

## Exact execution sequence
1. Confirm Section A quality gates still pass.
2. Read the module registry before adding navigation.
3. Implement shell layout, theme toggle, skip-link accessibility, and tracker UI.
4. Hide disabled modules at the route and navigation layer.
5. Add component tests and route-flow shell coverage.
6. Run the route visibility tool and full quality gates.
7. Update user guide, architecture docs, and changelog.

## Validation sequence
- `npm.cmd run lint`
- `npm.cmd run typecheck:web`
- `npm.cmd run test:web`
- `npm.cmd run validate:routes`
- `npm.cmd run ci`

## Documentation updates required
- `docs/user-guide/end-user-guide.md`
- `docs/architecture/technical-diagram.md`
- `CHANGELOG.md`

## Known edge cases
- inaccessible tracker states
- stale nav state after module toggles
- disabled modules leaking through client-side route registration

## Failure recovery notes
Reduce to a minimal shell, verify the registry wiring, and add one navigation slice at a time.

## Completion checklist
- [ ] shell reflects only enabled modules
- [ ] tracker UI is accessible
- [ ] tests cover visibility and navigation behavior

## Stop conditions
Stop if backend auth, route enforcement, or accessibility validation is incomplete.
