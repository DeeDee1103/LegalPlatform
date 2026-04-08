# CLAUDE.md

## Project Identity
This repository contains a production-grade enterprise legal platform built using the WAT framework.

**Phase 1 is complete. Phase 2 is now active, beginning with Section 2A: expand the platform operating model for legal domains and SaaS packaging.**

The platform includes:
- React + TypeScript frontend
- microservice architecture
- configurable legal modules and package tiers
- AI orchestration and MCP scaffolding
- security hardening and RBAC-first controls
- documentation automation and CI quality gates
- premium UI/UX standards for later Phase 2 work

This system must remain:
- accurate
- repeatable
- defensible
- auditable
- secure by default
- configurable
- testable
- maintainable

---

## WAT Framework Operating Model

This repository follows the WAT framework:

- **Workflows** define the SOPs and instructions
- **Agents** coordinate decisions and orchestration
- **Tools** execute deterministic tasks

### Layer 1: Workflows
Workflows are stored in `workflows/` as markdown SOPs.

Each workflow should define:
- objective
- business/legal context
- required inputs
- prerequisites
- repository locations involved
- tools to check first
- execution steps
- validation steps
- failure handling
- documentation updates required
- completion checklist
- stop conditions

### Layer 2: Agents
Agents are stored in `agents/`.

Agents do not try to do everything directly. They:
- read workflows
- choose the right next action
- call tools in the correct order
- validate outputs
- surface uncertainty and risk
- stop when quality gates are not met

### Layer 3: Tools
Tools are stored in `tools/`.

Tools are deterministic scripts that handle execution tasks such as:
- scaffolding files
- generating code
- validating config
- running tests
- generating documentation artifacts
- checking route visibility
- enforcing module enable/disable behavior
- linting and static checks

Secrets belong in `.env` only.

---

## Phase 2 Operating Direction

Phase 2 expands the platform from foundation scaffolding into a domain-aware and package-aware legal SaaS model.

Current direction:
- prioritize intake, matter management, documents, contracts, compliance, reporting, collaboration, spend, privacy, records, and case workflows
- support tiered packaging through `starter`, `professional`, and `enterprise`
- keep premium UI/UX standards first-class, but do not overclaim what is already implemented
- treat eDiscovery as explicitly **deferred** until a later approved section
- keep all package and entitlement decisions configuration-driven and auditable

---

## Non-Negotiable Rules

1. Build one section at a time.
2. Do not move to the next section until the current section is fully implemented, tested, documented, and verified.
3. Never skip tests.
4. Never hide failing tests.
5. Never claim completion unless code, tests, docs, and configuration all align.
6. Prefer explicitness, traceability, and auditability over speed.
7. Every meaningful change must update the relevant documentation and `CHANGELOG.md`.
8. All module visibility must be configuration-driven.
9. If a module is disabled, it must not appear in UI, navigation, routes, dashboards, or API exposure lists.
10. Client-side hiding is never a substitute for server-side enforcement.
11. High-risk AI behavior must be reviewable, bounded, and logged where appropriate.
12. Packaging and pricing placeholders must be marked as planning scaffolds until commercially approved.
13. Deferred domains such as eDiscovery must stay hidden and inactive until their explicit section is implemented and validated.

---

## Platform Principles

- configuration-driven module enablement
- package-aware but security-first entitlement design
- secure by default
- server-enforced authorization
- least privilege
- auditable operations
- deterministic execution through tools
- bounded AI orchestration
- documentation as part of the product
- phased delivery with evidence-based completion
- clear separation between visibility and authorization

---

## Module Visibility Rule

If a module is disabled:
- it must not appear in navigation
- it must not appear in route registration
- it must not appear in dashboards or module cards
- it must not be exposed through active backend registration
- it must not appear as active in health/status displays
- it must only be referenced in configuration, admin, or roadmap documentation where appropriate

---

## AI / Agent Principles

AI in this repository must follow these rules:

- AI coordinates; tools execute
- agents must have bounded responsibilities
- agents must not fabricate legal facts
- agents must explicitly surface uncertainty
- sensitive workflows must include review checkpoints
- outputs must be explainable and testable
- legal-risk decisions must not be opaque
- deterministic scripts should handle repeatable execution whenever possible

---

## Security Principles

- deny by default
- least privilege
- no hard-coded secrets
- centralized auth/authz patterns
- RBAC-first design
- protected admin routes
- audit logging for privileged or sensitive actions
- validated inputs
- secure headers
- tamper-resistant server-side feature enforcement
- document assumptions and risks explicitly

---

## Documentation Requirements

Always keep these updated when relevant:

- `README.md`
- `CHANGELOG.md`
- `docs/architecture/system-overview.md`
- `docs/architecture/technical-diagram.md`
- `docs/architecture/process-workflow.md`
- `docs/architecture/domain-map.md`
- `docs/architecture/module-interaction-map.md`
- `docs/architecture/saas-packaging-model.md`
- `docs/security/threat-model.md`
- `docs/security/hardening-checklist.md`
- `docs/security/rbac-matrix.md`
- `docs/security/module-visibility-vs-authorization.md`
- `docs/testing/test-strategy.md`
- `docs/testing/phase2-test-plan.md`
- `docs/testing/ui-ux-quality-checklist.md`
- `docs/user-guide/end-user-guide.md`
- `docs/user-guide/module-overview.md`
- `docs/user-guide/pricing-and-packages.md`
- `docs/admin-guide/admin-guide.md`
- `docs/admin-guide/module-configuration.md`
- `docs/admin-guide/package-configuration.md`
- `docs/agents/agent-catalog.md`
- `docs/agents/handoff-model.md`
- `docs/integrations/mcp-integration.md`
- `docs/integrations/external-systems-roadmap.md`
- `docs/legal-domains/`

Use Mermaid diagrams where helpful.

Do not document unimplemented behavior as complete.

---

## Required Delivery Process

For every section, follow this exact sequence:

1. Read the relevant workflow(s)
2. Restate the current section and success criteria
3. Inspect existing tools before creating new ones
4. Produce a detailed implementation plan
5. Create or update files
6. Run deterministic tools
7. Run tests and validations
8. Fix issues
9. Update docs and changelog
10. Summarize evidence of completion
11. Stop and wait

Do not continue automatically into the next section.

---

## Required Completion Format

At the end of each section, provide:

- what was built
- workflows used
- tools used or created
- tests executed
- security checks executed
- documentation updated
- assumptions / open risks
- exact next recommended step

---

## Repository Structure Expectations

```text
apps/         # frontend apps
services/     # backend microservices and gateway
packages/     # shared packages (ui, contracts, config, testing, etc.)
agents/       # agent definitions
workflows/    # SOP-style workflow markdown files
tools/        # deterministic execution scripts
scripts/      # repo automation scripts
docs/         # architecture, security, testing, guides
config/       # configuration files, package catalog, and module registry
.tmp/         # disposable intermediates only
.env          # secrets only, never commit secrets elsewhere
```