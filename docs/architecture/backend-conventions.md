# Backend Conventions

## Scope
This document covers the **Section D-F backend, gateway, and security scaffolding** only. It does not claim that business APIs or production-grade identity infrastructure are complete.

## Service catalog
The current scaffolded backend consists of:

- `services/api-gateway` — BFF entry point with `/api/health` and registry-driven route stubs
- `services/matter-service` — matter, intake, and legal-hold domain scaffold
- `services/document-service` — contracts, document management, and eDiscovery scaffold
- `services/compliance-service` — compliance, investigations, and reporting scaffold
- `services/audit-service` — audit event capture scaffold
- `packages/database` — shared persistence scaffold for seeded intake and matter data, ready for later migration hardening

## Shared service rules
Every service scaffold should define:

- a typed manifest
- a typed runtime config
- a health snapshot function
- an audit event placeholder
- explicit module ownership
- explicit dependencies

## Database ownership convention
The new `database-agent` owns the persistence scaffold boundaries, schema evolution notes, and migration readiness for the shared `packages/database` layer. Domain services may consume the data layer, but they should not silently redefine persistence contracts.

## Environment conventions
Runtime config is loaded through `packages/env`.

Supported environment variables include:
- `NODE_ENV`
- `AUDIT_LOG_LEVEL`
- `DATABASE_URL`, `DATABASE_POOL_MAX`, and `DATABASE_SSL_MODE` for the shared persistence scaffold
- service-specific `*_PORT` overrides
- preview feature-flag variables for controlled testing only

## Health endpoint convention
Each scaffold declares a health path in its manifest and runtime config. In Section E, the gateway now serves `/api/health` directly while the domain services still expose typed placeholder health metadata for later HTTP implementation.

## Gateway routing convention
The gateway must register HTTP stubs from `getGatewayExposedModules()` rather than hard-coding feature routes. Hidden or disabled modules should resolve as `404`, unsupported methods should resolve as `405`, and the responses should remain explicit that auth and proxying are still deferred.

## Security baseline convention
Section F adds the first server-side security layer:
- local bearer-token validation for scaffolded admin and user access
- RBAC checks before any protected route stub is served
- secure response headers on all gateway responses
- in-memory rate limiting for bounded local protection and testing

These controls are intentionally scaffolded and auditable, not yet production identity or session infrastructure.

## Audit logging convention
Each service exposes a typed audit-event creator so later sections can plug in durable logging without changing service boundaries. The gateway now also attaches audit metadata to its JSON responses for health, allowed, blocked, unauthorized, forbidden, rate-limited, and method-mismatch requests.

## Boundary rule
Service scaffolding may describe future capabilities, but disabled modules must not be exposed as active routes or APIs until their later sections are implemented and verified.
