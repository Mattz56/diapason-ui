# `DESIGN.md` Specification & Extraction Guide

A single root **`DESIGN.md`** file is the project's persistent visual and UX contract. It eliminates style drift across sessions, tools, and contributors without scattering hidden config folders or proprietary JSON sidecars across the repository.

---

## 1. Dual-Layer Format

Every `DESIGN.md` uses two complementary layers inside one plain Markdown file:
1. **YAML Frontmatter (Machine-Readable Contract):** Normative tokens (colors in hex + optional OKLCH comment/metadata, typography roles, spacing, radii, shadows, motion curves, dials, and declared contrast pairs) that `scripts/token-lint.mjs` validates automatically.
2. **Markdown Body (Human & Agent Rationale):** The creative north star, Named Rules, component semantics, do's/don'ts, and motion budget explaining *why* choices exist and *how* to apply them.

### Canonical `DESIGN.md` Template

```markdown
---
name: "Project Name"
version: "1.0"
mode: "operate" # persuade | operate | read | experience
dials:
  variance: 3      # 1..10
  density: 6       # 1..10
  motion: 3        # 1..10
  expression: 4    # 1..10
motionTier: "tier-1-product" # tier-1-product | tier-2-interactive | tier-3-showstopper
colors:
  canvas: "#F6F5F1"
  surface: "#FFFFFF"
  surface-subtle: "#ECEAE3"
  ink: "#16181D"
  ink-muted: "#575B66"
  border: "#DDDAD0"
  accent: "#1B5E4B"
  on-accent: "#FFFFFF"
  focus: "#1B5E4B"
  success: "#166534"
  success-soft: "#E3F5EA"
  warning: "#8A4F00"
  warning-soft: "#FDF1D8"
  danger: "#B42318"
  danger-soft: "#FDEAE8"
contrastPairs:
  - { fg: "ink", bg: "canvas", usage: "normal" }
  - { fg: "ink", bg: "surface", usage: "normal" }
  - { fg: "ink-muted", bg: "canvas", usage: "normal" }
  - { fg: "ink-muted", bg: "surface", usage: "normal" }
  - { fg: "on-accent", bg: "accent", usage: "normal" }
  - { fg: "focus", bg: "canvas", usage: "nontext" }
  - { fg: "success", bg: "success-soft", usage: "normal" }
  - { fg: "warning", bg: "warning-soft", usage: "normal" }
  - { fg: "danger", bg: "danger-soft", usage: "normal" }
typography:
  display:
    fontFamily: "'Fraunces', Georgia, serif"
    size: "clamp(2.25rem, 4vw, 3.75rem)"
    weight: 600
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  heading:
    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
    size: "1.5rem"
    weight: 600
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  body:
    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
    size: "0.9375rem"
    weight: 400
    lineHeight: 1.55
  mono:
    fontFamily: "'JetBrains Mono', ui-monospace, monospace"
    size: "0.8125rem"
    weight: 500
    lineHeight: 1.4
spacing:
  unit: "4px"
  scale: [4, 8, 12, 16, 24, 32, 48, 64, 96]
radii:
  sm: "6px"
  md: "10px"
  lg: "16px"
  pill: "999px"
elevation:
  strategy: "hairline-and-tonal" # hairline-and-tonal | soft-shadow | layered-glass | brutalist
  card: "none"
  overlay: "0 18px 40px -12px rgb(22 24 29 / 0.16)"
motion:
  fast: "140ms"
  base: "220ms"
  slow: "360ms"
  easeOut: "cubic-bezier(0.16, 1, 0.3, 1)"
  easeInOut: "cubic-bezier(0.65, 0, 0.35, 1)"
---

# Design System: Project Name

## 1. Visual North Star & Atmosphere
One concise paragraph describing the world, physical/cultural metaphor, mood, and how the product should feel in use.

## 2. Named Rules (Project-Specific Laws)
Author 3 to 6 memorable, testable rules unique to this product (e.g., "The Single Accent Rule", "The Tabular Readout Rule", "The Flat Surface Rule"). Named rules give the design system a soul and prevent slow drift.

## 3. Color Palette & Semantic Roles
Explain each token's exact job, surface pairing, dark/light policy, and OKLCH intent.

## 4. Typography & Language Rules
Explain display vs body vs mono roles, minimum display size, tabular numerals, and language-specific rules (EN/FR punctuation, capitalization).

## 5. Layout, Spacing & Grid
Container widths, navigation frame, density policy, and responsive breakpoints.

## 6. Elevation, Surfaces & Geometry
Border treatment, radius mapping, nested radius math, and shadow boundaries.

## 7. Core Components & Interaction States
Concise specs for buttons, inputs, cards/tables, badges, navigation, dialogs, and any project-specific signature components.

## 8. Motion & Signature Budget
Document the active Motion Tier (`tier-1-product`, `tier-2-interactive`, or `tier-3-showstopper`), allowed external primitives (Magic UI / React Bits / GSAP / Three.js), and reduced-motion behavior.

## 9. Do's, Don'ts & Agent Implementation Notes
Concrete guardrails, where tokens live in code (e.g., `src/styles/tokens.css`, Tailwind `@theme`), and explicit anti-patterns to reject.
```

---

## 2. Three-Layer Token Mapping in Code

When translating `DESIGN.md` into CSS or Tailwind v4 (`@theme`), preserve clean separation across three layers:
1. **Primitives** *(optional raw ramp)*: `--palette-pine-700: oklch(...)`
2. **Semantic Tokens** *(used across 95% of UI)*: `--color-canvas`, `--color-surface`, `--color-ink`, `--color-accent`, `--color-border`
3. **Component Tokens** *(only when a reusable primitive needs dedicated state slots)*: `--btn-primary-bg`, `--input-height`

Never hardcode raw hex values inside components once tokens exist.

---

## 3. Master + Page Overrides Pattern

Most apps need **only** a single root `DESIGN.md`.

If a specific surface legitimately needs a different mode or visual register (for example, a marketing landing page `/` paired with a dense `Operate` SaaS app under `/app`, or a streamlined checkout flow):
- Keep the brand core in root `DESIGN.md`.
- Add a focused override file at `docs/design-pages/<page-slug>.md` documenting **only** what intentionally differs (mode, dials, type scale, motion tier, specific palette shifts) and why.
- When working on `<page-slug>`, read `docs/design-pages/<page-slug>.md` first, then inherit everything else from root `DESIGN.md`.

---

## 4. Extracting `DESIGN.md` From an Existing Codebase (`extract` Mode)

When Phase 0 finds an existing UI **without** a `DESIGN.md` and the user approves extracting one:

1. **Inventory the real codebase** (never invent tokens the app doesn't use):
   - Inspect `tailwind.config.*`, `globals.css` / `styles.css`, CSS variables, font imports (`next/font`, `@fontsource`, Google Fonts links), icon library, and 3–5 representative pages/components.
2. **Cluster & normalize:**
   - Identify actual dominant canvas, surface, ink, muted text, border, accent, and status colors.
   - Flag accidental inconsistencies separately (e.g., *"Found 4 near-identical grays `#64748B`, `#6B7280`, `#71717A`, `#737373`—proposing consolidating on `#64748B`"*).
   - Capture the existing typography hierarchy, radii, spacing rhythm, and elevation pattern.
3. **Audit contrast immediately:**
   - Write the extracted `DESIGN.md` with honest `contrastPairs` and run:
     ```bash
     node <skill-dir>/scripts/token-lint.mjs DESIGN.md
     ```
   - Report any failing existing contrast pairs clearly so the user can choose whether to tighten them during extraction or keep them untouched for now.
4. **Distill 3–5 Named Rules** that describe what already makes the product recognizable, plus clear Do's & Don'ts so future features never drift from the incumbent identity.
