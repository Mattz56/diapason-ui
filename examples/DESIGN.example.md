---
name: "Meridian Field"
version: "1.0"
mode: "operate"
dials:
  variance: 3
  density: 6
  motion: 3
  expression: 5
motionTier: "tier-1-product"
colors:
  canvas: "#F6F5F0"
  surface: "#FFFFFF"
  surface-subtle: "#EBE9E1"
  ink: "#16191D"
  ink-muted: "#535862"
  border: "#DCD8CC"
  accent: "#1C5D4A"
  on-accent: "#FFFFFF"
  focus: "#1C5D4A"
  success: "#146338"
  success-soft: "#E1F3E8"
  warning: "#854D0E"
  warning-soft: "#FEF3C7"
  danger: "#B42318"
  danger-soft: "#FDECEB"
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
    size: "clamp(2rem, 3.5vw, 3rem)"
    weight: 600
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  heading:
    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
    size: "1.25rem"
    weight: 600
    lineHeight: 1.3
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
  strategy: "hairline-and-tonal"
  card: "none"
  overlay: "0 18px 40px -12px rgb(22 25 29 / 0.16)"
motion:
  fast: "130ms"
  base: "210ms"
  slow: "320ms"
  easeOut: "cubic-bezier(0.16, 1, 0.3, 1)"
  easeInOut: "cubic-bezier(0.65, 0, 0.35, 1)"
---

# Design System: Meridian Field

## 1. Visual North Star & Atmosphere
**North Star: "The Topographic Field Notebook"**
Meridian Field is an offline-first alpine weather and trail observation workspace designed for bright outdoor daylight readability. Surfaces feel like crisp matte field stationery laid over warm mineral paper, paired with disciplined pine-green action cues and tabular instrument readouts.

## 2. Named Rules
1. **The Daylight Polarity Rule:** Light mode is the primary operating surface for glare readability outdoors; ink uses tinted slate (`#16191D`), never raw `#000000`.
2. **The Tabular Instrument Rule:** Every elevation, wind speed, barometric delta, coordinate, and timestamp uses `JetBrains Mono` with `font-variant-numeric: tabular-nums`.
3. **The Single Pine Signal Rule:** `accent` (`#1C5D4A`) marks only the primary view action, active focus ring, and active route indicator—never decorative icons or section backgrounds.
4. **The Flat Field Sheet Rule:** Resting panels rely exclusively on `1px` hairline borders and surface contrast; shadows are reserved strictly for dialogs and floating sheets.

## 3. Color Palette & Semantic Roles
- **Canvas (`#F6F5F0` / `oklch(96.8% 0.007 98)`):** Primary warm-paper workspace ground.
- **Surface (`#FFFFFF`):** Elevated cards, log entries, and input fields.
- **Surface Subtle (`#EBE9E1`):** Secondary fills, inactive chips, and hover states.
- **Ink (`#16191D`) & Ink Muted (`#535862`):** Primary copy and metadata, both verified ≥ 4.5:1 on Canvas and Surface.
- **States (`success`, `warning`, `danger`):** Paired exclusively with their `-soft` backgrounds and a leading icon so weather advisories never rely on hue alone.

## 4. Typography & Language Rules
- **Fraunces** is restricted to page titles and empty-state headings (`>= 20px`, weight `600`).
- **Plus Jakarta Sans** carries all UI copy, forms, and navigation in sentence case.
- **JetBrains Mono** carries measured data only.
- Apply `text-wrap: balance` on headings and `text-wrap: pretty` on descriptions.

## 5. Layout, Spacing & Grid
- Base 4px unit (`4, 8, 12, 16, 24, 32, 48, 64, 96`).
- Desktop (`>= 1024px`): 256px sidebar + fluid workspace capped at 1280px.
- Mobile (`< 1024px`): sticky 56px top bar + primary capture action anchored in the bottom thumb zone.

## 6. Elevation, Surfaces & Geometry
- Radii: `6px` small controls/tags, `10px` buttons/inputs, `16px` panels/dialogs, `999px` status pills.
- Concentric radius formula (`inner = outer - gap`) enforced inside padded containers.
- Zero unilateral colored left stripes and zero nested bordered cards.

## 7. Core Components & Interaction States
- **Primary Button:** `44px` height, `accent` fill, `on-accent` text, `10px` radius, `scale(0.98)` press feedback, `2px` focus ring with `2px` offset.
- **Observation Log Row:** Compact table/list hybrid with tabular metrics, clear hover wash, and full keyboard traversal.
- **All 10 States:** Every data panel ships explicit loading skeletons, offline indicator, actionable empty state, and inline error recovery.

## 8. Motion & Signature Budget
- **Tier 1 (`tier-1-product`):** CSS transitions capped at `220ms` (`transform` & `opacity` only), exits 20% faster than entrances.
- **External Registries Budget:** `0` decorative WebGL/Magic UI/React Bits components inside the operational app.
- **`prefers-reduced-motion: reduce`:** Instantly disables transforms and transitions.

## 9. Do's, Don'ts & Agent Implementation Notes
- **Do** consume semantic CSS custom properties generated from the frontmatter tokens.
- **Do** preserve `>= 44×44px` touch hit areas for gloved or one-handed trail usage.
- **Don't** introduce decorative gradients, sparkles, or hardcoded hex colors in components.
- **Don't** replace tabular measurement lists with repetitive 3-column feature cards.
