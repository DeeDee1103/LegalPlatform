# Workflow: MCP Scaffold

## Objective
Prepare the repository for future MCP integration using provider abstraction, environment-based registration, and audit hooks.

## Why this matters for a defensible legal platform
External tool execution and AI-assisted workflows must remain bounded, reviewable, and controllable by environment and permission.

## Required inputs
- provider targets
- environment policy
- timeout and retry requirements

## Repository locations involved
- `services/`
- `config/`
- `docs/integrations/`
- `agents/`

## Tools to check first
- repo validation tools
- future MCP-specific deterministic tools once created

## Exact execution sequence
1. Define the provider abstraction and local test-double strategy.
2. Add environment-based registration rules.
3. Document permission boundaries and audit expectations.
4. Add retries and timeouts when implementation begins.
5. Validate configuration before enabling any provider.

## Validation sequence
- config validation
- integration tests with local doubles
- security review of permissions

## Documentation updates required
- `docs/integrations/mcp-integration.md`
- `docs/agents/agent-catalog.md`

## Known edge cases
- provider credentials stored outside `.env`
- tools registered without permissions review
- unlimited retries or unbounded execution

## Failure recovery notes
Disable the provider in configuration and revert to local test doubles until controls are in place.

## Completion checklist
- [ ] provider abstraction exists or is planned explicitly
- [ ] permissions and audit hooks are documented
- [ ] enablement remains environment-driven

## Stop conditions
Stop if MCP behavior is not bounded, reviewable, or environment-controlled.
