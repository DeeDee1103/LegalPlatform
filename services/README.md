# Services

This folder holds backend services and gateway components.

## Current Section D-J scaffolds

- `api-gateway` — entry point with `/api/health`, registry-driven HTTP route stubs, and the first auth/RBAC/session/rate-limit baseline
- `orchestration-service` — bounded AI orchestration, review-checkpoint, MCP provider selection, and local test-double invocation scaffold
- `matter-service` — matter management, intake, and legal hold scaffold, now connected to the shared `packages/database` persistence layer for Phase 2B-2C seeded records and summaries
- `document-service` — contracts, document management, and eDiscovery scaffold
- `compliance-service` — compliance, investigations, and reporting scaffold
- `audit-service` — privileged event and audit logging scaffold
- `shared/` — typed helper for runtime config, health snapshots, and audit events
