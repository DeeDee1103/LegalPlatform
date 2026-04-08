# Package Configuration

## Purpose
Explain how administrators should interpret the package scaffold.

## Current posture
- `config/package-catalog.json` is the planning source of truth for tiers and add-ons
- packages describe eligibility and commercial structure, not automatic runtime activation
- tenant and entitlement behavior remains a scaffold and should be expanded cautiously

## Administrative guidance
1. confirm the module is validated before enabling it
2. align package messaging with real implementation state
3. keep pricing placeholders clearly marked non-binding
4. preserve RBAC and audit controls when future tenant provisioning is added
