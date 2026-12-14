# Three-Tier Motion, Registries & Showstopper Engineering (`motion`)

Motion exists to communicate **causality, spatial continuity, state feedback, or a deliberate brand signature**—never to make static mediocrity wiggle.

Choose the exact tier from the project's **Surface Mode** and **`MOTION` Dial (1–10)** in `DESIGN.md`.

---

## Tier 1 — Product Craft Motion (`MOTION 1–4`)
*Default for `Operate`, `Read`, and clean `Persuade` surfaces.*

Pure CSS transitions (or ultra-light Motion primitives) built around physical responsiveness:
- **The 300ms Ceiling:** Standard UI transitions stay **≤ 300ms** so software feels immediate:
  - Button press / toggles / micro-feedback: `100–150ms`
  - Tooltips / popovers / dropdowns: `140–220ms`
  - Modals / side drawers / bottom sheets: `200–300ms` *(full-viewport mobile sheets may stretch up to `380–450ms` for physical travel distance)*
- **Exits Faster Than Entrances:** Exit durations run ~20% faster than entrances (users already know what is closing).
- **Purposeful Easing Curves (No Generic Defaults):**
  - Entrances & popovers: strong **`ease-out`** (e.g. `cubic-bezier(0.16, 1, 0.3, 1)` or `cubic-bezier(0.22, 1, 0.36, 1)`)—starts fast for instant response, settles cleanly. Never use `ease-in` for elements appearing on screen.
  - On-screen repositioning / layout morphs: **`ease-in-out`** (`cubic-bezier(0.65, 0, 0.35, 1)`).
  - Constant progress / marquees / shimmers: `linear`.
- **GPU-Only Properties:** Animate **only** `transform`, `opacity`, and `clip-path` (plus subtle `filter: blur()` ≤ 10px sparingly). Never animate `width`, `height`, `top`, `left`, `margin`, or `padding`.
- **Interruptible & Instant Sibling Tooltips:** Clicking during an open transition smoothly reverses without locking the UI. In a toolbar of icon tooltips, delay only the first hover (~250ms); moving directly to adjacent icons opens subsequent tooltips at **0ms delay**.

---

## Tier 2 — Interactive Story Motion & Curated Registries (`MOTION 5–7`)
*Ideal for expressive `Persuade` landing pages, product feature sections, and interactive demos.*

### A. Product Story Loops (Living Mockups)
On bento cards or product showcases, do not drop static screenshots or meaningless floating icons—make the visual **act out what the product actually does**:
- A queue/feed receiving a new item while older rows settle downward.
- A live chart scrubber moving smoothly across data points with a synchronized `tabular-nums` readout.
- A workflow connector sending crisp directional pulses from trigger → node → output.
- A prompt or search field stepping realistically through a query and resolving into structured results.

**Strict Rules for Story Loops:**
1. Trigger entrance once via **`IntersectionObserver`** (~25–30% visibility). Never attach raw `window.addEventListener('scroll')` layout reads.
2. **Pause off-screen:** Halt timers / `requestAnimationFrame` loops when the section leaves the viewport and resume on return.
3. **Offset sibling cards** so attention moves gently in reading order instead of pulsing in unison.
4. Apply only to visual cards/mockups—never add gimmick loops to testimonials, pricing tables, or prose blocks.

### B. Curated External Registries (Magic UI & React Bits — Under Strict Budget)
When working in React / Next.js + Tailwind (`shadcn` ecosystem), open-source copy-in registries like **Magic UI** (`@magicui/...`) and **React Bits** (`@react-bits/...`) provide crisp, editable primitives without opaque npm wrappers:
```bash
# Install source code directly into the project only when justified:
npx shadcn@latest add @magicui/<component>
npx shadcn@latest add @react-bits/<Component>-TS-TW
```

**The Spice-Rack Law (Prevents "AI Template Disco"):**
1. **Strict Budget:** `0` on `Operate` / `Read` surfaces; **1 to 2 maximum** signature components per `Persuade` / `Experience` page.
2. **Mandatory Token Assimilation:** Immediately restyle every imported component to inherit `DESIGN.md`'s exact colors, typography, radii, and easing curves—never leave default purple/cyan glows, generic beams, or mismatched fonts intact.
3. **Respect Reduced Motion:** Audit imported components to ensure `prefers-reduced-motion: reduce` freezes loops and disables shaders/parallax cleanly.

---

## Tier 3 — Showstopper / High-Impact Experiences (`MOTION 8–10`)
*Use ONLY when the user opts into a bold, memorable, high-impact or award-grade `Persuade` / `Experience` surface—and propose the exact library choice upfront during Discovery.*

### A. GSAP Choreography Track (`gsap`, `ScrollTrigger`, `SplitText`, `Flip`, optional `Lenis`)
Best for **editorial storytelling, kinetic typography, pinned product walkthroughs, and seamless state/grid morphing**.

High-taste patterns:
- **Authored Hero Sequence:** A single cohesive GSAP timeline orchestrating headline mask reveal (`clip-path` or line-split), media settle, and primary CTA entry within ~1.0–1.4s total (never making users wait 4 seconds to read the H1).
- **Pinned Narrative Scroll (`ScrollTrigger`):** Pin a product frame or visual diagram while concise chapters transition beside it—using `scrub` smoothly with clear progress cues and zero stuck scroll traps.
- **Layout Morphing (`Flip`):** Smooth shared-element transitions when filtering portfolios, expanding showcase cards, or switching visual stages.

**GSAP Engineering Guardrails:**
- Always scope animations inside **`gsap.context()`** (or **`useGSAP()`** in React) so every tween and `ScrollTrigger` reverts cleanly on unmount/navigation.
- Use **`gsap.matchMedia()`** to separate desktop choreography from simplified mobile layouts AND automatically disable heavy motion under `(prefers-reduced-motion: reduce)`.
- Never hijack native scroll abruptly on short pages or break anchor links (`#section`), keyboard PageDown/Tab scrolling, or mobile touch momentum.

### B. Three.js / WebGL / GLSL Shader Track (`three`, `@react-three/fiber`, `@react-three/drei`)
Best for **sculptural 3D product showcases, interactive lighting/material studies, spatial data landscapes, or subtle bespoke GLSL background atmospheres**.

High-taste patterns:
- **1 Focal Centerpiece Max:** Dedicate a single `<Canvas>` to the hero or signature showcase section. Never stack multiple independent WebGL contexts on one page (browser context limits + battery drain).
- **Art-Directed Lighting & Palette:** Match scene lighting, fog, background clear color, and PBR roughness/metalness directly to `DESIGN.md`'s palette—an unstyled neon torus knot or rainbow particle field ruins craft instantly.
- **Pointer Restraint:** Use damped linear interpolation (`lerp`) for subtle camera or object response to cursor movement—smooth mass, never jittery tracking.

**Three.js Performance, Memory & A11y Guardrails (Non-Negotiable):**
1. **Dynamic / Lazy Import:** Load Three.js/R3F asynchronously (`next/dynamic` with `ssr: false` or `React.lazy`) behind a matching static CSS/poster surface so First Contentful Paint and text legibility are instant.
2. **Cap Pixel Ratio:** Set `dpr={[1, 2]}` (or `Math.min(window.devicePixelRatio, 2)`)—never render 3x–4x retina shaders unnecessarily.
3. **Pause Offscreen:** Render on demand (`frameloop="demand"`) or pause the animation loop whenever the canvas leaves the viewport (`IntersectionObserver`) or tab becomes hidden (`document.visibilityState`).
4. **Explicit GPU Disposal:** Dispose geometries, materials, textures, render targets, and WebGL renderer on component unmount to prevent memory leaks across route changes.
5. **Graceful Degradation:** Detect WebGL failure / low-power mobile / `prefers-reduced-motion: reduce` and render a composed static fallback image, SVG geometry, or refined tonal surface automatically.
6. **Accessible Layering:** Mark decorative WebGL canvases `aria-hidden="true"` and keep all real headlines, descriptions, and CTAs as crisp semantic HTML layered cleanly above with verified contrast.

---

## Universal Reduced-Motion Baseline

Every project ships this baseline (adapted for CSS + JS libraries):

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```
*(In JS: also check `window.matchMedia('(prefers-reduced-motion: reduce)').matches` before initializing GSAP scroll scrubs, Lenis smooth scroll, story loops, or continuous Three.js rotation.)*
