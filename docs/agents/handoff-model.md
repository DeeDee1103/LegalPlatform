# Agent Handoff Model

## Purpose
Explain how repository agents coordinate Phase 2 work without overstepping ownership boundaries.

## Handoff pattern
1. the `workflow-agent` confirms the active SOP and stop conditions
2. a domain or platform agent performs the scoped change or analysis
3. the `security-agent`, `qa-agent`, or `documentation-agent` reviews evidence where needed
4. work stops when the current section is complete and validated

## Rules
- no agent may skip tests or documentation updates
- no agent may claim legal certainty without evidence
- no agent may enable privileged flows silently
- when uncertainty is high, agents must surface it and stop

## Common handoffs
- `pricing-packaging-agent` -> `documentation-agent` for package docs
- `ui-ux-premium-agent` -> `qa-agent` for shell regression checks
- domain agents -> `security-agent` for privilege-sensitive workflows
