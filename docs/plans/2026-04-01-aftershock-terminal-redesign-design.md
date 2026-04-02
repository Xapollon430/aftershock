# Aftershock Terminal Redesign Design

**Date:** 2026-04-01

## Goal

Rebuild the current Aftershock frontend as a multi-route intelligence terminal with stronger spacing, a more credible information architecture, and fully live-feeling dashboards, feeds, events, and alerts.

## Approved Structure

### Public Route

- `/` remains the public-facing landing page.

### Terminal Routes

- `/app/global-signal`
- `/app/data-room`
- `/app/alerts`

The app is no longer a landing page plus a placeholder shell. It becomes a routed terminal product with distinct workspaces.

## Experience Thesis

The redesign should feel like sovereign intelligence software rather than a startup landing page or a generic SaaS dashboard. The interface should preserve the dark editorial tone from `DESIGN.MD` while increasing spatial discipline, asymmetry, and product credibility.

Key outcomes:

- Larger negative space and cleaner vertical rhythm
- Distinct page roles instead of one overloaded app view
- Tonal layering over heavy border use
- Live-feeling motion and status behavior on every product route
- No preview or mock language in the user-facing interface

## Shared Terminal Architecture

### Shell

All `/app/*` routes share:

- A fixed left navigation rail
- A thin top command/status bar
- A large content canvas with route-specific layouts
- A floating critical-signal dock

### Shared Components

- `TerminalSidebar` for brand, navigation, route state, and terminal identity
- `TerminalHeader` for search, feed status, workspace label, and utility actions
- `CriticalSignalDock` for rotating high-priority events
- `MetricStrip` for top-line stats
- `LiveTape` for recent event flow
- `SignalCard` for incidents, narratives, and alerts

### Shared Data Behavior

A frontend-only seeded data system powers the terminal. It rotates active events, updates timestamps, nudges metric values, and refreshes highlighted incidents so that all routes feel connected to one live intelligence system.

## Route Designs

### `/`

The landing page remains public and editorial.

Sections:

- Hero with improved spacing and more deliberate split between copy and intelligence artifact
- Thesis / signal advantage section
- Priority sectors section
- 12-month advantage section
- Terminal access CTA

Landing page rules:

- Fewer but stronger sections
- Oversized editorial headline treatment
- Larger vertical gaps between sections
- Left-aligned composition
- Stronger resemblance to the attached landing reference

### `/app/global-signal`

Purpose:

- Show what is happening right now across the system

Content:

- Sector momentum metrics
- Active incidents
- Event chronology
- Geographic or network spread motif
- Rotating anomaly focus
- Live event tape

Behavior:

- Severity counts update within bounded ranges
- Active incidents rotate
- Timestamps drift forward
- Pulse states, mini charts, and signal scan effects reinforce liveness

### `/app/data-room`

Purpose:

- Show the underlying evidence driving the signal

Content:

- Dense complaint / narrative / filing feed
- Top filter bar
- Aggregated sentiment panel
- Entity exposure list
- Supporting data visualization modules

Behavior:

- Feed cards rotate and reprioritize
- Highlighted narratives refresh
- Sentiment bars and counts gently move
- Timestamps and labels update as if the room is receiving new material continuously

This route should be closest to the provided “Signal Explorer / Data Room” reference.

### `/app/alerts`

Purpose:

- Control escalation logic and show alert execution behavior

Content:

- Watchlists
- Threshold controls
- Notification routing modules
- Recent alert executions
- Event tape for triggered automations

Behavior:

- Active watchlists rotate status
- Recent alert history refreshes
- Threshold summary copy reflects current settings
- System-health modules continue to pulse and update

## Motion System

Motion should feel structural rather than decorative.

- Panels fade or rise in on initial load
- New feed items can pulse or reorder subtly
- Metric changes can flash briefly
- Background grids, scan lines, and waveform motifs remain restrained

The system should feel active without becoming noisy.

## Spacing Rules

- Increase top and side breathing room across all pages
- Separate major blocks with larger vertical intervals
- Use fewer cramped stacks of cards
- Keep the sidebar and header compact while the main canvas carries the editorial scale
- Preserve hierarchy on mobile without collapsing into a cluttered feed

## Technical Direction

- Keep React Router as the route system
- Refactor `/app` into dedicated page routes
- Introduce shared route-shell components
- Add a central live-data hook or local store
- Rebuild the CSS token system to support stronger spacing and reusable terminal patterns

## Constraints

- Frontend only
- No backend integration
- No user-facing “mock”, “preview”, or “static data” language
- Visual style must stay consistent with `DESIGN.MD`

## Notes

- The workspace currently does not appear to be a Git repository, so the design cannot be committed from this environment until `.git` is available.
