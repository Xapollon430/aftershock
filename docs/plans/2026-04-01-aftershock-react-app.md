# Aftershock React App Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a frontend-only React app with a public landing page and a separate `/app` workspace shell for Aftershock.

**Architecture:** Use a small Vite-based React app with React Router, shared design tokens, and a limited component set. Keep state local, use static sample data, and make the `/app` route explicitly present itself as a preview shell rather than a live connected product.

**Tech Stack:** React, TypeScript, Vite, React Router, Vitest, Testing Library, CSS

---

### Task 1: Scaffold the app shell and toolchain

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `tsconfig.node.json`
- Create: `vite.config.ts`
- Create: `index.html`
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Create: `src/styles.css`
- Create: `src/test/setup.ts`

**Step 1: Write the failing test**

Create a route-render test that expects landing-page copy and app-shell copy to exist from two different routes.

**Step 2: Run test to verify it fails**

Run: `npm test -- --run`
Expected: FAIL because the React app and test setup do not exist yet

**Step 3: Write minimal implementation**

Add the Vite app scaffold, test config, and route shell so the test can render.

**Step 4: Run test to verify it passes**

Run: `npm test -- --run`
Expected: PASS for initial route rendering

**Step 5: Commit**

Git commit is not available unless the project is initialized as a repository.

### Task 2: Build the public landing page

**Files:**
- Create: `src/pages/LandingPage.tsx`
- Modify: `src/App.tsx`
- Modify: `src/styles.css`

**Step 1: Write the failing test**

Add assertions for the public headline, signal explanation, sector coverage section, and primary CTA.

**Step 2: Run test to verify it fails**

Run: `npm test -- --run`
Expected: FAIL because the landing page content is incomplete

**Step 3: Write minimal implementation**

Build the landing page using the approved structure and copy direction:

- hero
- signal advantage
- sectors
- workflow
- final CTA

**Step 4: Run test to verify it passes**

Run: `npm test -- --run`
Expected: PASS for landing page assertions

**Step 5: Commit**

Git commit is not available unless the project is initialized as a repository.

### Task 3: Build the `/app` workspace shell

**Files:**
- Create: `src/pages/AppShellPage.tsx`
- Modify: `src/App.tsx`
- Modify: `src/styles.css`

**Step 1: Write the failing test**

Add assertions for the app workspace heading, preview status, navigation, and empty-state messaging.

**Step 2: Run test to verify it fails**

Run: `npm test -- --run`
Expected: FAIL because the app shell content is incomplete

**Step 3: Write minimal implementation**

Implement the app shell with:

- left navigation
- top status bar
- summary band
- issue list
- detail panel
- explicit preview-state messaging

**Step 4: Run test to verify it passes**

Run: `npm test -- --run`
Expected: PASS for app shell assertions

**Step 5: Commit**

Git commit is not available unless the project is initialized as a repository.

### Task 4: Refine styling and responsive behavior

**Files:**
- Modify: `src/styles.css`
- Modify: `src/pages/LandingPage.tsx`
- Modify: `src/pages/AppShellPage.tsx`

**Step 1: Write the failing test**

Add focused tests for navigation links and visible labels that support mobile/desktop structure without relying on layout snapshots.

**Step 2: Run test to verify it fails**

Run: `npm test -- --run`
Expected: FAIL when expected labels or navigational affordances are missing

**Step 3: Write minimal implementation**

Apply design-token styling, responsive layout rules, section rhythm, hover states, and empty-state polish to match the approved design.

**Step 4: Run test to verify it passes**

Run: `npm test -- --run`
Expected: PASS with all route and content assertions green

**Step 5: Commit**

Git commit is not available unless the project is initialized as a repository.

### Task 5: Verify the final build

**Files:**
- Modify: `package.json`
- Review: `src/**/*`

**Step 1: Write the failing test**

No new behavior test. Verification is the build itself.

**Step 2: Run test to verify it fails**

Run: `npm run build`
Expected: FAIL until the project is fully wired and typed correctly

**Step 3: Write minimal implementation**

Fix any remaining typing, routing, or build configuration issues.

**Step 4: Run test to verify it passes**

Run: `npm test -- --run`
Run: `npm run build`
Expected: PASS for both

**Step 5: Commit**

Git commit is not available unless the project is initialized as a repository.

Plan complete and saved to `docs/plans/2026-04-01-aftershock-react-app.md`.

Two execution options:

**1. Subagent-Driven (this session)** - I dispatch fresh subagent per task, review between tasks, fast iteration

**2. Parallel Session (separate)** - Open new session with executing-plans, batch execution with checkpoints

Because you already asked me to build the app now, I will proceed in this session and execute the plan locally without delegation.
