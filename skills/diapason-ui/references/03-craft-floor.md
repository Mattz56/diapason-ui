# The Immutable Craft Floor

Everything in this file is **objective UI/UX engineering science**. These standards apply across every aesthetic—whether minimalist Swiss editorial, dense fintech cockpit, or high-impact Three.js showcase. They guarantee cleanliness, legibility, usability, and polish without ever forcing two projects to look alike.

Load this right before writing UI code or during `polish` and `audit`.

---

## 1. Cognitive Ergonomics & UX Laws

- **Working Memory Limit (Cowan ≤4):** Never force a user to evaluate more than 4 competing choices, actions, or metrics at a single decision point. Group, rank, or use progressive disclosure when complexity exceeds 4.
- **Hick's Law:** One unmistakable primary action per view or section. Secondary actions visually recede; tertiary actions belong in ghost controls or menus.
- **Fitts's Law:** Every interactive target (buttons, icon controls, tabs, checkboxes, nav links) maintains at least a **44×44 CSS px** hit area on touch devices (a compact 32–36px visual button keeps a 44px hit box via padding or pseudo-element). Place primary mobile actions in the comfortable lower-half **thumb zone**.
- **Gestalt Proximity:** Spacing *inside* a logical group must be strictly tighter than spacing *between* separate groups. Always place **more space above a heading than below it** so the heading visually belongs to the content it introduces.
- **Doherty Threshold (<400ms):** Respond to user input within 100ms (active press feedback, optimistic updates). For asynchronous operations >300ms, show layout-matched skeleton loaders rather than an empty box or generic centered spinner.

---

## 2. Color Science & Perceptual Contrast (OKLCH + WCAG 2.2)

- **Design in OKLCH, ship with safe sRGB fallbacks:** Author palettes using perceptual lightness (`oklch(L C H)`) so light/dark ramps and semantic state pairs feel evenly balanced to the human eye. Provide crisp hex equivalents in `DESIGN.md` for universal tooling compatibility.
- **Tinted Neutrals (No Lifeless Grays):** Avoid raw `#000000` ink on white or sterile `#808080` grays. Give background, surface, border, and ink neutrals a subtle chroma (`0.003` to `0.014`) aligned with the brand's hue temperature (warm paper, cool mineral, deep slate, etc.).
- **60–30–10 & Single-Accent Discipline:** ~60% calm canvas, ~30% structured surfaces and ink, ≤10% primary accent reserved strictly for action and focal cues. Semantic state colors (`success`, `warning`, `danger`, `info`) communicate meaning—never arbitrary decoration.
- **WCAG 2.2 AA Minimum (Non-Negotiable):**
  - Normal body text, labels, and input placeholders: **≥ 4.5:1** contrast ratio (aim ≥ 7:1 for long reading copy).
  - Large text (≥ 24px regular or ≥ 18.67px bold): **≥ 3.0:1**.
  - Essential UI boundaries, icons carrying meaning, and focus indicators: **≥ 3.0:1**.
- **APCA Perceptual Awareness:** Thin light text on dark backgrounds loses legibility faster than WCAG 2 ratios suggest. On dark surfaces, avoid ultra-thin font weights (`100–300`) for small copy, slightly boost foreground lightness or weight, and verify visually.
- **Tint Secondary Text on Colored Surfaces:** Never place muddy gray text on a saturated colored banner or button—derive secondary text from the surface hue or foreground ink with verified contrast.
- **Never Rely on Color Alone:** Pair status hues with icons, text labels, or patterns so color-blind users never miss state changes.

---

## 3. Typography Engineering

- **Deliberate Type Roles:** Assign distinct jobs to **Display**, **Body**, and (when displaying code or measured data) **Monospace**. Never let a display face shrink into small UI labels, and never use monospace purely as a "tech costume" on non-data prose.
- **Verify Font Loading:** Ensure every chosen font actually loads (self-hosted WOFF2, Google Fonts, or intentional system stack) with metrics-matched fallbacks to prevent layout shift (`font-display: swap`).
- **Clear Scale & Fluidity:** Establish unmistakable size and weight jumps between levels (use a modular ratio or consistent Tailwind steps; apply CSS `clamp()` smoothly for fluid display headings across mobile and desktop).
- **Optimal Line Length & Wrapping:**
  - Body paragraphs: **45–75ch** (ideal ~60–68ch).
  - Apply `text-wrap: balance` on headings and short callouts, and `text-wrap: pretty` on body copy to eliminate awkward single-word orphans.
- **Optical Tracking & Line Height:**
  - Large display headlines: tighten tracking subtly (`-0.015em` to `-0.04em` floor—never crush glyphs together) with compact line height (`0.95` to `1.15`).
  - Body copy: neutral tracking (`0em`), generous line height (`1.45` to `1.65`).
  - Small uppercase labels/eyebrows (if used purposefully): positive tracking (`+0.06em` to `+0.12em`).
- **Tabular Numerals:** Set `font-variant-numeric: tabular-nums` on every price, counter, KPI, timer, percentage, and data table cell so digits align vertically and never jitter when updating.

---

## 4. Spatial Rhythm, Geometry & Elevation

- **Consistent Base Grid:** Derive every padding, gap, and margin from a disciplined **4px / 8px** scale (no arbitrary magic pixels like `13px` or `29px` unless solving a specific optical alignment offset).
- **Optical vs Mathematical Alignment:** Icons next to text, circular buttons, play triangles, and large display letters often look off-center when centered mathematically—nudge visually by 1–2px where optical weight demands it.
- **Concentric (Nested) Border-Radius Formula:** Whenever a rounded element sits inside a rounded container with padding/gap `< 32px`:
  ```text
  inner_radius = max(0, outer_radius - gap)
  ```
  *(Example: a `16px` card with `8px` padding holds an `8px` inner element; if the result is ≤2px, keep the inner shape crisp or square.)*
- **Single Elevation Language:** Declare depth **once** per surface family—either crisp `1px` hairline borders + subtle surface tonal step, **or** directional soft shadows. Avoid the "ghost card" (a high-contrast 1px border fighting a heavy wide shadow simultaneously).
- **No Unilateral Accent Stripes:** Avoid placing a thick colored border down only one side of a rounded card or toast. Convey state through a subtle tinted surface (`-soft`), a complete hairline border, or a crisp leading icon/badge.
- **No Nested Cards:** Avoid stacking bordered/shadowed cards inside other cards. Use spacing, typography, hairlines, or subtle tonal bands for internal grouping.

---

## 5. Browser Chrome & Invisible Craft Details

The parts of the page users notice subconsciously—and models skip almost every time:
- **`::selection`** styled from the project's accent or ink token with verified contrast.
- **`caret-color`** aligned with the primary ink or accent in inputs and editors.
- **`:focus-visible`** explicit, high-contrast ring (`2px` solid + `2px` offset) everywhere; never `outline: none` without a superior visible replacement.
- **`text-underline-offset`** (`0.18em`–`0.25em`) and `text-decoration-thickness` refined on inline links so underlines never collide with descenders.
- **`color-scheme: light` / `dark`** declared on `:root` so native scrollbars, form controls, and browser chrome match the surface polarity.
- **Subtle scrollbars** (when custom styling is appropriate) that stay unobtrusive without hiding overflow affordances.

---

## 6. Complete Interaction State Matrix

Ship every interactive control and view with its applicable states—not just the happy path:

| State | Standard |
| :--- | :--- |
| **Default** | Clear affordance; users can tell at a glance what is clickable vs static. |
| **Hover** | Crisp, responsive cue (surface tint, ink shift, border tightening, or subtle lift). Never hide critical info behind hover-only interactions (breaks touch & keyboard). |
| **Focus (`:focus-visible`)** | Unmistakable keyboard ring (`≥3:1` contrast), logical tab order matching visual flow. |
| **Active / Pressed** | Immediate tactile response (`scale(0.98)` or `translateY(1px)` or deeper surface step). |
| **Disabled** | Clearly muted (`opacity` + `cursor: not-allowed` / `aria-disabled`), and accompanied by explanation when the reason isn't obvious. |
| **Loading** | Layout-shaped skeleton placeholders or inline button progress state preserving button width (zero layout jump). |
| **Empty / First-Run** | Purposeful starting view explaining what belongs here and offering one clear action to create or import the first item. |
| **Error** | Inline next to the failing field or region, plain language stating *what failed* and *how to fix it*, preserving user input. Never `window.alert()`. |
| **Success** | Clear, quiet confirmation (non-blocking toast or inline state shift) without intrusive modals or fake enthusiasm. |
| **Overflow / Long Content** | Tested with very long names, 0 items, 100+ items, slow images, and missing avatars (graceful truncation, wrapping, or constrained scroll container). |

---

## 7. Responsive, Semantic & Performance Floor

- **True Responsive Reflow:** Design intentionally for **320px**, **375–430px**, **768px**, **1024px**, and **1440px+**. Zero page-level horizontal scrolling at **320 CSS px** (isolate wide tables/code blocks in labeled scrollable containers).
- **Zoom Resilience:** Interface remains readable and usable up to **200% browser zoom**.
- **Semantic HTML & ARIA:** Use native `<button>` for actions, `<a href>` for navigation, `<label>` bound to inputs, landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), one `<h1>` per page in clean heading order, meaningful `alt` text on informative images (`alt=""` on decorative ones), and a keyboard **Skip to main content** link.
- **Media & CLS Hygiene:** Always reserve explicit `width`/`height` or `aspect-ratio` on images, videos, and canvas containers so layout never jumps during load. Lazy-load below-the-fold media and heavy bundles.
- **Clean Motion Floor:** Animate GPU-friendly properties (`transform`, `opacity`, `clip-path`), respect `prefers-reduced-motion: reduce`, and follow the three-tier motion rules in [07-motion-and-showstopper.md](07-motion-and-showstopper.md).
