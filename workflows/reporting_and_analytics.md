# Reporting and Analytics Workflow

## Objective
Document the reporting scaffold for operational visibility, executive insights, and package-aware usage summaries.

## Business / legal context
Reporting should help legal leaders understand workload, risk, and adoption without misrepresenting incomplete data.

## Required inputs
- module activity summaries
- audit counts and service health signals
- package tier and module enablement context

## Prerequisites
- reporting remains a scaffolded module
- metrics are labeled clearly as baseline, preview, or future

## Repository locations involved
- `config/module-registry.json`
- `docs/legal-domains/reporting-analytics.md`
- `docs/architecture/saas-packaging-model.md`

## Tools to check first
- `tools/validate-docs-automation.mjs`
- `tools/validate-phase2-scaffolding.mjs`

## Execution steps
1. define the baseline reporting categories
2. describe package-aware summaries and admin-facing visibility
3. distinguish implemented metrics from future analytics ambitions

## Validation steps
- verify reporting is still disabled by default
- verify documentation labels all forecasted metrics as planned

## Failure handling
If metrics are incomplete, present them as placeholders rather than authoritative KPIs.

## Documentation updates required
- `docs/legal-domains/reporting-analytics.md`
- `docs/user-guide/module-overview.md`

## Completion checklist
- [ ] reporting categories are documented
- [ ] package context is included
- [ ] future analytics work is clearly marked planned

## Stop conditions
Stop if reporting claims live operational insight that the product does not yet produce.
