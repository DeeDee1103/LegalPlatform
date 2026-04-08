# Domain Map

## Purpose
This document maps the Phase 2A legal domains to the platform modules and packaging posture.

| Domain group | Primary modules | Typical audience | Current state |
| --- | --- | --- | --- |
| Platform | `shell`, `admin` | all users / admins | active foundation |
| Intake & matter | `intake`, `matter-management` | legal ops, intake teams | active in Phase 2B |
| Documents & knowledge | `document-management`, future knowledge features | legal users, admins | scaffolded |
| Contracts | `contracts` | legal commercial teams | scaffolded |
| Compliance & governance | `compliance`, `privacy`, `records-retention` | compliance, privacy, admins | scaffolded |
| Investigations & disputes | `investigations`, `case-litigation` | privileged enterprise teams | scaffolded |
| Spend & analytics | `spend-billing`, `reporting` | ops leads, admins | scaffolded |
| Deferred discovery | `ediscovery` | enterprise review teams | deferred beyond Section 2A |

## Design notes
- modules remain configuration-driven and disabled by default unless explicitly enabled
- package tier determines eligibility, not automatic activation
- privileged domains require stronger audit and review controls

## Phase 2A status
This file documents the operating model only. It does not imply the full domain UI or backend business logic is already implemented.
