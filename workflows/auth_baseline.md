# Workflow: Authentication and Authorization Baseline

## Objective
Establish the first configuration-driven authentication and authorization baseline for session handling, role scopes, UI session state, and auditable privileged access.

## Why this matters for a defensible legal platform
Legal workflows must distinguish between visibility, authentication, and actual authorization. A baseline section is required before higher-risk AI, MCP, or end-to-end automation can be trusted.

## Required inputs
- module registry
- security baseline scaffold
- gateway route definitions
- admin access assumptions

## Repository locations involved
- `packages/auth/`
- `packages/middleware/`
- `services/api-gateway/`
- `services/audit-service/`
- `apps/web/src/`
- `config/`
- `docs/security/`
- `docs/admin-guide/`

## Tools to check first
- `tools/validate-auth-baseline.mjs`
- `tools/validate-security-baseline.mjs`
- `tools/run-service-tests.mjs`

## Exact execution sequence
1. Define the role and scope baseline.
2. Add session token validation and revocation scaffolds.
3. Wire authorization checks into gateway middleware.
4. Add a bounded frontend demo-session experience.
5. Record privileged access through the audit-service scaffold.
6. Update docs and validation tooling.

## Validation sequence
- typecheck
- service tests
- web tests
- auth baseline validator
- security validator

## Documentation updates required
- `README.md`
- `CHANGELOG.md`
- `docs/security/threat-model.md`
- `docs/security/hardening-checklist.md`
- `docs/admin-guide/admin-guide.md`
- `docs/testing/test-strategy.md`

## Stop conditions
Stop if authentication is only client-enforced, tokens are unvalidated, or privileged paths are unaudited.
