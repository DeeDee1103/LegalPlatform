# Database Layer

## Purpose
Document the new Phase 2B database-layer scaffold that supports intake and matter-management workflows.

## Current state
- the platform now includes a shared `packages/database/` scaffold
- the initial driver is an auditable in-memory store for local validation and repeatable testing
- the first seeded tables are `intake_requests`, `matters`, and `legal_holds`
- ownership is coordinated through the bounded `database-agent`
- this is intentionally a safe persistence layer scaffold, not yet a production migration or ORM rollout

## Design goals
- keep data access explicit and typed
- support later migration to PostgreSQL or another approved store without changing service boundaries unnecessarily
- keep legal-domain data handling auditable and testable
- avoid claiming production durability before the later persistence hardening sections

## Phase 2C scope
The database layer now supports the intake, matter-management, and legal-hold scaffolds. Later sections may extend the same boundary for documents, compliance, privacy, and reporting.
