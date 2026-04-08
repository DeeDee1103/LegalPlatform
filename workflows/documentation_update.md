# Workflow: Documentation Update

## Objective
Keep repository documentation synchronized with the implemented system state.

## Why this matters for a defensible legal platform
Legal and enterprise systems require clear, current documentation so reviewers can understand what exists, what is planned, and what remains gated.

## Required inputs
- actual implementation status
- changed files and behaviors
- architecture impacts

## Repository locations involved
- `README.md`
- `CHANGELOG.md`
- `docs/`
- `workflows/`

## Tools to check first
- `tools/generate-docs-index.mjs`
- `tools/validate-docs-links.mjs`

## Exact execution sequence
1. Update the user-facing README and changelog.
2. Update the affected architecture, security, testing, admin, and user docs.
3. Regenerate the docs index.
4. Validate markdown links and file presence.
5. Ensure planned behavior is marked as planned, not complete.

## Validation sequence
- `npm.cmd run docs:index`
- `npm.cmd run validate:docs`

## Documentation updates required
This workflow itself governs the documentation set.

## Known edge cases
- documenting planned behavior as implemented
- broken internal links
- stale diagrams after repo changes

## Failure recovery notes
Correct the inaccurate statement, regenerate indexes, and re-run docs validation.

## Completion checklist
- [ ] docs describe the current repo honestly
- [ ] links resolve
- [ ] changelog entry exists for meaningful changes

## Stop conditions
Stop if documentation does not match the implementation or validation output.
