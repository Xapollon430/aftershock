# Aftershock Terminal Redesign Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Rebuild the Aftershock frontend into a multi-route intelligence terminal with a redesigned landing page and live-feeling Global Signal, Data Room, and Alerts workspaces.

**Architecture:** Keep the app as a Vite + React Router frontend, but replace the current single `/app` shell with a shared terminal layout and three dedicated `/app/*` workspaces. Use seeded local datasets plus a shared live-data hook to drive rotating events, ticking metrics, and updating timestamps across routes without backend dependencies.

**Tech Stack:** React 18, TypeScript, React Router, Vite, Vitest, Testing Library, tokenized CSS in `src/styles.css`

---

### Task 1: Expand Routing Coverage

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/App.test.tsx`

**Step 1: Write the failing test**

Add route assertions in `src/App.test.tsx` for:

- `/app/global-signal` rendering a `Global Signal` heading
- `/app/data-room` rendering a `Signal Explorer` or `Data Room` heading
- `/app/alerts` rendering an `Alerts & Thresholds` heading

**Step 2: Run test to verify it fails**

Run: `npm test -- --run src/App.test.tsx`
Expected: FAIL because the new routes do not exist yet.

**Step 3: Write minimal implementation**

Update `src/App.tsx` to:

- Keep `/`
- Redirect `/app` to `/app/global-signal`
- Add route elements for `/app/global-signal`, `/app/data-room`, and `/app/alerts`

Use temporary inline placeholder elements if needed to get the route tests green before building the full pages.

**Step 4: Run test to verify it passes**

Run: `npm test -- --run src/App.test.tsx`
Expected: PASS for the new route assertions.

**Step 5: Commit**

```bash
git add src/App.tsx src/App.test.tsx
git commit -m "feat: add terminal route structure"
```

### Task 2: Introduce Shared Terminal Layout Components

**Files:**
- Create: `src/components/TerminalSidebar.tsx`
- Create: `src/components/TerminalHeader.tsx`
- Create: `src/components/CriticalSignalDock.tsx`
- Create: `src/components/TerminalLayout.tsx`
- Modify: `src/styles.css`
- Test: `src/App.test.tsx`

**Step 1: Write the failing test**

Extend `src/App.test.tsx` so a terminal route asserts:

- A navigation landmark exists
- Links exist for `Global Signal`, `Data Room`, and `Alerts`
- A live-feed status label is present

**Step 2: Run test to verify it fails**

Run: `npm test -- --run src/App.test.tsx`
Expected: FAIL because the shared terminal shell is not rendered yet.

**Step 3: Write minimal implementation**

Create a reusable `TerminalLayout` that renders:

- `TerminalSidebar`
- `TerminalHeader`
- Main content slot
- `CriticalSignalDock`

Use route-aware active states via `NavLink`.

**Step 4: Run test to verify it passes**

Run: `npm test -- --run src/App.test.tsx`
Expected: PASS with the shared shell visible on terminal routes.

**Step 5: Commit**

```bash
git add src/components/TerminalSidebar.tsx src/components/TerminalHeader.tsx src/components/CriticalSignalDock.tsx src/components/TerminalLayout.tsx src/styles.css src/App.test.tsx
git commit -m "feat: add shared terminal shell"
```

### Task 3: Add Seeded Live Data and Update Engine

**Files:**
- Create: `src/data/liveData.ts`
- Create: `src/hooks/useLiveTerminal.ts`
- Create: `src/hooks/useRelativeTime.ts`
- Test: `src/App.test.tsx`

**Step 1: Write the failing test**

Add a focused test in `src/App.test.tsx` or a new `src/data/liveData.test.ts` that verifies:

- The live-data source exposes sectors, narratives, alerts, and critical events
- The update helper returns bounded values and preserves required object shape

Example expectation:

```ts
expect(nextState.metrics.activeSignals).toBeGreaterThanOrEqual(0);
expect(nextState.events.length).toBeGreaterThan(0);
```

**Step 2: Run test to verify it fails**

Run: `npm test -- --run src/App.test.tsx`
Expected: FAIL because the live-data module and hook do not exist.

**Step 3: Write minimal implementation**

Create seeded datasets and a hook that:

- Rotates highlighted incidents on an interval
- Advances timestamps
- Nudges selected numeric metrics within fixed ranges
- Exposes route-consumable data for all terminal pages

**Step 4: Run test to verify it passes**

Run: `npm test -- --run src/App.test.tsx`
Expected: PASS with data modules present and stable.

**Step 5: Commit**

```bash
git add src/data/liveData.ts src/hooks/useLiveTerminal.ts src/hooks/useRelativeTime.ts src/App.test.tsx
git commit -m "feat: add live terminal data engine"
```

### Task 4: Rebuild the Landing Page

**Files:**
- Modify: `src/pages/LandingPage.tsx`
- Modify: `src/styles.css`
- Test: `src/App.test.tsx`

**Step 1: Write the failing test**

Update landing-page assertions in `src/App.test.tsx` for the new IA:

- Hero heading aligned to the new thesis
- Presence of `Priority Sectors`
- Presence of `The 12-Month Advantage`
- Presence of CTA into the terminal

**Step 2: Run test to verify it fails**

Run: `npm test -- --run src/App.test.tsx`
Expected: FAIL because the current landing content and structure differ.

**Step 3: Write minimal implementation**

Rewrite `src/pages/LandingPage.tsx` to match the approved design:

- Tighter top navigation
- Larger editorial hero
- Better section spacing
- Stronger asymmetry
- Cleaner CTA structure

**Step 4: Run test to verify it passes**

Run: `npm test -- --run src/App.test.tsx`
Expected: PASS for the new landing assertions.

**Step 5: Commit**

```bash
git add src/pages/LandingPage.tsx src/styles.css src/App.test.tsx
git commit -m "feat: redesign public landing page"
```

### Task 5: Build the Global Signal Workspace

**Files:**
- Create: `src/pages/GlobalSignalPage.tsx`
- Modify: `src/styles.css`
- Test: `src/App.test.tsx`

**Step 1: Write the failing test**

Add route assertions for `/app/global-signal`:

- `Global Signal` heading
- At least one live metric
- At least one incident or anomaly section
- Presence of event tape or recent events label

**Step 2: Run test to verify it fails**

Run: `npm test -- --run src/App.test.tsx`
Expected: FAIL because the page is not implemented.

**Step 3: Write minimal implementation**

Create `GlobalSignalPage.tsx` with:

- Hero workspace header
- Metric strip
- Active anomaly module
- Recent events feed
- Sector momentum or spread modules

Bind content to the shared live-data hook.

**Step 4: Run test to verify it passes**

Run: `npm test -- --run src/App.test.tsx`
Expected: PASS for the Global Signal route.

**Step 5: Commit**

```bash
git add src/pages/GlobalSignalPage.tsx src/styles.css src/App.test.tsx
git commit -m "feat: add global signal workspace"
```

### Task 6: Build the Data Room Workspace

**Files:**
- Create: `src/pages/DataRoomPage.tsx`
- Modify: `src/styles.css`
- Test: `src/App.test.tsx`

**Step 1: Write the failing test**

Add route assertions for `/app/data-room`:

- `Signal Explorer` heading
- Filter controls
- Narrative or filing cards
- Aggregated sentiment section
- Top mentioned entities section

**Step 2: Run test to verify it fails**

Run: `npm test -- --run src/App.test.tsx`
Expected: FAIL because the page is not implemented.

**Step 3: Write minimal implementation**

Create `DataRoomPage.tsx` closely following the approved reference:

- Large route header
- Filter bar
- Central narrative feed
- Right-side sentiment and entity panels
- Route-specific floating signal context

Connect the feed and summary data to the live-data hook.

**Step 4: Run test to verify it passes**

Run: `npm test -- --run src/App.test.tsx`
Expected: PASS for the Data Room route.

**Step 5: Commit**

```bash
git add src/pages/DataRoomPage.tsx src/styles.css src/App.test.tsx
git commit -m "feat: add data room workspace"
```

### Task 7: Build the Alerts Workspace

**Files:**
- Create: `src/pages/AlertsPage.tsx`
- Modify: `src/styles.css`
- Test: `src/App.test.tsx`

**Step 1: Write the failing test**

Add route assertions for `/app/alerts`:

- `Alerts & Thresholds` heading
- Active watchlists section
- Notification ecosystem section
- Recent alert execution or system health content

**Step 2: Run test to verify it fails**

Run: `npm test -- --run src/App.test.tsx`
Expected: FAIL because the page is not implemented.

**Step 3: Write minimal implementation**

Create `AlertsPage.tsx` with:

- Workspace hero
- Watchlist column
- Threshold controls
- Notification routing modules
- Alert history or execution tape
- System health block

Drive the alert history and summary text from the shared live-data hook.

**Step 4: Run test to verify it passes**

Run: `npm test -- --run src/App.test.tsx`
Expected: PASS for the Alerts route.

**Step 5: Commit**

```bash
git add src/pages/AlertsPage.tsx src/styles.css src/App.test.tsx
git commit -m "feat: add alerts workspace"
```

### Task 8: Unify Styling and Responsive Behavior

**Files:**
- Modify: `src/styles.css`
- Test: `src/App.test.tsx`

**Step 1: Write the failing test**

Add assertions that the main route content still exposes core headings and nav links on mobile-friendly layouts by rendering the routes and verifying landmark and content presence remains intact.

**Step 2: Run test to verify it fails**

Run: `npm test -- --run src/App.test.tsx`
Expected: FAIL if selectors or content regress while consolidating styles.

**Step 3: Write minimal implementation**

Refactor `src/styles.css` to define:

- Shared spacing tokens
- Shell layout rules
- Workspace-specific panel systems
- Responsive breakpoints for sidebar/header/content collapse
- Motion, grid, pulse, and waveform treatments

Remove obsolete styles for the current placeholder shell.

**Step 4: Run test to verify it passes**

Run: `npm test -- --run src/App.test.tsx`
Expected: PASS with route content preserved.

**Step 5: Commit**

```bash
git add src/styles.css src/App.test.tsx
git commit -m "feat: polish terminal styling and responsive layout"
```

### Task 9: Full Verification

**Files:**
- Modify: `src/App.test.tsx` if cleanup is needed

**Step 1: Write the failing test**

If there are any missing high-level route assertions after implementation, add them now so all critical page landmarks are covered.

**Step 2: Run test to verify it fails**

Run: `npm test -- --run src/App.test.tsx`
Expected: FAIL only if an uncovered route regression exists.

**Step 3: Write minimal implementation**

Make only the minimum cleanup changes required to restore passing behavior.

**Step 4: Run test to verify it passes**

Run:

```bash
npm test -- --run src/App.test.tsx
npm run build
```

Expected:

- All tests PASS
- Vite build succeeds

**Step 5: Commit**

```bash
git add src/App.test.tsx src/App.tsx src/pages src/components src/data src/hooks src/styles.css
git commit -m "feat: finish aftershock terminal redesign"
```

## Execution Notes

- Use the attached `image.png` and `landing.png` as the primary visual references for spacing, hierarchy, and layout balance.
- Preserve `Newsreader`, `Inter`, and `Space Grotesk`.
- Avoid reintroducing placeholder copy such as `preview`, `static data only`, or `no live ingestion connected`.
- If `.git` is still unavailable, skip commit commands during execution and note that limitation in the final report.
