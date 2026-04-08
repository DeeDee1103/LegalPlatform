# Hardening Checklist

## Sections A-M baseline plus Phase 2A-2C operating-model controls

- [x] secrets isolated to `.env` only
- [x] `.env.example` provided without real credentials
- [x] module visibility defaults to deny for non-shell modules
- [x] deterministic validation exists for the module registry
- [x] route visibility validation prevents disabled modules from surfacing in the shell router
- [x] role-aware feature-flag filtering is wired into shell navigation and route access helpers
- [x] service scaffolds declare health snapshots and audit-event placeholders
- [x] the Section E gateway scaffold serves bounded `/api/health` and registry-driven route stubs only
- [x] hidden or disabled module paths return deterministic non-success responses through the gateway scaffold
- [x] CI scaffold includes lint, typecheck, tests, route checks, service checks, gateway checks, docs validation, and CI-workflow validation
- [x] GitHub Actions quality gates run on push, pull request, and manual dispatch across Ubuntu and Windows with artifact capture
- [x] browser-like shell end-to-end coverage verifies guest/admin route transitions, disabled-route recovery, and theme persistence
- [x] threat model documented
- [x] auth middleware scaffold is active for gateway requests
- [x] RBAC enforcement blocks unauthorized access to protected gateway routes
- [x] secure headers are attached to gateway responses
- [x] in-memory rate limiting scaffold is active for the gateway
- [x] role and scope matrix is defined in `config/role-permissions.json`
- [x] session token generation, validation, expiry, and revocation scaffolds are active for Section H
- [x] guest/user/admin demo session states are visible in the shell without treating client-side UI as an authorization control
- [x] MCP provider abstraction remains local-test-double-only and disabled by default in Section J
- [x] package tier and pricing scaffolds are clearly marked as non-binding planning artifacts
- [x] the module registry now records domain groups, risk tiers, and minimum package tiers for Phase 2 planning
- [x] deferred domains such as `ediscovery` remain hidden from navigation, routes, dashboards, and API exposure by default
- [x] `validate:phase2` now checks package, workflow, agent, database, legal-hold, and deferred-module scaffolding drift
- [x] the new `packages/database` layer remains a bounded in-memory scaffold with explicit runtime settings in `.env.example`
- [x] the Phase 2C legal-hold pilot keeps acknowledgement tracking and approval checkpoints explicit before any later automation work
- [ ] durable audit logging implementation
- [ ] external identity provider integration
- [ ] dependency scanning integration

## Reminder
Client-side hiding is not a security control. Package eligibility is not a security control either. When later sections add UI or routes, server-side enforcement must be added before the module is considered available.
