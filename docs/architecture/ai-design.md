# AI Orchestration Design

## Purpose
Section I establishes the **bounded AI orchestration skeleton** for the legal platform before any live model or provider integration is enabled.

## Design rules
- orchestration roles must be explicit and limited
- higher-risk requests must pause at a visible review checkpoint
- every decision must produce an execution trace and an audit record
- live MCP providers remain disabled until later sections complete their controls

## Registered orchestration roles
- `coordinator` — plans and routes bounded AI requests
- `analyzer` — prepares context and summaries for reviewable workflows
- `reviewer` — applies the security and policy checkpoint for sensitive modules
- `executor` — prepares provider/bootstrap steps only, without unbounded tool execution

## Review checkpoint model
A request requires a checkpoint when any of the following are true:
- the module is `contracts`, `compliance`, `investigations`, or `ediscovery`
- the request risk is marked `high`
- the request asks for MCP-backed execution

Checkpoint outcomes remain bounded to:
- `required`
- `approved`
- `revise`
- `not-required`

## MCP registry posture
The orchestration service boots a **safe-by-default local test double registry** only:
- providers are environment-driven
- providers start with `initialized: false`
- retries and timeouts are bounded
- audit level must be explicit

## Stop condition
Do not enable live AI decisioning or live MCP providers until the later integration, CI, and end-to-end sections are complete.
