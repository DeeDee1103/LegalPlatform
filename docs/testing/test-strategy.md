# Test Strategy

## Sections A-M plus Phase 2A-2C quality gates
The current repository foundation, frontend shell, registry, package scaffold, database layer, service scaffolds, gateway HTTP layer, security/auth baseline, AI orchestration skeleton, MCP scaffold, documentation automation, CI/CD workflow validation, shell end-to-end coverage, and validation hardening require the following checks before completion:

1. `npm.cmd run lint`
2. `npm.cmd run typecheck`
3. `npm.cmd run test`
4. `npm.cmd run test:services`
5. `npm.cmd run typecheck:web`
6. `npm.cmd run test:web`
7. `npm.cmd run test:web:e2e`
8. `npm.cmd run validate:registry`
9. `npm.cmd run validate:routes`
10. `npm.cmd run validate:services`
11. `npm.cmd run validate:gateway`
12. `npm.cmd run validate:orchestration`
13. `npm.cmd run validate:mcp`
14. `npm.cmd run validate:auth`
15. `npm.cmd run validate:security`
16. `npm.cmd run validate:phase2`
17. `npm.cmd run validate:docs`
18. `npm.cmd run validate:docs:automation`
19. `npm.cmd run validate:ci-workflow`
20. `npm.cmd run validate:shell-e2e`

## Current automated coverage
- structural foundation tests for directory creation, core docs, and module visibility defaults
- root behavior tests for gateway health, hidden routes, auth/RBAC enforcement, rate limiting, method mismatch handling, manifests, health snapshots, audit events, Section H session tokens, Section I orchestration traces, Section J MCP provider behavior, Section 2A package/tier helpers, the Phase 2B intake/matter database summary scaffold, and the Phase 2C legal-hold summary scaffold
- frontend component tests for `AppShell`, `Sidebar`, and `WorkflowTracker`
- route-flow, auth-session, and browser-like shell end-to-end tests for dashboard/admin navigation, disabled-module 404 behavior, guest/admin transitions, and theme persistence
- feature-flag tests for role-aware access and preview enablement logic
- service scaffold validation for manifests, health snapshots, and gateway exposure mapping
- gateway scaffold validation for the HTTP handler, health route, and registry-driven route catalog
- static linting for JS, TS, TSX, CSS, and HTML files
- strict TypeScript validation across shared packages, service scaffolds, and the web app
- documentation existence and link validation
- documentation hub generation freshness checks plus Section K coverage tests for `tools/generate-docs-index.mjs`
- CI workflow structure and artifact-upload checks for `.github/workflows/ci.yml`
- registry, route, and service enforcement for disabled-module visibility

## Future expansion
Later sections should add:
- service integration tests for gateway and backend behavior
- cross-browser end-to-end tests against a live preview or deployed app instance
- security/static analysis hooks
- accessibility regression checks for richer workflows
