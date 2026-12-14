# Anti-Slop Catalog, Multilingual Copy Craft & Ship Checklist

Generic AI interfaces give themselves away within two seconds—both visually and editorially. This guide names concrete defaults to refuse unless genuinely earned by the brief, plus multilingual copy rules (English & French) and the final ship checklist.

---

## 1. Visual & Structural Defaults to Refuse (Unless Earned)

These are not dogmatic bans when a user's explicit brief requests them—they are **lazy autopilot defaults** to replace with intentional design decisions:

### Layout & Scaffold Clichés
- **The Identical 3-Card Feature Grid** (icon circle + short heading + 2 lines of text repeated across every landing page). Vary structure with real UI walkthroughs, split proof sections, concise tables, timelines, or editorial prose.
- **Nested Cards** (bordered/shadowed cards sitting inside larger bordered cards).
- **Floating Pill Navbar Everywhere** when the brand actually wants a quiet full-bleed editorial header, a structured workspace bar, or an anchored sidebar.
- **Forced Decorative Eyebrows / Section Numbers** (`01 / FEATURES`, `✨ POWERED BY AI` pill badge above every H1) when the headline carries its own weight cleanly.
- **Modals for Non-Interruptive Tasks** that work better inline, in a slide-over inspector, or on a dedicated route.

### Surface & Styling Clichés
- **Ambient Purple/Blue Radial Blobs & Neon Halos** behind dark-mode heroes (instant synthetic-template tell).
- **Gradient Headline Text** used as a crutch instead of real typographic scale, contrast, and weight hierarchy.
- **Ghost Cards** combining a visible 1px border *and* a large blurred drop shadow simultaneously.
- **One-Sided Colored Accent Bars** (`border-left: 4px solid ...`) on rounded cards, alerts, or list items.
- **Hard Brutalist Offset Shadows** (`4px 4px 0 #000`) dropped onto a non-brutalist UI as a superficial costume.
- **Emoji or Random Sparkles (`✨ 🚀 🔥`) Replacing an Icon System:** Use one consistent drawn icon family (e.g., Lucide, Phosphor, Tabler, Heroicons, or crisp authored SVGs) with unified stroke width and optical sizing.
- **Amateur Inline SVG "Illustrations"** (wobbly stick figures or generic abstract squiggles masquerading as bespoke artwork). Crisp vector diagrams, geometric motifs, real photography, or authored shaders beat fake doodles every time.
- **Unexamined Dark/Light Polarity:** Pick light or dark from the audience's actual environment (daylight field work, bright office spreadsheets, low-light editing bay)—not category habit.

---

## 2. Editorial Anti-Slop & Content Honesty

### Honesty & Realism
- **Zero Lorem Ipsum:** Write concise, domain-accurate draft copy from the start.
- **Zero Fabricated Social Proof:** Never invent client logos, customer quotes, star ratings, user counts, revenue metrics, awards, or fake benchmarks.
- **Explicit Placeholders:** When factual proof or legal details are missing, mark them plainly in both the UI draft and final handoff (e.g., `[TO PROVIDE: verified customer quote]`) so nothing fabricated accidentally ships.
- **Clearly Fictional Sample Data:** Inside product mockups, charts, or demo tables, use realistic, organic numbers (e.g., `47.2%`, `1,284`) with obviously fictional names, `@example.com` emails, and reserved phone numbers—clearly labeled as sample data where confusion is possible.

### Banned Filler Vocabulary
Replace inflated AI copy with concrete, outcome-driven language:
- **English words to cut:** *Elevate, Seamless, Unleash, Next-Gen, Game-changer, Delve, Tapestry, Unlock the power of, Supercharge, Revolutionary, Effortlessly streamline, Cutting-edge.*
- **French equivalents to cut:** *Révolutionnez, Propulsez, Sans couture, Libérez tout le potentiel, Nouvelle génération, Incontournable, Optimisez sans effort, Solution tout-en-un ultime.*

**Concrete over vague:**
- Bad: *"Streamline your team's workflow seamlessly."*
- Good: *"Cut weekly invoice reconciliation from 3 hours to 12 minutes."*

### Language & Micro-Typography Rules (EN & FR)
- **Sentence case** for UI headings, navigation, labels, and buttons (*"Create project"*, not *"Create New Project"* unless brand style explicitly mandates Title Case).
- **Direct, calm tone:** No fake cheerfulness (`"Oops!"`, `"Woohoo!"`, excessive exclamation marks in success/error messages). State what happened and what to do next: *"Could not save changes. Check your connection and try again."*
- **Dashes & Punctuation:**
  - Avoid spamming em dashes (`—`) as a crutch in headings, UI labels, and short marketing copy; rewrite cleanly with periods, commas, or colons.
  - **French-specific rules (strict):**
    - **Always preserve grammatical hyphens**: `peut-être`, `est-ce que`, `c'est-à-dire`, `vous-même`, `rendez-vous`, `au-delà`, `mise à jour`, inverted verbs (`pouvez-vous`, `avez-vous`). Stripping them is a spelling error.
    - Respect French high-punctuation spacing (`?`, `!`, `:`, `;`, `« »`) using non-breaking narrow/standard spaces (`\u202F` / `&nbsp;`) in polished editorial UI so punctuation never wraps orphaned onto a new line.
    - Account for **+25–35% text expansion** vs English when sizing buttons, tabs, badges, and table headers.

---

## 3. Production Ship Checklist

Before declaring a web page or application feature ship-ready, verify every applicable item:

- **Identity & System:**
  - [ ] `DESIGN.md` exists and matches implemented tokens (zero random hardcoded hex drift)
  - [ ] `token-lint.mjs` passes with 0 contrast failures
- **UX & States:**
  - [ ] Primary action is unmistakable; no competing primary CTAs
  - [ ] Hover, `:focus-visible`, active, disabled, loading, empty, error, and success states implemented
  - [ ] Zero dead links (`#` either wired or disabled); current navigation route marked (`aria-current`)
  - [ ] Long text, narrow 320px width, and 200% zoom tested without clipping or horizontal page overflow
- **Accessibility & Semantics:**
  - [ ] Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), single `<h1>`, clean heading hierarchy
  - [ ] Skip-to-content link and full keyboard-only operation on core flow
  - [ ] Meaningful `alt` text on informative media (`alt=""` on decorative elements / `aria-hidden="true"` on WebGL canvas)
  - [ ] `prefers-reduced-motion: reduce` honored in CSS and JS (GSAP / Three.js / Motion)
- **Web Essentials (for full sites / apps):**
  - [ ] Branded favicon, `<title>`, meta description, Open Graph tags
  - [ ] Custom branded 404 / error boundary with clear path back
  - [ ] Legal / privacy / terms links where required, plus server-side validation & spam protection on public forms
  - [ ] Browser chrome polished (`::selection`, `caret-color`, `color-scheme`, `tabular-nums`, `text-wrap`)
