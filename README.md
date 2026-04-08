# Legal Platform

Production-grade enterprise legal platform foundation built using the **WAT framework** (**W**orkflows, **A**gents, **T**ools).

> **Current status:** Phase 1 / **Sections A-M** are implemented and verified. **Phase 2 / Sections 2A-2C** are now active, adding the legal-domain operating model, package-aware configuration scaffolding, pricing/catalog planning, the first enabled intake and matter-management workspaces, and an admin-led legal-hold pilot with a bounded database layer. eDiscovery remains explicitly deferred.

## Phase 2 status

### Section 2A adds:

- package tiers and add-on planning in `config/package-catalog.json`
- richer module metadata for domain groups, risk tiers, package eligibility, and AI-assist boundaries
- new Phase 2 workflows and domain-aware agents under `workflows/` and `agents/`
- architecture, security, testing, admin, user, and legal-domain documentation scaffolds for the next delivery stages

### Section 2B adds:

- enabled `intake` and `matter-management` routes in the shell for the intended roles
- a shared `packages/database/` scaffold with seeded intake and matter records
- new Phase 2B pages, route wiring, and validation for the first active legal operations workspace

### Section 2C adds:

- enabled the admin-led `legal-hold` route in the shell for preservation notice tracking and acknowledgement follow-up
- extended the shared `packages/database/` scaffold with seeded `legal_holds` records and summary helpers
- added a dedicated Phase 2C workflow, tests, and documentation for auditable legal-hold operations

## Phase 1 status

### Section A established:

- monorepo and workspace conventions
- `apps/`, `services/`, `packages/`, `config/`, `agents/`, `workflows/`, `tools/`, `scripts/`, `docs/`, and `.tmp/`
- configuration-driven module registry with secure defaults
- deterministic repo validation tools
- initial agent and workflow definitions
- CI scaffold and local quality gates

### Section B added:

- React + TypeScript frontend shell in `apps/web/`
- configuration-driven sidebar navigation and route registration
- accessible pizza-tracker workflow UI with dark mode support
- dashboard, admin, and not-found pages with component and route-flow tests

### Section C added:

- richer module registry metadata including descriptions, default routes, lifecycle state, and feature-flag policy
- role-aware access helpers for navigation, routes, dashboard, and API exposure
- controlled environment-preview overrides for scaffolded modules
- admin-facing feature-flag summary cards and registry audit details

### Section D added:

- backend microservice scaffolds for matter, document, compliance, and audit domains
- shared environment-aware runtime config helpers in `packages/env/`
- typed service manifests, health snapshots, and audit-event placeholders
- deterministic validation for service scaffold integrity and gateway exposure mapping

### Section E added:

- a registry-driven API gateway HTTP scaffold in `services/api-gateway/src/server.ts`
- `/api/health` endpoint and bounded JSON responses for registered module routes
- deterministic handling for allowed, blocked, missing, and method-mismatch gateway requests
- audit-aware gateway response metadata and dedicated `validate:gateway` checks

### Section F added:

- server-side auth and RBAC scaffolding for the gateway using local bearer-token validation in `packages/middleware/`
- secure response headers and in-memory rate limiting for the gateway entry point
- audit-aware blocking for unauthorized, forbidden, and rate-limited requests

### Section G added:

- root-level gateway and service behavior tests in `tests/gateway-scaffold.test.ts`, `tests/service-scaffolds.test.ts`, and `tests/security-baseline.test.ts`
- a deterministic `test:services` runner at `tools/run-service-tests.mjs`
- stronger verification that manifests, health snapshots, audit events, hidden route handling, and security responses remain aligned

### Section H added:

- configuration-driven role and scope definitions in `config/role-permissions.json`
- scaffolded session token generation, validation, expiry, and revocation checks in `packages/auth/`
- an auth-aware shell session experience with guest, user, and admin demo states in the web header
- durable audit-store scaffolding in `services/audit-service/` and dedicated `validate:auth` checks

### Section I added:

- an internal `services/orchestration-service/` scaffold for bounded AI request tracing and review checkpoints
- AI-specific contracts and trace types for orchestration roles, decisions, checkpoints, and MCP provider config
- a safe-by-default local MCP provider registry test double with no live provider enablement
- deterministic `validate:orchestration` checks plus new orchestration behavior tests

### Section J added:

- an MCP provider abstraction with `LocalTestDoubleProvider` in `services/orchestration-service/src/provider.ts`
- deterministic provider selection, health, catalog, and tool-invocation scaffolds in `services/orchestration-service/src/mcp-registry.ts`
- a dedicated `validate:mcp` quality gate plus `tests/mcp-integration.test.ts` for provider behavior coverage
- new interface guidance in `docs/integrations/mcp-provider-interface.md`

### Section K added:

- a generated documentation hub in `docs/README.md` driven by `tools/generate-docs-index.mjs`
- deterministic freshness validation in `tools/validate-docs-automation.mjs`
- repository-level coverage tracking for required architecture, security, testing, admin, and integration references
- new documentation automation tests in `tests/documentation-automation.test.ts`

### Section L added:

- a strengthened GitHub Actions workflow in `.github/workflows/ci.yml` for `push`, `pull_request`, and `workflow_dispatch`
- multi-runner CI execution on `ubuntu-latest` and `windows-latest` using the full repo quality-gate command
- artifact capture for `.tmp/service-test-report.json` and the generated `docs/README.md` hub
- a local `validate:ci-workflow` gate plus `tests/ci-quality-gates.test.ts` to keep the pipeline contract from drifting

### Section M added:

- browser-like shell end-to-end tests in `apps/web/src/__tests__/ShellE2E.test.tsx`
- verified guest/admin session transitions, sidebar navigation, disabled-route recovery, and theme persistence flows
- a dedicated `test:web:e2e` command plus `validate:shell-e2e` quality gate for ongoing protection against shell regressions

## Repository layout

```text
apps/       frontend applications, including the React shell
services/   backend microservice scaffolds and gateway components
packages/   shared config, contracts, and environment packages
config/     module registry and environment-aware config
docs/       architecture, security, testing, admin, user, and integration docs
agents/     bounded orchestration definitions
workflows/  SOP-style implementation workflows
tools/      deterministic validation and generation tools
scripts/    repeatable helper scripts for local setup
.tmp/       disposable intermediates only
```

## Quick start

1. Install root dependencies:
   ```powershell
   npm.cmd install
   ```
2. Install the web app dependencies:
   ```powershell
   Set-Location apps/web
   npm.cmd install
   Set-Location ../..
   ```
3. Start the frontend locally:
   ```powershell
   Set-Location apps/web
   npm.cmd run dev -- --host 127.0.0.1 --port 4174
   ```
4. Or run the full active quality-gate flow:
   ```powershell
   Set-Location ../..
   npm.cmd run ci
   ```

> The repository currently uses a **portable root + app install flow** rather than symlinked workspaces so it remains reliable in restricted Windows environments.

## Module defaults

The authoritative registry is `config/module-registry.json`.

Enabled by default:
- `shell`
- `admin`
- `matter-management`
- `intake`
- `legal-hold`

Scaffolded but disabled by default:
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

The registry now stores:
- intended route and dashboard surfaces
- per-module default routes
- role visibility rules
- feature-flag lifecycle metadata
- `domainGroup`, `riskTier`, `minimumTier`, and `packageAvailability`
- AI-assist capability hints and whether environment-preview overrides are allowed

Disabled modules still must not appear in navigation, routes, dashboards, or API exposure until enabled through configuration and backed by server-side enforcement. Package eligibility is not automatic runtime activation.

## Available commands

| Command | Purpose |
| --- | --- |
| `npm.cmd run lint` | Static linting for repo and frontend source files |
| `npm.cmd run typecheck` | Root TypeScript validation for shared packages and services |
| `npm.cmd run test` | Structural foundation checks for repo scaffolding and core docs |
| `npm.cmd run test:services` | Gateway and backend scaffold behavior tests |
| `npm.cmd run typecheck:web` | Frontend shell typecheck |
| `npm.cmd run test:web` | Frontend component, route-flow, and shell behavior tests |
| `npm.cmd run test:web:e2e` | Run the browser-like end-to-end shell behavior suite |
| `npm.cmd run validate:registry` | Enforce module flag rules |
| `npm.cmd run validate:routes` | Verify disabled modules are absent from active routes |
| `npm.cmd run validate:services` | Verify service scaffolds and gateway exposure mapping |
| `npm.cmd run validate:gateway` | Verify the gateway HTTP scaffold, health route, and request handlers |
| `npm.cmd run validate:orchestration` | Verify the Section I orchestration contracts, service scaffold, MCP registry, and AI design doc |
| `npm.cmd run validate:mcp` | Verify the Section J provider abstraction, registry helpers, and MCP interface documentation |
| `npm.cmd run validate:auth` | Verify the Section H role matrix, session token, auth shell, and audit-store scaffold |
| `npm.cmd run validate:security` | Verify the auth, RBAC, secure header, and rate limiting scaffold |
| `npm.cmd run validate:phase2` | Verify the Phase 2A-2C package, workflow, database, legal-hold, agent, and deferred-module scaffold |
| `npm.cmd run validate:docs` | Verify required docs exist and links resolve |
| `npm.cmd run validate:docs:automation` | Verify the generated docs hub is current |
| `npm.cmd run validate:ci-workflow` | Verify the GitHub Actions CI/CD workflow contract |
| `npm.cmd run validate:shell-e2e` | Verify the shell end-to-end test contract |
| `npm.cmd run docs:index` | Regenerate the docs hub/index |
| `npm.cmd run ci` | Run all active quality gates, including the Phase 2A-2C scaffold validator |

## Conventions

- Use **kebab-case** for directories and workflow files.
- Use **PascalCase** for React components once UI work begins.
- Use **camelCase** for functions and variables.
- Keep secrets in `.env` only.
- Use `LP_ENABLE_MODULES`, `LP_DISABLE_MODULES`, `VITE_ENABLE_MODULES`, `VITE_DISABLE_MODULES`, and `VITE_PREVIEW_ROLE` for controlled preview behavior only.
- Use `LP_ADMIN_TOKEN`, `LP_USER_TOKEN`, `TOKEN_ROTATION_DAYS`, `TOKEN_REVOCATION_LIST`, `GATEWAY_RATE_LIMIT_MAX_REQUESTS`, `GATEWAY_RATE_LIMIT_WINDOW_MS`, `ORCHESTRATION_MCP_PROVIDERS`, `DATABASE_URL`, `DATABASE_POOL_MAX`, and `DATABASE_SSL_MODE` only for the local scaffolds and controlled validation flows.
- Do not surface disabled modules in any active UI or backend exposure path.
- Update docs and `CHANGELOG.md` with every meaningful change.

## WAT operating model

- **Workflows** define the SOP.
- **Agents** decide the next safe step.
- **Tools** execute deterministic tasks and validations.

See `CLAUDE.md` and `docs/architecture/system-overview.md` for the governing repository contract.
