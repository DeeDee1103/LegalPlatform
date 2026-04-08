# Intake

## Scope
The intake domain covers request capture, triage, routing, and the initial handoff into matter or service workflows.

## Phase 2B posture
- module is now enabled as the first active legal operations intake workspace
- available for `user` and `admin` roles in the shell
- backed by the shared `packages/database` scaffold with a seeded queue for local validation
- AI support is limited to classification, prioritization, and summarization hints

## Guardrails
Intake should support faster routing, not unreviewed legal conclusions.
