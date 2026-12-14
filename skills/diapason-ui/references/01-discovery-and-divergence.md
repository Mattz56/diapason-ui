# Discovery Interview & Divergence Engine

Great interfaces rarely fail during CSS coding—they fail in the first two minutes when the agent assumes the wrong product goal, guesses a generic visual cliché, or skips aligning with the user.

This playbook governs **Phase 0 (Initialization)**, **Round 1 (Discovery Questions)**, and **Round 2 (Divergent Art Direction)** before a single component is built.

---

## Phase 0 — Silent Reconnaissance & `DESIGN.md` Check

Before asking the user anything, read the repository quietly:
- Package manifest & styling layer (React / Next.js / Vue / Svelte / Astro / plain HTML, Tailwind v3/v4, CSS Modules, shadcn/ui, icon packages, GSAP, Three.js, Motion).
- Existing tokens, theme files, global CSS, font imports, logos, and primary pages.
- Product language (English, French, bilingual, etc.).
- Presence of `DESIGN.md` at the repo root (or `docs/DESIGN.md`).

Never ask questions whose answers are already visible in the repository.

### Branching on `DESIGN.md`

1. **`DESIGN.md` is present:**
   - Adopt it as the active visual contract.
   - Check if a page-specific override exists in `docs/design-pages/<page-slug>.md`.
   - Only trigger a new Art Direction round if the user explicitly asked for a redesign or visual replacement.

2. **`DESIGN.md` is absent AND existing UI code is present:**
   - Give a 3-line summary of the incumbent visual identity you detected (colors, fonts, component library, aesthetic feel).
   - Ask the user which path they prefer:
     - **A. Formalize from existing UI (Recommended for evolving products):** Inspect existing styles and generate a clean `DESIGN.md` capturing current brand DNA (tightening contrast and token structure), then continue.
     - **B. Fresh Redesign:** Treat the current UI as reference/anti-reference and run full Discovery + Divergence to author a brand-new `DESIGN.md`.
     - **C. Narrow Scoped Edit:** Skip creating `DESIGN.md` and match the current codebase conventions for this isolated task.

3. **`DESIGN.md` is absent AND greenfield / new UI:**
   - Move straight into **Round 1**.

---

## Round 1 — High-Leverage Discovery Interview

Ask **3 to 4 focused questions in one compact batch**, then wait. Use the agent's structured question tool when available; otherwise present numbered choices cleanly in text.

Skip any question already settled by the prompt or repository.

### The Core Discovery Questions

1. **Surface & Primary Job**
   - What type of experience is this, and what is the single most important thing the visitor must accomplish?
   - Choices:
     - *Persuade* — Landing page, product showcase, marketing site, pricing (goal: convince & convert)
     - *Operate* — Web app, SaaS workspace, dashboard, editor, settings (goal: speed, clarity & task completion)
     - *Read* — Documentation, editorial publication, knowledge base, blog (goal: comprehension & reading comfort)
     - *Experience* — Portfolio, agency site, interactive story, launch spectacle (goal: emotion & unforgettable impression)

2. **Visual Ambition & Impact Level**
   - How bold should the interface feel?
   - Choices:
     - *Timeless & Restrained* — Ultra-clean, quiet authority, frictionless utility
     - *Editorial & Crafted* — Strong typography, deliberate whitespace, refined tactile details
     - *Bold & Distinctive* — Unmistakable visual personality, unexpected composition, strong brand voice
     - *Showstopper / High-Impact ("Wow" Factor)* — Award-style experiential UI; explicitly consider **GSAP** choreography (`ScrollTrigger`, `SplitText`, `Flip`) and/or **Three.js / WebGL** interactive 3D hero scenes

3. **Real Usage Context & Theme Polarity**
   - Where and how will people use it?
   - Cover: primary device (desktop workstation, mobile one-handed, balanced), ambient lighting (light-first, dark-first, or adaptive light/dark), and preferred information density (airy gallery vs balanced vs dense cockpit).

4. **Brand Anchors & Anti-References**
   - Do you have existing brand anchors (logo, mandatory colors, real product screenshots/metrics) or a blank canvas?
   - Just as important: **what would immediately feel wrong, generic, or cliché** for this product? (Optional: 1–2 brands/sites you admire or dislike.)

### Fast-Track Rule
If the user explicitly says *"surprise me"*, *"just decide"*, or provides a fully specified brief with pinned aesthetic, palette, and fonts:
- Do not interrogate unnecessarily. State your brief reading in 3 crisp lines, commit to a coherent direction (or run only Round 2 if the look is still open), and proceed cleanly.

---

## Round 2 — The Divergence Engine (Anti-Clone Gate)

Never jump from Round 1 directly into code when creating a new visual identity. Present a **Divergence Gate** so the user steers the exact taste before implementation begins.

### Step 1 — Double Elimination (Expose the Rut)
Before drafting directions, name two traps aloud in one sentence each:
1. **The Category Rut:** What 80% of competitors and default AI generators produce for this niche (e.g., *"dark charcoal SaaS with purple radial glow, Inter font, and 3 identical bento icon cards"*).
2. **The Predictable Opposite:** The knee-jerk "anti-AI" cliché people fall into when escaping the rut (e.g., *"warm cream background + Instrument Serif + terracotta accent on every brand"*).

Commit to avoiding **both** unless the user specifically asks for one.

### Step 2 — Derive 3 Truly Divergent Directions
Consult [../data/visual-worlds.md](../data/visual-worlds.md), [../data/font-pairings.md](../data/font-pairings.md), and [../data/domain-profiles.md](../data/domain-profiles.md) for cross-pollination.

Ask two grounding questions:
- *What physical artifacts, print traditions, spaces, or instruments does this audience already trust and recognize outside of generic web templates?*
- *If we swapped the company name for an unrelated business, would the composition still make sense?* (If yes, the layout is too generic—redesign the first viewport around the actual subject.)

**Hard Divergence Rule:** Changing an accent color or dark/light mode is **not** a different direction. Each of the 3 directions must differ on at least **three** structural axes:
- Visual world & material language
- First-viewport composition & layout topology
- Typographic voice & hierarchy
- Color temperature & surface system
- Motion tier & signature interaction

### Step 3 — Calibrate the Four Quantitative Dials (1–10)
Assign explicit dial values to every proposed direction so ambiguity disappears during coding:

| Dial | Scale `1` | Scale `5` | Scale `10` |
| :--- | :--- | :--- | :--- |
| **`VARIANCE`** | Strict predictable grid & symmetry | Intentional section rhythm with selective asymmetry | Editorial / avant-garde spatial composition |
| **`DENSITY`** | Gallery-grade whitespace, single focal idea | Balanced SaaS/marketing breathing room | High-density instrument / trading cockpit |
| **`MOTION`** | Print-like stillness, instant state feedback | Snappy CSS/Motion micro-interactions & clean transitions | Choreographed **GSAP** timelines and/or **Three.js / GLSL** interactive centerpiece |
| **`EXPRESSION`** | Neutral tool that steps back behind user content | Distinct brand details inside familiar ergonomics | Unmistakable, high-character art direction |

### Step 4 — Showstopper Proposal Rule (GSAP & Three.js)
Whenever the user selects **Showstopper / High-Impact** (or an *Experience* / ambitious *Persuade* surface with `MOTION >= 8`):
- Propose concrete, tasteful engineering options inside the relevant directions—never vague "add cool 3D":
  - **GSAP Track:** Choreographed hero reveal (`SplitText`), pinned scroll storytelling (`ScrollTrigger`), seamless layout morphing (`Flip`), or smooth inertia scrolling (`Lenis`).
  - **Three.js / R3F Track:** Interactive 3D product/sculptural centerpiece, custom GLSL shader surface (liquid glass, topographic wireframe, optical refraction, volumetric field), or subtle pointer-reactive lighting.
- Disclose the exact trade-off (bundle budget, lazy-loading strategy, mobile static/CSS fallback) right in the direction card.

### Step 5 — Presentation Format (3 Directions + Clean Canon)
Present **3 Divergent Directions** plus **1 permanent Option 4 ("Clean Canon")**:

```markdown
**Category Rut avoided:** <1 line> · **Predictable Opposite avoided:** <1 line>

### Direction 1 — <Evocative Name>
- **Visual World & Material:** <tactile/editorial/architectural/instrument metaphor>
- **Dials:** Variance X · Density X · Motion X · Expression X
- **Palette (OKLCH intent):** <ground, surface, ink, single accent>
- **Typography:** <Display face> + <Body face> (+ <Mono if measured data>)
- **First Viewport Topology:** <what dominates, what sits beside it, where the eye goes first>
- **Signature Moment & Motion:** <1 concrete focal detail; specify CSS / Motion / MagicUI-ReactBits / GSAP / Three.js>
- **Honest Risk:** <1 blunt trade-off of choosing this path>

### Direction 2 — ...
### Direction 3 — ...

### Option 4 — Clean Canon (Category Benchmark)
- Familiar, proven architecture executed at 10/10 craft (precision typography, flawless spacing, crisp states, zero gimmickry). Ideal when trust and instant familiarity outrank novelty.
```

Wait for the user to choose (`1`, `2`, `3`, `4`), mix elements (e.g., *"palette of 2 with layout of 1 and GSAP from 3"*), or steer (*"quieter"*, *"bolder"*, *"re-roll"*).

Once confirmed, write `DESIGN.md` ([04-design-md-spec.md](04-design-md-spec.md)) and begin building on the [03-craft-floor.md](03-craft-floor.md).
