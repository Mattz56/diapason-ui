# Surface Modes & UX Architecture

A developer tool's marketing page, its actual dashboard, and its documentation belong to the **same brand**—yet they must obey completely different UX priorities. Choosing layout and visual ambition from the **surface mode** (not the company category) prevents two fatal mistakes: boring marketing pages and over-decorated, unusable applications.

---

## The Four Surface Modes

| Mode | Visitor's Goal | Typical Surfaces | Visual Ambition | Typical Dial Ranges |
| :--- | :--- | :--- | :--- | :--- |
| **`Persuade`** | Decide & act | Landing pages, homepages, pricing, campaigns, launches | High — design is part of the proof | Variance 5–8 · Density 3–5 · Motion 4–9 · Expression 6–9 |
| **`Operate`** | Complete a task fast & accurately | SaaS apps, dashboards, editors, admin panels, settings, checkout | Precision & restraint — brand lives in crisp details | Variance 1–4 · Density 5–9 · Motion 1–4 · Expression 2–5 |
| **`Read`** | Understand deeply | Docs, guides, articles, changelogs, legal, case studies | Typographic clarity & calm pacing | Variance 2–5 · Density 3–5 · Motion 1–3 · Expression 3–6 |
| **`Experience`** | Immerse in a work or story | Portfolios, studio sites, interactive demos, brand spectacles | Full commitment — the artifact leads from pixel one | Variance 6–10 · Density 2–5 · Motion 6–10 · Expression 7–10 |

---

## Mode 1 — `Persuade` (Landing Pages & Marketing)

A strong landing page serves **one offer → one audience → one primary action**.

### Strategic Blueprint (Decide Before Styling)
1. **Pick a deliberate page architecture** (do not force every site into the exact same Hero → 3 Cards → FAQ stack):
   - **Product-Led Proof:** Headline + live interactive product demo or crisp annotated screenshot above the fold → proof-backed capabilities → workflow → objection handling → CTA.
   - **Editorial Narrative:** Strong typographic thesis → problem tension → visual evidence/diagrams → concrete outcomes → CTA.
   - **High-Intent Minimal:** For warm traffic (waitlist, download, single event)—compact promise, concrete deliverable, immediate form/CTA, crisp risk reversal.
   - **Comparison / Decision Page:** For search/evaluation intent (*"X vs Y"*, *"Alternative to Z"*)—honest structured comparison matrix, transparent trade-offs, proof, CTA.
2. **Above-the-Fold Essentials:**
   - Outcome-driven headline (who it's for + concrete result, not vague slogans).
   - Clarifying subheadline (1–2 sentences explaining *how*).
   - **One unmistakable primary CTA** (action verb + outcome: *"Start free workspace"*, *"Book 15-min audit"*—never competing dual primary buttons or generic *"Learn more"* / *"Submit"*).
   - Immediate proof signal (real stat, real partner strip, or live interactive preview—never invented numbers).
   - Dominant visual anchored to the subject (real UI, tailored graphic, editorial photo, or authored WebGL/GSAP centerpiece).
3. **Pacing & Rhythm:**
   - Alternate visual density across sections: wide open breathing passages followed by crisp structured proof.
   - Break repeated-card fatigue: use tables, annotated split views, interactive comparisons, timelines, or pure typographic statements instead of defaulting to 3-column icon-title-paragraph cards.
   - Place proof directly beside the claim it supports, and address key objections (pricing clarity, setup effort, cancellation, privacy/security) before the final CTA.
4. **Conversion & SEO/AEO Hygiene:**
   - Match promise to traffic source.
   - Include semantic landmarks, clean `<title>`, meta description, `og:image`, structured FAQ markup when indexed, and `noindex` recommendation for ephemeral ad-only campaigns.

---

## Mode 2 — `Operate` (Apps, Dashboards, Forms & Workspaces)

In `Operate` mode, **Jakob's Law wins**: users already have muscle memory from the best software they use daily. Spend creativity on hierarchy, speed, tactile micro-feedback, and information clarity—not reinventing standard controls.

### Ergonomic Principles
1. **Task-First Above the Fold:** Never push the actual workspace below oversized decorative banners or marketing-style hero padding. Put primary navigation, current context, and active data immediately in reach.
2. **Real Data Patterns Over Decorative Cards:**
   - Dense collections belong in crisp sortable tables, compact lists, split master-detail panes, or timelines—not inflated cards wrapped inside cards.
   - All comparable numbers (KPIs, tables, currencies, timestamps, deltas) MUST use `font-variant-numeric: tabular-nums` and right-align in table columns.
3. **Predictable Navigation & Orientation:**
   - Always show current location (`aria-current="page"`, clear breadcrumbs or active sidebar states).
   - Keep ≤5 top-level navigation items where possible, or group cleanly with clear section headings.
   - Provide keyboard shortcuts / command palette hooks for power-user workflows without cluttering novices.
4. **Forms & Destructive Safety:**
   - Inline, plain-language validation that preserves user input on error.
   - Smart defaults, clear labels above inputs (never placeholder-only labels), helpful constraints (date pickers, segmented controls, presets).
   - Explicit confirmation or immediate Undo toast for destructive actions; destructive buttons should look clearly distinct without turning the whole UI red.
5. **Motion & Effect Discipline:**
   - Motion stays in **Tier 1 (<300ms)** ([07-motion-and-showstopper.md](07-motion-and-showstopper.md)). Zero ambient WebGL backgrounds, zero scroll-jacking, zero decorative marquee loops.

---

## Mode 3 — `Read` (Docs, Editorial, Guides & Knowledge)

Reading interfaces succeed when the chrome disappears and the typography carries effortless comprehension.

### Principles
1. **Comfortable Measure & Rhythm:** Constrain prose columns to **55–72ch** (`max-w-[65ch]` to `max-w-[70ch]`), body font 16–18px with generous line height (`1.55` to `1.75`).
2. **Scannable Hierarchy:** Clear visual jump between H1, H2, H3, lead paragraphs, callouts, code blocks, and captions. Always put noticeably more space above headings than below them (Gestalt proximity).
3. **Single Reading Path:** Keep navigation/TOC quiet on the side (≤4 visible sibling items per group before collapsing) and avoid scattering competing cards or popups mid-article.
4. **Code, Tables & Figures:** High-contrast syntax themes matching the page polarity, copy-to-clipboard with crisp confirmation feedback, horizontal scroll isolated to the code/table container (never breaking viewport width), and meaningful captions on diagrams.

---

## Mode 4 — `Experience` (Portfolios, Showcases & Interactive Launches)

In `Experience` mode, the craft *is* the message.

### Principles
1. **Lead With the Artifact:** Open immediately on the work itself, an unmistakable typographic statement, or a tactile interactive scene—never buried under generic SaaS chrome.
2. **One Cohesive Concept Over Ten Tricks:** Pick a singular spatial/kinetic idea (e.g., an editorial archival index, an interactive 3D studio stage, a horizontal filmstrip reel) and execute it relentlessly across desktop and mobile.
3. **Interface Recedes:** Minimal, crystal-clear navigation with one clear decision per viewport; never dump filter bars, tag clouds, and sort dropdowns over a gallery opening.
4. **Still Accessible & Fast:** Even the boldest GSAP or Three.js showcase keeps semantic HTML beneath the visuals, keyboard navigability, instant first paint, and a graceful reduced-motion path ([07-motion-and-showstopper.md](07-motion-and-showstopper.md)).
