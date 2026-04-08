# Changelog

All notable changes to this repository will be documented in this file.

## [0.16.0] - 2026-04-07

### Added — Phase 2 / Section 2C: Legal Hold Management

- added `apps/web/src/pages/LegalHoldPage.tsx`, `apps/web/src/data/legalHoldDemo.ts`, and `tests/phase2c-legal-hold.test.ts` for the first admin-led legal-hold workspace scaffold
- added `workflows/phase2c_legal_hold_management.md` to document the Section 2C delivery sequence, validation steps, and stop conditions
- extended the shared database layer with seeded `legal_holds` records and summary helpers for acknowledgement and approval tracking

### Changed
- enabled `legal-hold` in `config/module-registry.json`, wired it into the shell router/sidebar/dashboard, and aligned the matter-service exports with the new persistence helpers
- updated the README, legal-domain docs, security/testing references, validation tooling, and changelog to reflect the verified Phase 2A-2C state

## [0.15.0] - 2026-04-07

### Added — Phase 2 / Section 2B: Legal Intake & Matter Management

- added `packages/database/` and `docs/architecture/database-layer.md` for the new bounded persistence scaffold supporting intake and matter data
- added `apps/web/src/pages/IntakePage.tsx`, `apps/web/src/pages/MatterManagementPage.tsx`, and Phase 2B tests for the first active legal operations workspaces
- added `workflows/phase2b_intake_matter_management.md` and a new `database-agent` for explicit persistence ownership

### Changed
- enabled `intake` and `matter-management` in `config/module-registry.json` and wired them into the shell router, sidebar, dashboard, admin view, and matter-service scaffold
- updated the README, roadmap, legal-domain docs, validation tooling, and changelog to reflect the user-approved Phase 2 ordering and the new data-backed 2B state

## [0.14.0] - 2026-04-07

### Added — Phase 2 / Section 2A: Legal-Domain and SaaS Operating Model Scaffold

- added `config/package-catalog.json`, `tests/phase2-operating-model.test.ts`, and `tools/validate-phase2-scaffolding.mjs` for package-aware planning and deterministic Section 2A validation
- added Phase 2 workflows under `workflows/` for roadmap, SaaS packaging, premium UI/UX standards, testing/docs discipline, and the initial legal-domain operating model set
- added new domain-aware agent definitions under `agents/` plus new Phase 2 architecture, security, testing, admin, user, integration, and legal-domain documentation scaffolds

### Changed
- upgraded `config/module-registry.json`, `config/role-permissions.json`, `packages/contracts/`, `packages/config/`, `apps/web/src/lib/moduleRegistry.ts`, and the gateway/orchestration mappings to understand package tiers, domain groups, and deferred-module posture
- updated `README.md`, `CLAUDE.md`, the docs index requirements, and the repo quality-gate command so the Phase 2A operating model remains evidence-driven and honest about what is still planned

## [0.13.0] - 2026-04-07

### Added — Phase 1 / Section M: End-to-End Tests for Shell Behavior

- added `apps/web/src/__tests__/ShellE2E.test.tsx` for browser-like guest/admin navigation, disabled-route recovery, and theme persistence coverage
- added `tools/run-web-e2e-tests.mjs` and `tools/validate-shell-e2e.mjs`, plus root and web package scripts for `test:web:e2e` and `validate:shell-e2e`

### Changed
- wired the new shell end-to-end checks into the repo quality gates and synchronized the README, testing strategy, user guide, architecture docs, and generated docs hub with the completed Phase 1 state

## [0.12.0] - 2026-04-07

### Added — Phase 1 / Section L: CI/CD Quality Gates

- added `tools/validate-ci-workflow.mjs` and `tests/ci-quality-gates.test.ts` to verify the GitHub Actions pipeline contract locally
- upgraded `.github/workflows/ci.yml` to run on `push`, `pull_request`, and `workflow_dispatch` across `ubuntu-latest` and `windows-latest`
- added evidence artifact capture for `.tmp/service-test-report.json` and `docs/README.md`

### Changed
- wired `validate:ci-workflow` into `package.json` and `tools/run-quality-gates.mjs` so CI workflow drift fails the repo gates
- synchronized the README, system overview, testing strategy, security docs, admin guide, and bootstrap script with the Section L state

## [0.11.0] - 2026-04-07

### Added — Phase 1 / Section K: Documentation Automation

- added `tools/validate-docs-automation.mjs` and `tests/documentation-automation.test.ts` to verify generated docs-hub freshness and required-reference coverage
- upgraded `tools/generate-docs-index.mjs` to build a categorized documentation hub with automation commands and required-doc status tracking

### Changed
- wired `validate:docs:automation` into `package.json` and `tools/run-quality-gates.mjs` so stale generated docs fail the quality gates
- synchronized `docs/README.md`, `README.md`, `docs/architecture/system-overview.md`, `docs/architecture/process-workflow.md`, `docs/testing/test-strategy.md`, `docs/admin-guide/admin-guide.md`, and `tools/README.md` with the Section K state

## [0.10.0] - 2026-04-07

### Added — Phase 1 / Section J: MCP Integration Scaffold

- added `services/orchestration-service/src/provider.ts` with the `LocalTestDoubleProvider` abstraction and bounded MCP tool request/response handling
- added `tests/mcp-integration.test.ts` and `tools/validate-mcp-scaffold.mjs` for deterministic MCP provider validation and behavior coverage
- added `docs/integrations/mcp-provider-interface.md` to document the provider contract and safety rules

### Changed
- upgraded `services/orchestration-service/src/mcp-registry.ts` and `src/index.ts` to expose provider catalog, tool selection, health, and local test-double invocation hooks
- synchronized the README, system overview, admin guide, security checklist, testing strategy, and services/tools indexes with the Section J state

## [0.9.0] - 2026-04-07

### Added — Phase 1 / Section I: AI Orchestration Skeleton

- added `services/orchestration-service/` for bounded AI request tracing, review checkpoints, and safe-by-default MCP registry initialization
- added `packages/contracts/src/ai.ts` and shared orchestration types for AI requests, checkpoints, decisions, and MCP provider config
- added `tools/validate-orchestration.mjs` and `tests/ai-orchestration.test.ts` for deterministic orchestration validation and behavior coverage
- added `docs/architecture/ai-design.md` to document the bounded AI orchestration model and stop conditions

### Changed
- updated the gateway and service catalog to register the new orchestration service scaffold without exposing live AI behavior
- synchronized the README, architecture, testing, agent catalog, and MCP integration docs with the Section I baseline state

## [0.8.0] - 2026-04-07

### Added — Phase 1 / Section H: Authentication and Authorization Baseline

- added `packages/auth/` with scaffolded session token generation, validation, expiry, and revocation helpers
- added `config/role-permissions.json` for the configuration-driven role/scope matrix and `tools/validate-auth-baseline.mjs` for deterministic auth validation
- added `tests/auth-baseline.test.ts` and `apps/web/src/__tests__/AuthSession.test.tsx` to verify session claims, scope enforcement, and guest/admin shell behavior
- added `workflows/auth_baseline.md` to document the Section H SOP and stop conditions

### Changed
- upgraded the web shell to expose guest, user, and admin demo-session states while keeping privileged UI routes hidden by default
- upgraded gateway and audit scaffolds to persist auth-related audit events through the Section H durable-store contract
- synchronized the README, architecture, testing, admin, and security docs with the auth/authz baseline state

## [0.7.0] - 2026-04-07

### Added — Phase 1 / Section F: Security Baseline Scaffold

- added `packages/middleware/` with local bearer-token validation, RBAC helpers, and secure response header generation
- added `services/api-gateway/src/rate-limit.ts` for the in-memory Section F rate limiting scaffold
- added `tools/validate-security-baseline.mjs` and wired `validate:security` into the repo quality gates
- added `tests/security-baseline.test.ts` to verify auth, RBAC, secure headers, and rate limiting behavior
- updated `.env.example` with local security scaffold variables for tokens and rate limiting

### Changed
- upgraded `services/api-gateway/src/server.ts` to require a bearer token for protected routes, enforce RBAC, attach secure headers, and audit blocked requests
- synchronized the README, testing, architecture, admin, and security docs with the Section F baseline state

## [0.6.0] - 2026-04-07

### Added — Phase 1 / Section G: Testing and Validation Hardening

- added `tests/gateway-scaffold.test.ts` and `tests/service-scaffolds.test.ts` for real gateway and backend scaffold behavior checks
- added `tools/run-service-tests.mjs` and the `npm.cmd run test:services` quality gate
- converted `tests/foundation.test.ts` into an executable Vitest suite while keeping the existing assertion coverage

### Changed
- updated `tools/run-quality-gates.mjs` so the full CI flow now runs the new Section G service/gateway tests in addition to the existing checks
- fixed `apps/web/tsconfig.json` so the web typecheck/build path stays compatible with the current TypeScript toolchain
- synchronized `README.md`, `docs/architecture/system-overview.md`, `docs/testing/test-strategy.md`, and `tools/README.md` with the stronger validation posture

## [0.5.0] - 2026-04-07

### Added — Phase 1 / Section E: API Gateway HTTP Scaffold

- added `services/api-gateway/src/server.ts` with a registry-driven HTTP handler, `/api/health`, and typed stub responses for API-visible routes
- added `workflows/api_gateway_scaffold.md` to document the Section E SOP and stop conditions
- added `tools/validate-gateway-scaffold.mjs` and wired it into the repo quality gates
- updated the foundation assertions to cover gateway endpoint catalog, hidden-route handling, and method mismatch behavior

### Changed
- upgraded `services/api-gateway/src/index.ts` to publish an explicit gateway manifest, richer audit metadata, and Section E runtime details
- extended `tools/validate-service-scaffolds.mjs`, `tools/run-placeholder-tests.mjs`, and `tools/run-quality-gates.mjs` to enforce the gateway HTTP scaffold
- synchronized `README.md`, `docs/architecture/system-overview.md`, `docs/architecture/backend-conventions.md`, `docs/testing/test-strategy.md`, `docs/admin-guide/admin-guide.md`, `docs/security/threat-model.md`, `docs/security/hardening-checklist.md`, `tools/README.md`, and `services/README.md` with the Section E state

## [0.4.0] - 2026-04-07

### Added — Phase 1 / Section D: Microservice Scaffolding

- added `packages/env/` for environment-aware service runtime config and controlled port overrides
- scaffolded `matter-service`, `document-service`, `compliance-service`, and `audit-service` under `services/`
- upgraded `services/api-gateway/src/index.ts` to publish registered services, typed exposure summaries, health snapshots, and audit-event placeholders
- added `tools/validate-service-scaffolds.mjs` to verify service manifests and gateway exposure mapping
- added `workflows/backend_scaffold.md` and `docs/architecture/backend-conventions.md` for the new backend scaffold SOP and conventions
- updated `.env.example` with service-specific port variables

### Changed
- `tools/run-quality-gates.mjs` now includes `validate:services` in the deterministic gate sequence
- `apps/web/package.json` now uses the Vite Node entrypoint directly for `dev`, `build`, and `preview`, which fixes local run/build behavior in this Windows environment
- `README.md`, `docs/architecture/system-overview.md`, `docs/architecture/technical-diagram.md`, `docs/admin-guide/admin-guide.md`, `docs/testing/test-strategy.md`, `docs/security/threat-model.md`, `docs/security/hardening-checklist.md`, `tools/README.md`, and `services/README.md` now reflect the Section D microservice scaffold state
- root placeholder tests now verify service scaffold presence and gateway health metadata

## [0.3.0] - 2026-04-07

### Added — Phase 1 / Section C: Configurable Module Registry and Feature Flags

- upgraded `config/module-registry.json` to include per-module descriptions, default routes, lifecycle metadata, and feature-flag policy
- added role-aware and environment-aware access helpers in `packages/config/src/index.ts` and `apps/web/src/lib/moduleRegistry.ts`
- made the frontend router consume `defaultRoute` from the registry rather than deriving paths ad hoc
- updated the admin page to show feature-flag summary cards, previewability, routes, and lifecycle details
- updated the dashboard cards to reflect live registry counts instead of static placeholders
- added role-aware and preview-override tests to `apps/web/src/__tests__/moduleRegistry.test.ts`
- extended validation tooling to verify feature-flag metadata and registry-driven route behavior
- added preview configuration variables to `.env.example`

### Changed
- `tools/validate-feature-flags.mjs` now validates the richer Section C schema instead of requiring all disabled modules to hard-code false surfaces
- `tools/check-route-visibility.mjs` now enforces registry-driven route construction using `defaultRoute`
- `tools/run-placeholder-tests.mjs` and `tests/foundation.test.ts` now validate scaffolded feature-flag defaults
- updated `README.md`, `docs/architecture/system-overview.md`, `docs/user-guide/end-user-guide.md`, `docs/admin-guide/admin-guide.md`, `docs/testing/test-strategy.md`, `docs/security/hardening-checklist.md`, and `workflows/module_registry.md` to reflect the new registry model

## [0.2.0] - 2026-04-07

### Added — Phase 1 / Section B: React Frontend Shell

- React 18 + TypeScript + Vite frontend application at `apps/web/`
- Configuration-driven shell layout: `AppShell`, `Sidebar`, `Header` components
- Sidebar navigation reads from module registry — only enabled modules with `visibility.navigation=true` appear
- `buildRoutes.tsx` config-driven router — only enabled modules with `visibility.routes=true` get registered routes
- Pizza-tracker `WorkflowTracker` component with five legal workflow stages: Intake, Review, Analysis, Action, Close
- `TrackerStep` component supporting four states: pending, active, complete, error
- Full ARIA accessibility: `role="progressbar"`, `aria-live`, keyboard focus indicators, semantic landmarks
- Dark mode support via Tailwind `class` strategy; toggle button in header
- Dashboard page with tracker demo and placeholder metric cards
- Administration page showing full module registry status (enabled/disabled)
- 404 Not Found page with link back to dashboard
- Browser-safe module registry adapter (`lib/moduleRegistry.ts`) — imports JSON at Vite build time
- Vitest + @testing-library/react component tests (25 assertions across 5 test files)
- `tools/check-route-visibility.mjs` — validates disabled modules have no route/nav visibility and no leaked paths in router source
- Updated `tools/lint-repo.mjs` to lint `.tsx`, `.css`, and `.html` files
- Updated `tools/run-quality-gates.mjs` to include web app typecheck and test gates
- Added shell-flow tests for dashboard, admin, disabled-route 404 behavior, and keyboard skip-link accessibility
- Persisted the dark/light theme toggle and added an in-shell skip-to-content link
- Updated bootstrap and CI setup to install both root and `apps/web` dependencies deterministically
- Updated `docs/user-guide/end-user-guide.md` with Section B content
- Updated `docs/architecture/technical-diagram.md` with Mermaid component diagram
- Synchronized `README.md`, `docs/architecture/system-overview.md`, `docs/testing/test-strategy.md`, and `docs/admin-guide/admin-guide.md` with the live shell state

### Changed
- Root `package.json`: fixed the Windows-safe TypeScript script path and added `test:web`, `typecheck:web`, and `validate:routes` commands while preserving the portable non-workspace install flow
- Root `tsconfig.json`: excluded `apps/` from root typecheck (web app has its own tsconfig with JSX/browser settings)

## [0.1.0] - 2026-04-06

### Added
- initialized the WAT-aligned monorepo foundation for Phase 1 / Section A
- added workspace conventions and top-level repository structure
- added placeholder app, service, and shared package scaffolds
- added configuration-driven module registry with secure default visibility rules
- added workflow definitions, agent definitions, deterministic tools, and baseline documentation
- added local and CI quality gate scaffolding for lint, typecheck, tests, docs, and registry validation
