# Intake and Triage Workflow

## Objective
Define how requests enter the platform, get normalized, and move into matter or service workflows.

## Business / legal context
Intake is often the first point of trust for business users. The workflow must capture the right details, route appropriately, and leave an audit trail.

## Required inputs
- intake request metadata
- requester identity and role
- routing rules and service ownership

## Prerequisites
- `intake` and `matter-management` module definitions exist
- auth and audit scaffolds remain active

## Repository locations involved
- `config/module-registry.json`
- `packages/config/`
- `apps/web/`
- `docs/legal-domains/intake.md`

## Tools to check first
- `tools/validate-feature-flags.mjs`
- `tools/validate-phase2-scaffolding.mjs`

## Execution steps
1. capture request category, urgency, and business context
2. determine whether the item should remain intake-only or become a matter
3. log routing decisions and expose the minimal next-state metadata
4. keep AI support bounded to summarization and prioritization hints

## Validation steps
- verify intake remains disabled by default unless explicitly enabled
- verify tier and role metadata align with the registry

## Failure handling
If triage logic becomes ambiguous, route to human review rather than guessing.

## Documentation updates required
- `docs/legal-domains/intake.md`
- `docs/user-guide/module-overview.md`

## Completion checklist
- [ ] intake data contract is defined
- [ ] routing intent is documented
- [ ] audit expectations are explicit

## Stop conditions
Stop if business routing rules are not available or if the workflow would imply unreviewed legal advice.
