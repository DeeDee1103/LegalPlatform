# Case and Litigation Workflow

## Objective
Define the future-facing but bounded scaffold for case management, litigation support, deadlines, and outside counsel coordination.

## Business / legal context
Case and litigation work is privileged, deadline-driven, and often cross-functional. Any operating model must emphasize auditability and review.

## Required inputs
- case identifiers and team ownership
- linked matters and documents
- schedule/deadline assumptions
- outside counsel involvement

## Prerequisites
- enterprise-only access remains explicit
- privileged workflows require admin review and audit logging

## Repository locations involved
- `config/module-registry.json`
- `docs/legal-domains/case-management.md`
- `docs/architecture/domain-map.md`

## Tools to check first
- `tools/validate-phase2-scaffolding.mjs`
- `tools/validate-security-baseline.mjs`

## Execution steps
1. document the privileged case-workflow scaffold
2. map deadlines, hearings, and outside counsel touchpoints
3. define the review and escalation checkpoints

## Validation steps
- verify case/litigation remains enterprise-scoped and disabled by default
- verify docs avoid claiming live docket or filing integrations

## Failure handling
If privileged steps cannot be audited or explained, stop and defer the feature.

## Documentation updates required
- `docs/legal-domains/case-management.md`
- `docs/admin-guide/module-configuration.md`

## Completion checklist
- [ ] case workflow state model is documented
- [ ] privilege boundaries are explicit
- [ ] external integration assumptions are marked planned

## Stop conditions
Stop if the workflow would imply automated court or counsel actions without review.
