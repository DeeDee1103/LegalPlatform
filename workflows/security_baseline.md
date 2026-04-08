# Workflow: Security Baseline

## Objective
Establish the first security hardening layer for auth, RBAC, headers, validation, rate limiting, and auditability.

## Why this matters for a defensible legal platform
Legal systems handle sensitive and privileged operations. Security must be deny-by-default, reviewable, and enforced server-side before higher-risk capabilities are added.

## Required inputs
- service entry points
- module registry
- admin route plan
- threat assumptions

## Repository locations involved
- `services/`
- `config/`
- `docs/security/`
- `tools/`

## Tools to check first
- `tools/run-quality-gates.mjs`
- future service security checks as they are added

## Exact execution sequence
1. Define the auth and RBAC baseline.
2. Add secure header and rate-limiting scaffolds.
3. Require audit logging for privileged actions.
4. Document the threat model and hardening checklist.
5. Validate that disabled modules are not treated as an authorization control.

## Validation sequence
- static analysis
- service tests
- threat model review
- admin route review

## Documentation updates required
- `docs/security/threat-model.md`
- `docs/security/hardening-checklist.md`
- `CHANGELOG.md`

## Known edge cases
- trusting client-visible feature flags as security
- over-privileged admin defaults
- missing audit events for sensitive actions

## Failure recovery notes
Stop rollout, tighten the failing boundary, and re-run the relevant tests before proceeding.

## Completion checklist
- [ ] server-side enforcement plan is documented
- [ ] auth and RBAC baseline is reviewed
- [ ] hardening tasks are tracked

## Stop conditions
Stop if any security control is unverified or only client-enforced.
