# MCP Provider Interface

## Purpose
Section J introduces a **bounded provider abstraction** so future MCP integrations can be registered, validated, and audited without enabling live external execution by default.

## Provider contract
Each provider implementation must expose:
- `supportsTool(toolName)`
- `getHealth()`
- `requestTool(request)`

## Request requirements
A tool request must include:
- `toolName`
- bounded argument payload
- `requestedBy`
- permission `scopes`

## Response requirements
A provider response must stay bounded to:
- `ok`
- `status`
- `providerId`
- `toolName`
- `message`
- `attempts`
- deterministic `data`

## Current implementation
The repository currently ships a single implementation:
- `LocalTestDoubleProvider` in `services/orchestration-service/src/provider.ts`

It is intended for:
- local validation
- deterministic tests
- capability discovery

It is **not** intended for live legal or production workflow execution.

## Safety rules
- keep providers environment-driven
- keep live providers disabled until approved later sections
- require explicit tool allowlists
- require retry and timeout bounds
- require audit metadata for every provider entry
