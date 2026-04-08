# Module Configuration

## Purpose
Help administrators understand how Phase 2A-2B module enablement is configured.

## Sources of truth
- `config/module-registry.json` for visibility, routes, domain groups, and package metadata
- `config/role-permissions.json` for role and scope posture
- `packages/config/` for shared helper logic

## Rules
- `matter-management` and `intake` are now the first active Phase 2B modules and are backed by the shared `packages/database` scaffold
- enable a module only when the UI, docs, and validation evidence are aligned
- package eligibility does not auto-enable a module
- deferred modules such as `ediscovery` must stay hidden until their later approved section
