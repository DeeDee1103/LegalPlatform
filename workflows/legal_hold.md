# Legal Hold Workflow

## Objective
Define the legal-hold operating scaffold for preservation notices, acknowledgements, and compliance checkpoints.

## Business / legal context
Legal hold activity is high-risk and must be auditable, intentional, and reviewable.

## Required inputs
- triggering event or matter
- custodian list
- preservation instructions
- acknowledgement tracking expectations

## Prerequisites
- admin and audit scaffolds are working
- hold issuance is not treated as a lightweight notification feature

## Repository locations involved
- `config/module-registry.json`
- `docs/legal-domains/legal-hold.md`
- `docs/security/module-visibility-vs-authorization.md`

## Tools to check first
- `tools/validate-security-baseline.mjs`
- `tools/validate-phase2-scaffolding.mjs`

## Execution steps
1. define who may initiate, approve, and monitor holds
2. identify required audit events and escalation points
3. separate hold visibility from actual preservation enforcement

## Validation steps
- verify the module remains disabled until explicitly enabled
- verify admin scopes and audit expectations are documented

## Failure handling
Stop and escalate if the workflow would imply automated preservation without human oversight.

## Documentation updates required
- `docs/legal-domains/legal-hold.md`
- `docs/security/rbac-matrix.md`

## Completion checklist
- [ ] custody and acknowledgement flow is documented
- [ ] review checkpoints are present
- [ ] audit expectations are explicit

## Stop conditions
Stop if privileged actions are not reviewable or logged.
