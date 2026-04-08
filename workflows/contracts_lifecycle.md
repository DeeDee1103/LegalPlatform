# Contracts Lifecycle Workflow

## Objective
Describe the scaffolded contract lifecycle path from request to review, negotiation, approval, and obligation tracking.

## Business / legal context
Contract review is a high-value workflow for in-house teams, but any AI support must remain bounded, reviewable, and explainable.

## Required inputs
- contract request details
- document source and metadata
- approval path and fallback reviewers
- policy / playbook references

## Prerequisites
- document-management and matter scaffolds exist
- AI review is treated as assistive, not final legal judgment

## Repository locations involved
- `config/module-registry.json`
- `docs/legal-domains/contracts-lifecycle-management.md`
- `docs/integrations/mcp-integration.md`

## Tools to check first
- `tools/validate-orchestration.mjs`
- `tools/validate-phase2-scaffolding.mjs`

## Execution steps
1. define request intake and document association
2. define clause review and approval checkpoints
3. document obligation tracking and reporting handoffs
4. keep AI outputs bounded to summaries, clause flags, and recommendations

## Validation steps
- verify contracts are package-aware and require review scopes
- verify docs do not claim live negotiation automation

## Failure handling
If policy or playbook references are missing, require human review instead of inferred guidance.

## Documentation updates required
- `docs/legal-domains/contracts-lifecycle-management.md`
- `docs/architecture/module-interaction-map.md`

## Completion checklist
- [ ] review checkpoints are documented
- [ ] AI boundaries are explicit
- [ ] reporting handoff is described

## Stop conditions
Stop if the workflow would represent AI output as final legal advice.
