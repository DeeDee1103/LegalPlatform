# External Systems Roadmap

## Purpose
Describe the near-term integration posture for systems beyond the current local MCP test-double scaffold.

## Current state
- live external systems are not yet enabled by default
- MCP remains local-test-double-only in the current validated baseline
- package, module, and domain docs can prepare for future integrations without claiming they are active

## Near-term roadmap themes
- document repositories and knowledge sources
- identity and provisioning hooks
- business-request intake sources
- reporting/export integrations
- privileged review tooling under explicit security review

## Guardrails
Any new external integration must preserve RBAC, auditability, and bounded tool execution.
