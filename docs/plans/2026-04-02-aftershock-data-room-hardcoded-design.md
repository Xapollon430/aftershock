# Aftershock Data Room Hardcoded Replica Design

**Date:** 2026-04-02

## Goal

Replace the current `/app/data-room` route with a hard-coded React implementation that matches the provided `Signal Explorer / Data Room` reference as closely as possible, including the exact three complaints and the right-rail content.

## Scope

This change is intentionally narrow:

- Only the `/app/data-room` route is being rebuilt.
- The page should stop using the shared rotating narrative feed for its main content.
- The complaint cards, labels, copy, counts, entity list, sentiment values, and floating alert should be hard-coded to match the provided HTML reference.

## Exactness Rules

The route should directly mirror the reference for:

- `Signal Explorer` page title and supporting description
- `Index Depth` and `Last Update`
- Four filter modules and their option text
- `Displaying 1,242 raw narratives`
- The three complaint cards:
  - `CFPB-ID: #892-229`
  - `PACER-ENTRY: 44-CIV-902`
  - `FTC-SIGNAL: #XJ-1029`
- Complaint excerpt copy
- Classification and sentiment labels
- `View Full PACER Filing` CTA text
- `Aggregated Sentiment` module
- Topic breakdown percentages
- `Signal Correlation` copy block
- `Top Mentioned Entities`
- The bottom visualizer panel
- The floating `Critical Signal Detected` dock

## Architecture

The route should remain a React page component, but it should no longer derive its primary feed content from `LiveTerminalState`. Instead, the page should use a local hard-coded data structure for the reference-specific cards and side panels.

The shared shell may remain in place:

- existing sidebar
- existing top header
- same `/app/data-room` route

This keeps the terminal architecture stable while making the page body exact.

## Styling Direction

The current styling system should be extended rather than replaced.

Key changes:

- Make the `Data Room` page geometry match the reference more closely
- Tighten the top header and side rail proportions where needed
- Use the exact complaint-card composition from the reference
- Match the right-rail density and spacing
- Preserve responsiveness even though the reference is a desktop-first terminal layout

## Testing

The test suite should assert the new hard-coded page content directly:

- the three complaint card titles
- key right-rail headings
- key CTA labels
- `Displaying 1,242 raw narratives`

## Constraints

- Frontend only
- No mock/preview/static language in the page
- No backend work
- No git commit possible unless `.git` appears in the workspace
