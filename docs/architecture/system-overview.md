# System Overview

## Current state
This repository implements the verified **Phase 1 / Sections A-M** baseline and has now entered **Phase 2 / Sections 2A-2C**. The current work extends the platform with legal-domain operating-model scaffolding, package-aware configuration metadata, pricing/catalog planning, a bounded database layer, the first active intake and matter-management shell experiences, and an admin-led legal-hold workspace while keeping the already-validated shell, gateway, security, orchestration, MCP, docs automation, and CI gates intact.

## WAT layers

1. **Workflows** in `workflows/` define the SOP and stop conditions.
2. **Agents** in `agents/` coordinate decisions and handoffs.
3. **Tools** in `tools/` execute deterministic validation and generation tasks.

## Foundation architecture

- `apps/web` contains the React + TypeScript shell with `AppShell`, `Sidebar`, `Header`, `WorkflowTracker`, and route registration driven from the registry.
- `services/` now includes `api-gateway`, `matter-service`, `document-service`, `compliance-service`, `audit-service`, and `orchestration-service` scaffolds, with the gateway serving `/api/health` and the orchestration service publishing bounded AI traces, MCP provider catalogs, tool-selection helpers, and local test-double responses.
- `packages/contracts` contains shared platform types for module access, service manifests, surfaces, roles, lifecycle metadata, and the Section I AI orchestration schema.
- `packages/config` resolves the authoritative `config/module-registry.json` into effective enabled/disabled and surface-specific access decisions.
- `packages/database` now provides the Phase 2B persistence scaffold for intake and matter records, plus typed workspace summary helpers.
- `packages/env` provides environment-aware runtime config for service scaffolds and gateway defaults.
- `packages/middleware` now provides the Section F auth, RBAC, and secure header baseline used by the gateway.
- `packages/auth` adds the Section H session token, scope, and revocation scaffolds that sit behind the gateway middleware and admin-facing auth experience.
- the repository currently uses a portable root + app install flow for validation in restricted Windows environments.
- `docs/` holds the evidence trail for architecture, security, testing, admin, and integration guidance, including [`backend-conventions.md`](./backend-conventions.md), while `docs/README.md` is now generated as the Section K documentation hub.
- `.github/workflows/ci.yml` now mirrors the local quality-gate sequence in GitHub Actions for push, pull request, and manual validation runs.

## Module visibility policy
The system is configuration-driven from the start.

Enabled now:
- `shell`
- `admin`
- `matter-management`
- `intake`
- `legal-hold`

Scaffolded but still disabled by feature flag:
- `contracts`
- `compliance`
- `investigations`
- `document-management`
- `case-litigation`
- `spend-billing`
- `collaboration`
- `privacy`
- `records-retention`
- `reporting`
- `ediscovery` *(deferred and hidden by default)*

Each module also declares:
- `defaultRoute`
- intended surfaces (`navigation`, `routes`, `dashboard`, `api`)
- allowed roles
- lifecycle and audit metadata
- `domainGroup`, `riskTier`, `minimumTier`, and `packageAvailability`
- whether preview overrides are permitted via environment configuration

## Quality posture for Sections A-M plus Phase 2A-2C
The current foundation, frontend shell, feature-flag registry, package scaffolding, database layer, microservice scaffolds, gateway HTTP layer, security/auth baseline, AI orchestration skeleton, MCP scaffold, documentation automation, CI/CD workflow validation, shell end-to-end coverage, and validation hardening expose repeatable local and CI gates for:
- lint
- root and web typecheck
- foundation, component, route-flow, gateway behavior, feature-flag access, and service scaffold tests
- module registry validation
- route visibility validation
- service scaffold validation
- gateway scaffold validation
- orchestration validation
- MCP scaffold validation
- auth baseline validation
- security baseline validation
- Phase 2A operating-model validation
- documentation validation
- documentation hub freshness validation
- CI workflow validation and evidence artifact capture
- browser-like shell end-to-end behavior validation

See the related diagram in [`technical-diagram.md`](./technical-diagram.md) and the process flow in [`process-workflow.md`](./process-workflow.md).
