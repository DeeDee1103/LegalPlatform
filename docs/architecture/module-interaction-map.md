# Module Interaction Map

## Purpose
Describe the high-level handoffs between the Phase 2A-2C legal modules.

## Core interactions
1. `intake` captures demand and feeds `matter-management`, now backed by the shared `packages/database` scaffold.
2. `matter-management` provides the organizing context for legal holds, contracts, investigations, spend, and reporting.
3. `legal-hold` consumes matter context so preservation notices, acknowledgements, and escalations stay reviewable and auditable.
4. `document-management` supports contracts, knowledge retrieval, and case-related work product.
5. `compliance`, `privacy`, and `records-retention` share governance signals and audit expectations.
6. `reporting` summarizes module state, adoption, and risk indicators for admins.
7. `ediscovery` is intentionally deferred and does not participate in active navigation or routes.

## Boundaries
- module visibility is controlled by the registry
- package eligibility is handled by tier metadata
- server-side authorization remains separate from client-side presentation
- AI assistance may summarize or recommend but must not replace required review checkpoints
