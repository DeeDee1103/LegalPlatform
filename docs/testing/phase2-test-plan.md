# Phase 2 Test Plan

## Purpose
Outline the validation strategy for the Phase 2 operating-model expansion.

## Focus areas
- package catalog and entitlement metadata
- tier-aware config helpers
- active intake, matter-management, and legal-hold route/data behavior
- the bounded `packages/database` scaffold and seeded workspace summaries
- deferred-module safeguards, especially for `ediscovery`
- workflow, agent, and documentation presence checks
- regression protection for the existing shell, auth, gateway, and CI gates

## Evidence commands
- `npm.cmd run test`
- `npm.cmd run test:services`
- `npm.cmd run validate:phase2`
- `npm.cmd run validate:docs`
- `npm.cmd run validate:docs:automation`
- `npm.cmd run ci`

## Rules
- add tests for root-cause behavior, not mock-only behavior
- keep docs and validation synchronized
- stop when evidence is missing or contradictory
