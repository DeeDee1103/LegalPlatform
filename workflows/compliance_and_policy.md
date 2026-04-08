# Compliance and Policy Workflow

## Objective
Capture the scaffold for compliance tracking, attestations, linked investigations, and policy governance.

## Business / legal context
Compliance operations require defensible records, versioned policies, and a clear line between visibility, enforcement, and evidence.

## Required inputs
- policy/control inventory
- attestation cadence
- linked evidence sources
- escalation path

## Prerequisites
- audit service and security baseline are intact
- compliance scope remains review-driven and evidence-based

## Repository locations involved
- `config/module-registry.json`
- `docs/legal-domains/compliance.md`
- `docs/security/threat-model.md`

## Tools to check first
- `tools/validate-security-baseline.mjs`
- `tools/validate-phase2-scaffolding.mjs`

## Execution steps
1. define controls, attestations, and issue states
2. identify escalation links into investigations and reporting
3. document how AI may summarize evidence without making compliance determinations

## Validation steps
- verify compliance remains disabled by default
- verify the reporting and audit relationships are documented

## Failure handling
Escalate to human review if evidence quality is insufficient or regulatory interpretation is unclear.

## Documentation updates required
- `docs/legal-domains/compliance.md`
- `docs/security/hardening-checklist.md`

## Completion checklist
- [ ] policy workflow is documented
- [ ] escalation path is explicit
- [ ] evidence handling is described

## Stop conditions
Stop if the workflow would claim compliance certification without actual controls and evidence.
