# Agent Catalog

## Purpose
This catalog records the bounded agents available for the legal platform repository, including the new Phase 2A domain and packaging roles.

## Core platform agents

| Agent | Primary responsibility | Orchestration role | Must not do |
| --- | --- | --- | --- |
| `architecture-agent` | repo and system structure | supporting | bypass docs or quality gates |
| `frontend-uiux-agent` | accessible shell UX and admin usability | supporting | treat client hiding as security |
| `backend-platform-agent` | services, gateway, shared platform boundaries | supporting | expose disabled modules |
| `database-agent` | persistence layer, schema boundaries, and data-access scaffolding | supporting | present scaffolded storage as production durability |
| `security-agent` | auth, RBAC, hardening, threat review | `reviewer` | waive controls without evidence |
| `qa-agent` | test gates and verification evidence | supporting | skip or hide failing tests |
| `documentation-agent` | keep docs and changelog accurate | supporting | document planned work as complete |
| `ai-orchestration-agent` | bounded AI orchestration design | `coordinator` | allow opaque legal-risk flows |
| `mcp-integration-agent` | provider abstraction and permissions | `executor` | enable unbounded tool access |
| `workflow-agent` | workflow discipline and stop conditions | `analyzer` | proceed past failed gates |

## Phase 2A package and domain agents

| Agent | Primary responsibility | Must not do |
| --- | --- | --- |
| `pricing-packaging-agent` | package tiers, add-ons, entitlement posture | present placeholder pricing as binding |
| `ui-ux-premium-agent` | premium shell and product-experience standards | weaken accessibility or overstate shipped UI |
| `intake-agent` | triage and routing workflows | guess missing legal context |
| `legal-hold-agent` | preservation and acknowledgement controls | issue or release holds automatically |
| `contracts-agent` | contract lifecycle and bounded review guidance | provide final legal advice |
| `compliance-agent` | policy, attestation, and evidence workflows | certify compliance without evidence |
| `privacy-agent` | privacy review and governance controls | expose sensitive data or skip review |
| `records-retention-agent` | retention and disposition planning | purge records automatically |
| `investigations-agent` | privileged investigation workflows | expose privileged findings without authorization |
| `case-management-agent` | dispute and litigation planning | automate external legal actions |
| `spend-management-agent` | billing and budget governance guidance | auto-approve invoices |
| `collaboration-agent` | shared workspace and handoff guardrails | leak privileged content through collaboration |
| `reporting-analytics-agent` | KPI framing and reporting posture | report unvalidated metrics as truth |
| `legal-knowledge-agent` | future-safe knowledge retrieval posture | fabricate precedent or legal facts |

See the individual definitions in [`../../agents/`](../../agents/) for full boundaries, inputs, outputs, and refusal rules.
