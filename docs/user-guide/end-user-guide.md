# End-User Guide

## Phase 1 foundation plus Phase 2A-2C legal operations rollout

The legal platform now has a working React frontend shell with verified end-to-end operator journeys, a Phase 2A operating-model scaffold for legal domains and SaaS packaging, the active Phase 2B intake and matter-management workspaces, and the Phase 2C legal-hold pilot. This guide covers what is built, how to navigate it, and what remains planned.

---

## What is available

### Platform Shell
- Full-page layout with sidebar navigation, header, and main content area
- Dark mode enabled by default; toggle via the Light/Dark button in the header
- Configuration-driven navigation — only enabled modules appear in the sidebar

### Dashboard
- Landing page at `/`
- Displays a live pizza-tracker workflow visualization with five stages: **Intake → Review → Analysis → Action → Close**
- Placeholder metric cards (values will populate when backend services are connected)

### Administration
- Available at `/admin`
- Lists all modules in the registry with their enabled/disabled status
- Includes package-tier summary and expanded Phase 2 module metadata

### Legal Intake
- Available at `/intake` for the intended shell roles
- Shows a seeded triage queue backed by the bounded Phase 2B database scaffold
- Designed to demonstrate request routing and priority visibility without overstating later automation

### Matter Management
- Available at `/matter-management` for the intended shell roles
- Shows seeded matter ownership, priority, and status state
- Forms the organizing workspace for later legal-hold, contract, compliance, and reporting flows

### Legal Hold
- Available at `/legal-hold` for the admin-led Phase 2C workflow
- Shows seeded preservation notices, acknowledgement tracking, and approval checkpoints
- Keeps the legal-hold posture reviewable without overstating automated preservation enforcement

### Not Found
- Any URL that does not correspond to an enabled module route returns a friendly 404 page
- Disabled modules that are accessed by direct URL produce the 404 page — they are not registered as routes

### Verified shell journeys
- guest users who open `/admin` stay blocked until an admin demo session is explicitly chosen
- admin demo users can move between the dashboard and `/admin` using the sidebar without stale navigation state
- operators who land on a disabled route such as `/contracts` can recover by using the 404 page's **Go to dashboard** action
- the light/dark mode preference persists across a fresh shell mount via local storage

---

## Navigation behavior

Navigation is driven entirely by the module registry at `config/module-registry.json`. Rules:

- If a module is **disabled**, it does not appear in the sidebar
- If a module is **disabled**, its route is not registered in the router
- Navigating directly to a disabled module URL renders the 404 page
- Navigation state reflects both feature flags and the current preview role (`admin` by default in Phase 1)
- This UI hiding is not a substitute for server-side authorization, which remains a later-phase control

---

## Pizza-Tracker Workflow UI

The workflow tracker visualizes a legal matter's lifecycle as a linear sequence of steps.

| Stage | Meaning |
|-------|---------|
| Intake | Matter received and logged |
| Review | Under active legal review |
| Analysis | Risk and impact assessment |
| Action | Resolution or escalation decision |
| Close | Matter closed and archived |

Each step can be in one of four states:
- **Pending** — not yet reached
- **Active** — current step (shown with a pulsing indicator)
- **Complete** — finished (shown in green with a checkmark)
- **Error** — step encountered a problem (shown in red)

The tracker is fully accessible: it uses `role="progressbar"` with ARIA attributes and live region announcements for screen readers.

---

## Accessibility

- Skip-to-main-content link available for keyboard users
- All interactive elements have visible focus indicators
- Navigation uses semantic `<nav>` and list elements
- Buttons have descriptive `aria-label` attributes
- Dark/light theme transitions are smooth and do not cause flashes

---

## What is not yet available

The following modules are scaffolded but disabled:

- Contracts
- Compliance
- Investigations
- Document Management
- Case & Litigation
- Spend & Billing
- Collaboration
- Privacy
- Records & Retention
- Reporting
- eDiscovery *(deferred)*

These will be enabled in later phases after the matching UI, backend behavior, security checks, and documentation are validated.

The Phase 2A package tiers (`starter`, `professional`, `enterprise`) are currently planning scaffolds only; they do not yet represent a live purchasing or self-service entitlement flow.

Section D adds backend microservice scaffolds behind the scenes, but they are not yet exposed as active user-facing capabilities.
