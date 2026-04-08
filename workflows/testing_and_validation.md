# Workflow: Testing and Validation

## Objective
Run the required quality gates for the current section and stop if any gate fails.

## Why this matters for a defensible legal platform
Repeatable verification is required for auditability, confidence, and safe promotion across environments.

## Required inputs
- current section scope
- current code and docs
- list of required gates

## Repository locations involved
- root `package.json`
- `tests/`
- `tools/run-quality-gates.mjs`
- `.github/workflows/ci.yml`

## Tools to check first
- `tools/run-quality-gates.mjs`
- `tools/validate-feature-flags.mjs`
- `tools/validate-docs-links.mjs`

## Exact execution sequence
1. Install dependencies if the lockfile changed.
2. Run lint, typecheck, tests, and deterministic validations.
3. Review failures fully before changing code.
4. Fix one root cause at a time.
5. Re-run the full gate before claiming success.

## Validation sequence
- `npm.cmd run ci`
- CI workflow execution in GitHub

## Documentation updates required
- `docs/testing/test-strategy.md`
- `CHANGELOG.md` if behavior changed

## Known edge cases
- flaky tests
- partial validation runs reported as complete
- skipped docs checks

## Failure recovery notes
Capture the failing output, fix the underlying issue, and re-run the entire gate.

## Completion checklist
- [ ] all required gates ran
- [ ] failures were fixed and re-verified
- [ ] evidence is captured in the section summary

## Stop conditions
Stop if a required gate cannot be run or its output is inconclusive.
