# SaaS Packaging Model

## Purpose
Document the Phase 2A package scaffold for the legal platform.

## Package tiers

| Tier | Intent | Included focus |
| --- | --- | --- |
| `starter` | modernize intake and shared legal operations | shell, admin, intake, matter management, document management, collaboration |
| `professional` | add structured legal workflows and oversight | starter plus legal hold, contracts, compliance, spend, records, reporting |
| `enterprise` | add privileged and advanced governance workflows | professional plus investigations, case/litigation, privacy, deferred eDiscovery hooks |

## Add-on posture
Add-ons are scaffolded for planning only and remain non-binding until a later commercial review.

## Guardrails
- package eligibility does not override disabled-module behavior
- pricing numbers in `config/package-catalog.json` are illustrative only
- eDiscovery remains deferred even though the enterprise tier reserves space for it

## Admin expectations
Platform operators should treat the package catalog as a planning and entitlement artifact, not as a live billing system.
