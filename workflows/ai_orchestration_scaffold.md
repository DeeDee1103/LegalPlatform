# Workflow: AI Orchestration Scaffold

## Objective
Define the bounded orchestration model for AI-assisted platform behavior before enabling higher-risk flows.

## Why this matters for a defensible legal platform
AI must be explainable, reviewable, and constrained so legal-risk decisions are never opaque or uncontrolled.

## Required inputs
- target orchestration scope
- review checkpoints
- audit and tracing requirements

## Repository locations involved
- `agents/`
- `docs/agents/`
- `docs/architecture/`
- future orchestration services under `services/`

## Tools to check first
- existing workflow and docs validation tools
- future orchestration validation tools once added

## Exact execution sequence
1. Define bounded agent roles and refusal rules.
2. Separate orchestration from deterministic execution tools.
3. Require visible execution traces and review checkpoints.
4. Document handoff rules between orchestration and platform services.
5. Add tests before enabling business-critical AI behavior.

## Validation sequence
- workflow review
- service tests
- audit log review
- security and documentation review

## Documentation updates required
- `docs/agents/agent-catalog.md`
- `docs/architecture/system-overview.md`
- `CHANGELOG.md`

## Known edge cases
- agents acting outside defined scope
- missing review checkpoints for high-impact actions
- undocumented prompts or hidden dependencies

## Failure recovery notes
Disable the AI capability, document the gap, and add the missing control before retrying.

## Completion checklist
- [ ] agent roles are bounded
- [ ] review checkpoints are explicit
- [ ] orchestration remains traceable and testable

## Stop conditions
Stop if AI behavior is not auditable, bounded, or test-covered.
