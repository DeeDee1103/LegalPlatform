# Module Visibility vs Authorization

## Purpose
Reinforce the rule that hiding a module in the UI is not the same thing as authorizing access.

## Key distinction
- **Visibility** answers whether a module should appear in navigation, routes, dashboards, or API exposure.
- **Authorization** answers whether a user or service is allowed to perform the requested action.

## Rules
1. the module registry controls active visibility
2. package tier controls eligibility planning
3. role scopes and server-side enforcement control authorization
4. client-side hiding is never a substitute for backend checks

## Phase 2A implication
A module can be listed in the package catalog, yet remain hidden and inactive until it is both enabled and authorized.
