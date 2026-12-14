# Polish & Calibration Playbook (`polish` & `tune`)

## The Golden Law of Refinement

**Polish is refinement, never a disguised redesign.**

When the user asks to *polish* an interface:
- Preserve the existing visual world, brand colors, typography family, layout concept, factual copy, and behavior outside scope.
- If the fundamental concept or information architecture is broken, say so plainly and recommend a `design` / redesign pass or `tune: bolder`—do not silently swap out the identity.

---

## Part A — The 5-Tier Polish Triage (`polish`)

Before editing, read `DESIGN.md` (if present) and inspect representative tokens, shared components, and neighboring screens. If a running dev server exists and Playwright is available, capture screenshots at 320 / 768 / 1440px first.

Classify every issue before touching code:
- **System gap:** missing semantic token that multiple components need.
- **Drift:** local one-off styling that should use an existing shared token or component.
- **Local defect:** unfinished state, broken alignment, overflow, or missing contrast.

Fix defects strictly in priority order—never spend 20 minutes polishing shadow softness while a form has no error state or mobile overflows horizontally:

### Tier 1 — Broken Paths & Accessibility Blockers
- Broken interactions, dead `#` links, blocked keyboard flows, missing form labels, contrast failures (<4.5:1 text / <3:1 controls), missing `:focus-visible`, or horizontal overflow at 320px.

### Tier 2 — Missing Interaction States
- Complete default, hover, focus-visible, active, disabled, loading (layout-matched skeletons), empty (actionable first-run), error (inline with recovery), and success states across the touched flow.
- Test extreme content: long titles, missing images/avatars, 0 items, dense lists.

### Tier 3 — Hierarchy, Spacing & Design-System Drift
- Replace ad-hoc hex values and magic spacing with semantic tokens from `DESIGN.md` / CSS variables.
- Enforce Gestalt proximity (tighter inside groups, generous between groups, more space above headings than below).
- Restore a single clear visual focal point per view so elements stop shouting at equal weight.
- Check nested border-radius math (`inner = outer - gap`), single elevation strategy, and consistent icon family/stroke weight.

### Tier 4 — Optical Craft, Browser Surfaces & Motion Tightening
- Fix optical alignment (icons paired with text, circular icon buttons, headline line breaks).
- Apply `text-wrap: balance` on headings, `text-wrap: pretty` on body copy, and `tabular-nums` on every measured metric/price/table column.
- Style neglected browser surfaces: `::selection`, `caret-color`, `text-underline-offset`, `color-scheme`, focus ring offset.
- Tighten transitions to crisp, interruptible GPU-only curves (`transform`, `opacity`) and verify `prefers-reduced-motion: reduce`.

### Tier 5 — Code Hygiene & Final Diff Review
- Remove debug logs, unused CSS rules, redundant wrapper divs, dead imports, and temporary files.
- Walk the diff and re-verify rendered captures (at most 2 focused correction rounds unless a real blocker remains).

---

## Part B — The Five Tuning Levers (`tune`)

When the user wants a targeted directional shift without starting from scratch, apply the exact lever requested and record dial changes in `DESIGN.md` if applicable:

### 1. `bolder` — Amplify a Flat or Timid Interface
*Use when:* The UI works cleanly but looks generic, timid, or forgettable (`EXPRESSION` / `VARIANCE` too low).
- Increase typographic scale contrast (stronger display-to-body ratio, tighter display tracking, confident weight step).
- Sharpen compositional focal point: make the hero artifact, product proof, or signature visual unmistakably dominant instead of shrinking it inside timid cards.
- Commit to surface contrast (richer surface polarity, a decisive single ink/accent rhythm, or an authored ink strip).
- Add **one** purposeful signature detail or motion moment (never scatter 10 gimmicks).
- Guardrail: never break WCAG contrast, readability, or core task ergonomics while dialing up expression.

### 2. `quieter` — Calm a Loud, Busy, or Overstimulating Interface
*Use when:* Too many colors, shadows, borders, animations, or badges compete simultaneously.
- Strip palette back to 60–30–10 with a single disciplined accent; demote decorative hues to tinted neutrals.
- Collapse competing borders + heavy shadows into one quiet elevation language.
- Mute ambient/looping animations and reduce hover theatrics to crisp state cues.
- Increase whitespace between unrelated sections and reduce visual weight of secondary metadata.

### 3. `distill` — Strip to Essence & Lower Cognitive Load
*Use when:* A screen feels crowded, confusing, or bloated with redundant chrome.
- Apply Cowan's ≤4 rule: hide rarely used controls behind progressive disclosure, menus, or secondary panels.
- Delete decorative kickers, redundant subtitles that merely repeat headings, filler cards, and duplicate CTAs.
- Merge fragmented controls into unified, direct manipulations (e.g., inline editing or clean segmented filters).

### 4. `clarify` — Upgrade UX Copy, Labels & Error Recovery
*Use when:* Users hesitate because wording is vague, robotic, jargon-heavy, or unhelpful.
- Rewrite vague buttons (*"Submit"*, *"Continue"*, *"Learn more"*) into concrete verb + object (*"Save invoice"*, *"Export CSV"*, *"Compare plans"*).
- Replace cryptic errors (*"Invalid input"*, *"Error 400"*) with plain cause + recovery (*"Enter an email address with an @ symbol"*, *"Connection dropped—your draft is saved locally. Retry"*).
- Purge AI marketing clichés and apply clean EN/FR typographic conventions ([08-anti-slop-and-copy.md](08-anti-slop-and-copy.md)).
- Never rewrite factual claims, prices, or legal copy without asking the user first.

### 5. `harden` — Production-Ready Resilience & Edge Cases
*Use when:* A happy-path prototype needs to survive real users, slow networks, and edge inputs.
- Stress-test empty states (0 items), massive lists (pagination/virtualization/scroll containment), ultra-long words (`overflow-wrap: anywhere` / `truncate` with tooltip), broken images, and offline/failed requests.
- Verify client + server validation alignment, double-submit prevention, optimistic rollback on failure, and safe destructive confirmations.
- Verify i18n/localization expansion (French/German labels run 25–35% longer than English—make sure buttons, nav tabs, and badges don't wrap awkwardly or clip).
- Verify 320px narrow reflow, 200% zoom, and full keyboard-only traversal.
