# RBAC Matrix

## Purpose
Summarize the current Phase 2A-2C role posture for legal modules and package-aware administration.

| Role | Default modules | Key scopes | Notes |
| --- | --- | --- | --- |
| `guest` | `shell` | `shell.read` | preview-only shell access |
| `user` | shell plus selected business-facing modules when enabled | `shell.read`, `dashboard.read`, `pricing.read`, `packages.read` | still constrained by module enablement and route visibility |
| `admin` | all registered modules when enabled | admin, audit, package, tenant, legal-hold, and domain review scopes | privileged workflows require audit and review |

## Guardrails
- module eligibility is not the same as route visibility
- disabled modules remain hidden even if a role could use them later
- high-risk modules should require stronger admin review and audit evidence
