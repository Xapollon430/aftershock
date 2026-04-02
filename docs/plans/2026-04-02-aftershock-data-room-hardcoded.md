# Aftershock Data Room Hardcoded Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Replace `/app/data-room` with a hard-coded replica of the provided `Signal Explorer` reference, including the exact complaint cards and side-rail content.

**Architecture:** Keep the route and shared terminal shell intact, but move the `Data Room` body away from live shared feed data and into a local, route-specific hard-coded content model. Update the page-specific CSS and tests so the route renders the exact fixed content the user requested.

**Tech Stack:** React 18, TypeScript, React Router, Vite, Vitest, Testing Library, tokenized CSS in `src/styles.css`

---

### Task 1: Lock The Hard-Coded Data Room Requirements In Tests

**Files:**
- Modify: `src/App.test.tsx`

**Step 1: Write the failing test**

Update the `/app/data-room` test to assert:

- `Displaying 1,242 raw narratives`
- `CFPB-ID: #892-229`
- `PACER-ENTRY: 44-CIV-902`
- `FTC-SIGNAL: #XJ-1029`
- `Aggregated Sentiment`
- `Top Mentioned Entities`
- `Critical Signal Detected`

**Step 2: Run test to verify it fails**

Run: `npm test -- --run src/App.test.tsx`
Expected: FAIL because the current route still renders the generic narrative feed instead of the exact reference content.

**Step 3: Write minimal implementation**

Do not change production code yet. Only add the assertions needed to prove the route is still wrong.

**Step 4: Run test to verify it fails correctly**

Run: `npm test -- --run src/App.test.tsx`
Expected: FAIL specifically on the new exact-content assertions.

**Step 5: Commit**

```bash
git add src/App.test.tsx
git commit -m "test: lock exact data room replica requirements"
```

### Task 2: Replace Data Room Content With Hard-Coded Reference Data

**Files:**
- Modify: `src/pages/DataRoomPage.tsx`

**Step 1: Write the failing test**

Use the failing test from Task 1 as the red phase.

**Step 2: Run test to verify it fails**

Run: `npm test -- --run src/App.test.tsx`
Expected: FAIL on the new `/app/data-room` expectations.

**Step 3: Write minimal implementation**

Rewrite `src/pages/DataRoomPage.tsx` to use a local hard-coded data model for:

- page stats
- filters
- three complaint cards
- aggregated sentiment values
- topic breakdown
- signal correlation copy
- top-mentioned entities
- floating critical signal content

Keep the route at `/app/data-room`, but stop deriving the main complaint feed from `LiveTerminalState`.

**Step 4: Run test to verify it passes**

Run: `npm test -- --run src/App.test.tsx`
Expected: PASS for the new Data Room assertions.

**Step 5: Commit**

```bash
git add src/pages/DataRoomPage.tsx src/App.test.tsx
git commit -m "feat: hard-code exact data room page content"
```

### Task 3: Match The Reference Layout And Styling

**Files:**
- Modify: `src/styles.css`
- Modify: `src/pages/DataRoomPage.tsx`

**Step 1: Write the failing test**

No new behavior test is needed if Task 2 already covers the exact content. Use visual/layout implementation against the approved design and existing assertions.

**Step 2: Run test to verify baseline is green before styling**

Run: `npm test -- --run src/App.test.tsx`
Expected: PASS before layout polish.

**Step 3: Write minimal implementation**

Adjust the Data Room-specific markup and CSS so the route more closely matches the supplied HTML:

- page header geometry
- filter bar structure
- complaint card layout
- side-rail spacing
- visualizer block
- floating alert dock

**Step 4: Run test and build to verify no regression**

Run:

```bash
npm test -- --run src/App.test.tsx
npm run build
```

Expected:

- Tests PASS
- Build succeeds

**Step 5: Commit**

```bash
git add src/styles.css src/pages/DataRoomPage.tsx
git commit -m "feat: match data room reference layout"
```

### Task 4: Final Verification

**Files:**
- Modify: `src/App.test.tsx` only if cleanup is needed

**Step 1: Write the failing test**

If any exact-reference text or CTA remains unprotected, add the smallest missing assertion now.

**Step 2: Run test to verify it fails**

Run: `npm test -- --run src/App.test.tsx`
Expected: FAIL only if the missing assertion reveals a real gap.

**Step 3: Write minimal implementation**

Make the minimum cleanup change needed to restore the exact page content.

**Step 4: Run full verification**

Run:

```bash
npm test -- --run
npm run build
```

Expected:

- All tests PASS
- Production build succeeds

**Step 5: Commit**

```bash
git add src/App.test.tsx src/pages/DataRoomPage.tsx src/styles.css
git commit -m "feat: finish exact hard-coded data room replica"
```

## Execution Notes

- Prioritize the user’s pasted HTML over the previous generic `Data Room` implementation.
- Preserve accessibility labels and route structure where possible.
- The three complaint cards must remain hard-coded and in the same order as the reference.
- If `.git` is still unavailable, skip commit commands and note that in the final report.
