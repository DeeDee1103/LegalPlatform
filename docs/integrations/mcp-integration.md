# MCP Integration Scaffold

## Current state
Section J provides the **MCP integration scaffold** for the platform, and Phase 2A now documents where later legal-domain and package-aware workflows may eventually consume those capabilities. Live external providers are still disabled, but the repository includes a bounded provider abstraction, local test-double invocation path, deterministic provider catalog, and explicit interface documentation.

## Section J controls
- environment-based provider registration through `ORCHESTRATION_MCP_PROVIDERS`
- provider abstraction via `services/orchestration-service/src/provider.ts`
- local test-double providers only by default
- explicit per-provider tool lists
- bounded retries and timeouts
- audit level metadata on every provider entry
- deterministic health and capability discovery helpers
- `enabled: false` for the default local provider until a later live-enablement section is approved

## Current local provider
- `local-mcp-test-double`
  - endpoint: `local://mcp-test-double`
  - tools: `context.read`, `registry.read`, `health.read`
  - purpose: validation, discovery, and bounded local testing only

## Operational rule
Do not enable a live provider until the security, testing, CI/CD, package/entitlement, and documentation gates for that integration are complete.

## Related docs
- `docs/integrations/mcp-provider-interface.md`
- `docs/architecture/ai-design.md`
