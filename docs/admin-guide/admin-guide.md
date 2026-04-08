# Admin Guide

## Sections A-M plus Phase 2A-2C responsibilities
Administrators and maintainers should use the module registry, `config/role-permissions.json`, `config/package-catalog.json`, the shell's `/admin` page, the generated docs hub at `docs/README.md`, and the shared CI workflow at `.github/workflows/ci.yml` as the single source of truth for platform enablement visibility, package posture, auth posture, and the new legal-hold pilot safeguards, while treating backend service scaffolds and the gateway's HTTP/security/auth stubs as controlled infrastructure rather than active production APIs.

## Module management
- edit `config/module-registry.json`
- review the read-only registry summary at `/admin`
- use `config/package-catalog.json` for tier and add-on planning; keep placeholder pricing clearly marked non-binding
- keep non-approved modules `enabled: false` until their section is complete and reviewed
- use `LP_ENABLE_MODULES`, `LP_DISABLE_MODULES`, `VITE_ENABLE_MODULES`, `VITE_DISABLE_MODULES`, and `VITE_PREVIEW_ROLE` only for controlled preview/testing scenarios
- use `*_PORT` environment overrides only for local or deployment-specific service configuration
- run `npm.cmd run validate:registry`, `npm.cmd run validate:routes`, `npm.cmd run validate:services`, `npm.cmd run validate:gateway`, `npm.cmd run validate:orchestration`, `npm.cmd run validate:mcp`, `npm.cmd run validate:auth`, `npm.cmd run validate:security`, `npm.cmd run validate:phase2`, `npm.cmd run validate:docs`, `npm.cmd run validate:docs:automation`, `npm.cmd run validate:ci-workflow`, and `npm.cmd run validate:shell-e2e` after any change
- use `npm.cmd run test:web:e2e` when you need a direct shell-regression check before promoting UI changes
- regenerate the documentation hub with `npm.cmd run docs:index` whenever docs or workflow state changes
- use `.github/workflows/ci.yml` as the reviewed shared-branch gate and keep it aligned with the local `npm.cmd run ci` contract
- use `/api/health` for a bounded gateway readiness check; currently only the `admin` module is API-visible by default
- use the shell header's guest, user, and admin demo-session controls only for local preview and testing
- use `LP_ADMIN_TOKEN`, `LP_USER_TOKEN`, `TOKEN_ROTATION_DAYS`, `TOKEN_REVOCATION_LIST`, and `ORCHESTRATION_MCP_PROVIDERS` only for the local Sections F-J scaffolds; they are not a production identity or live provider solution
- adjust `GATEWAY_RATE_LIMIT_MAX_REQUESTS` and `GATEWAY_RATE_LIMIT_WINDOW_MS` only for controlled testing or deployment baselines

## Local validation
After updating configuration or docs, run:

```powershell
npm.cmd run ci
```

## Secrets handling
Store local secrets in `.env` only. Never place credentials in workflows, docs, tests, or source files.
