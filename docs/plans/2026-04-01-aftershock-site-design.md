# Aftershock Frontend Design

**Date:** 2026-04-01

## Goal

Build a frontend-only React app with two routes:

- `/` for a public-facing landing page
- `/app` for the future product workspace shell

The site should preserve the premium dark editorial design language from [`DESIGN.MD`](/Users/vehbikaraagac/Desktop/aftershock/DESIGN.MD) while replacing the overly secretive "private club" framing with a clearer public product story.

## Creative Direction

**Visual thesis:** institutional intelligence software, not startup marketing.

- Obsidian surfaces with tonal layering instead of boxed UI
- Oversized serif headlines paired with technical labels
- Signal green reserved for live data, emphasis, and action
- Sparse motion that reinforces hierarchy rather than decoration
- Left-aligned layouts, asymmetric spacing, and restrained chrome

## Route Structure

### Landing Page `/`

The landing page acts as the public product narrative.

#### Hero

- Brand-first composition with `Aftershock` clearly visible
- Public-facing headline explaining the product in plain language
- Short supporting copy focused on investor use case
- Primary CTA to enter the platform
- Secondary CTA for demo intent

#### Signal Advantage

- Explain the core idea: complaint data as an early-warning system
- Contrast Aftershock with lagging market/news tools
- Show a simple visual motif inspired by tremor lines and signal density

#### Sector Coverage

- Four sectors: Healthcare, Automotive, Real Estate, Home Services
- Each sector framed around investor-relevant operational risk or opportunity

#### Workflow / Product Logic

- Show the path from raw complaint data to structured investor signal
- Keep the narrative concise: ingest, classify, track, surface

#### Final CTA

- Invite the user to view the platform shell
- Reinforce positioning without the "members-only" copy style

### App Page `/app`

The app page is a credible product shell, not a fake live dashboard.

#### Layout

- Left rail navigation
- Top status/search/filter bar
- Main workspace with signal summary, issue list, and detail panel

#### Content

- Static sample metrics and signal summaries
- Placeholder modules for emerging issues, alert feed, and sector view
- Explicit preview states that acknowledge no backend is connected yet

#### Empty States

- "No live ingestion connected yet"
- "Signal history will populate here"
- "Alerts will appear once monitoring is active"

These states should communicate readiness without pretending real data exists.

## Motion

- Hero entrance with staggered fade/translate
- Section reveal transitions on scroll/load
- Subtle active/hover states in the app shell using tonal shifts and pulse indicators

## Technical Approach

- Vite React app
- React Router for two routes
- Local CSS with design tokens inspired by [`DESIGN.MD`](/Users/vehbikaraagac/Desktop/aftershock/DESIGN.MD)
- No backend or network dependencies in runtime behavior
- Lightweight component structure with shared layout primitives

## Constraints

- No backend
- No fake real-time claims
- No generic card-grid SaaS aesthetic
- Keep the app simple enough to run as a static frontend prototype

## Success Criteria

- App boots locally as a React project
- Landing page reflects the approved public-facing positioning
- `/app` presents a believable future workspace shell
- Styling is cohesive with the provided design system
- The project is buildable and testable locally
