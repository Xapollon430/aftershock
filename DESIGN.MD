```markdown
# Design System: Premium Dark Intelligence

## 1. Overview & Creative North Star

The Creative North Star for this system is **"The Sovereign Intelligence."**

Unlike consumer-grade dashboards that clutter the viewport with cards and borders, this system treats data as a high-stakes asset. It moves away from the "SaaS template" look toward a digital environment that feels like a private terminal in a high-security vault.

We break the "standard" layout by embracing **Intentional Asymmetry**. Significant negative space is not "empty"—it is "room to think." We use a mix of hyper-technical data components (Signal Green) and authoritative, editorial-style headlines (Newsreader) to create a tension between modern computational power and "old money" institutional trust. The goal is to provide a "Signal vs. Noise" experience where the interface disappears, leaving only the prophecy.

---

## 2. Colors: Depth, Not Lines

### Palette Strategy

The palette is rooted in `surface_container_lowest` (#0E0E0E) and `background` (#131313). This isn't just "dark mode"; it is a multi-layered obsidian environment.

- **Signal Green (`primary_container`: #00FF41):** Used exclusively for high-integrity data points, active intelligence, and "go" signals.
- **Alert Purple (`secondary_container`: #8F0193):** Reserved for market volatility, high-severity risks, and exclusive "Aftershock" events.
- **Neutral Depth:** We utilize the `surface_container` tiers (Low to Highest) to create meaning.

### The "No-Line" Rule

**Explicit Instruction:** Designers are prohibited from using 1px solid borders to section content. Boundaries must be defined through background color shifts.

- _Example:_ A `surface_container_low` sidebar sitting against a `surface` background.
- _Why:_ Lines create visual noise. Tonal shifts create atmosphere.

### Surface Hierarchy & Nesting

Treat the UI as a series of physical layers—like stacked sheets of tinted glass.

- **Base:** `surface_dim` (#131313)
- **Sectioning:** `surface_container_low` (#1C1B1B)
- **Primary Interaction Objects:** `surface_container_high` (#2A2A2A)
- **Floating Intelligence Modals:** `surface_bright` (#3A3939)

### The "Glass & Gradient" Rule

To elevate the experience, use **Glassmorphism** for floating elements. Apply `surface_variant` at 60% opacity with a `40px` backdrop-blur. For CTAs, use a subtle radial gradient from `primary_fixed` to `primary_container` to give the "Signal Green" a soft, bioluminescent glow rather than a flat, matte finish.

---

## 3. Typography: The Authority of the Word

The typography hierarchy is a dialogue between the _Technician_ and the _Director_.

- **Display & Headlines (Newsreader):** Use `display-lg` through `headline-sm` for narrative-driven insights. The serif font conveys institutional power. Headlines should often be "oversized" and left-aligned with significant bottom margins (`spacing-12`) to create an editorial feel.
- **Technical Data (Inter):** Use `title-md` and `body-md` for data descriptions. The clean sans-serif ensures legibility in high-density intelligence reports.
- **Metadata & Labels (Space Grotesk):** Use `label-md` and `label-sm` for timestamps, tickers, and coordinates. These should always be in All-Caps with a `0.05rem` letter-spacing to mimic terminal readouts.

---

## 4. Elevation & Depth: Tonal Layering

### The Layering Principle

Depth is achieved by "stacking" surface tiers. To draw attention to a "High-Risk Intelligence" report, do not use a shadow; instead, place a `surface_container_highest` container inside a `surface_container_lowest` background.

### Ambient Shadows

When a "floating" effect is mandatory (e.g., a critical alert modal), use the **Ambient Shadow**:

- **Color:** `primary_fixed_dim` (#00E639) at 4% opacity.
- **Blur:** `60px`.
- **Spread:** `-10px`.
- This mimics the glow of a screen in a dark room rather than a "drop shadow."

### The "Ghost Border" Fallback

If accessibility requires a container definition, use a **Ghost Border**:

- Token: `outline_variant` at 15% opacity.
- Width: `1px`.
- _Note:_ Never use 100% opaque borders.

---

## 5. Components: The Intelligence Toolkit

### Buttons (Tactile Authority)

- **Primary:** `primary_container` background with `on_primary_container` text. 0px corner radius. No border.
- **Secondary:** `surface_container_highest` background. Subtle `outline_variant` (20% opacity) "Ghost Border."
- **Tertiary:** Text-only in `primary_fixed_dim`. Underline only on hover using a 1px `primary` stroke.

### Input Fields (Minimalist Entry)

- No background fill. Only a bottom stroke using `outline_variant` (20%).
- On focus, the stroke animates to `primary_container` (Signal Green) with a soft glow effect.

### Intelligence Cards

- **Forbid dividers.** Use `spacing-8` (1.75rem) of vertical whitespace to separate header from content.
- **Data Viz:** Incorporate "Tremor Lines" (thin 0.5px waveforms) using the `primary` token to represent market pulse behind the data.

### Exclusive Component: The "Pulse Indicator"

A small, breathing (opacity animation 50% -> 100%) circle using `primary_container` or `secondary_container` placed next to live intelligence to indicate real-time data streaming.

---

## 6. Do’s and Don'ts

### Do:

- **Embrace Asymmetry:** Place a large serif headline on the left and a small technical data table on the far right.
- **Use High-Contrast Grids:** Overlay a subtle 20px x 20px grid pattern (`on_surface` at 3% opacity) on the background to imply a structured, mathematical environment.
- **Monochromatic Data:** Keep 90% of data viz in `on_surface_variant` (gray), using `primary_container` (green) only for the "Signal."

### Don't:

- **No Rounded Corners:** Everything is `0px` radius. Roundness implies "friendly" and "consumer." We are "authoritative" and "sharp."
- **No Generic Icons:** Use custom, thin-stroke (1px) icons. Avoid filled-in, playful iconography.
- **No Centered Layouts:** Center-aligned text or components feel like a marketing landing page. Keep everything grit-aligned and left or right-justified for an "Intelligence Report" aesthetic.
- **No Solid Dividers:** Do not use `
` tags or solid 1px lines to separate list items. Use background-tier shifts or whitespace.

---

_Director's Final Note: Remember, we are not building an app. We are building a lens through which the world's most powerful firms view the future. Every pixel must feel earned._
```
