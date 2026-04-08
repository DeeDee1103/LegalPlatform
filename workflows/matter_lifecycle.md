# Matter Lifecycle Workflow

## Objective
Document the scaffolded lifecycle for legal matters from intake through closure.

## Business / legal context
Matter management is the operating backbone for many legal teams and must support clear ownership, status transitions, and reporting.

## Required inputs
- matter type
- owner / team assignment
- linked intake or contract record
- target status model

## Prerequisites
- intake workflow exists
- matter module stays configuration-driven and auditable

## Repository locations involved
- `config/module-registry.json`
- `docs/legal-domains/matter-management.md`
- `docs/architecture/domain-map.md`

## Tools to check first
- `tools/validate-phase2-scaffolding.mjs`

## Execution steps
1. define matter states and owner handoff points
2. document links to contracts, holds, investigations, and reporting
3. keep permissions explicit for user vs admin behavior

## Validation steps
- verify the matter module remains package-aware and disabled by default
- verify docs do not overstate active matter automation

## Failure handling
If lifecycle rules are incomplete, default to a documented manual review step.

## Documentation updates required
- `docs/legal-domains/matter-management.md`
- `docs/admin-guide/module-configuration.md`

## Completion checklist
- [ ] state model is documented
- [ ] linked modules are identified
- [ ] permissions are described

## Stop conditions
Stop if matter state transitions would bypass required audit or human ownership.
