# Threat Model

## Scope
Sections A-M cover the repository foundation, frontend shell, feature-flag registry, microservice scaffolding, gateway HTTP layer, security baseline, testing hardening, the authentication/authorization scaffold, the bounded AI orchestration layer, the MCP integration scaffold, documentation automation, the CI/CD quality-gate workflow, and the shell end-to-end verification layer. The threat model therefore focuses on configuration integrity, secrets handling, accidental feature exposure, scaffolded service drift, route registration discipline, session validation, AI review checkpoints, MCP tool boundaries, CI drift, shell regression risk, server-side enforcement, and validation rigor.

## Key threats

| Threat | Risk | Baseline mitigation |
| --- | --- | --- |
| disabled modules accidentally exposed | legal workflows appear before approval | registry validation plus server-side enforcement requirement |
| secrets committed to the repo | credential leakage | `.env` only policy and `.env.example` template |
| undocumented process drift | unsafe or unverifiable delivery | workflow-first execution and changelog/doc updates |
| skipped quality gates | regressions reach shared branches | local `ci` command, `validate:ci-workflow`, `validate:shell-e2e`, and the multi-runner GitHub Actions workflow |
| shell route or session regressions after UI changes | operators can see stale or misleading navigation state | Section M adds browser-like shell end-to-end tests for guest/admin transitions, disabled-route recovery, and theme persistence |
| over-trusting client visibility | unauthorized access | explicit rule that visibility is not authorization plus Section F server-side RBAC checks |
| scaffolded services exposed too early | unreviewed backend surface becomes reachable | gateway exposure stays config-driven and service validation checks remain active |
| hard-coded gateway routes bypass the registry | disabled or admin-only modules leak through the BFF layer | Section E uses registry-driven route catalogs plus `validate:gateway` and `404`/`405` handling |
| unsafe environment overrides | preview flags accidentally used as production controls | preview env variables are documented as test-only controls |
| missing auth on protected gateway routes | privileged module stubs can be reached without server checks | Section F requires a bearer token and RBAC check before `/api/admin` can return a success response |
| expired or revoked session tokens still accepted | stale credentials retain access beyond intent | Section H adds token expiry and revocation checks before a session token is trusted |
| over-privileged role assignments or scope drift | guest/user sessions can access admin-only surfaces | Section H introduces a configuration-driven role-permission matrix and audit-linked scope tracking |
| opaque AI actions bypass review | legal-risk outputs become unexplainable or unsafe | Section I introduces bounded orchestration roles, execution traces, and mandatory review checkpoints for higher-risk modules |
| MCP tool requests bypass scope checks | registry or context tools become reachable without permission review | Section J routes MCP requests through a bounded provider abstraction and tool allowlists with explicit scope requirements |
| live MCP providers enabled too early | unbounded tool access or external side effects occur before controls are complete | Section J keeps provider registration local-test-double only with disabled defaults and explicit audit metadata |
| brute-force or burst traffic against scaffolded APIs | local service instability or noisy audit trails | Section F applies an in-memory rate limiting scaffold and logs blocked attempts |
| health endpoint over-disclosure | operational metadata leaks before hardening | Section E-J keep `/api/health` bounded to scaffold status, route summaries, and audit metadata only |
| scaffolded persistence presented as production durability | legal teams trust demo data or temporary storage as durable system-of-record behavior | Phase 2B keeps the database layer explicit, seeded, local, and documented as non-production |
| legal-hold notices treated as automatic preservation enforcement | teams may over-trust notifications without the required human review and escalation follow-up | Phase 2C keeps legal-hold approval checkpoints, acknowledgement tracking, and audit expectations explicit |

## Assumptions
- Sections F-J add the first local auth, RBAC, session, orchestration, and MCP scaffolds, but they are not yet a production identity platform or live external AI/MCP integration.
- Any future admin or AI capability must add auditable server-side controls before enablement.
- MCP providers remain disabled until permissions, retries, and audit hooks are implemented.
- Service health and audit hooks are scaffold-only until later sections add durable implementations.
