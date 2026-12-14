# UX Critique & Fresh Eyes Protocol (`critique`)

The agent that just wrote a UI suffers from **author bias**: it remembers its intentions instead of experiencing what a real user actually sees. The **Fresh Eyes Protocol** breaks that bias by evaluating the built interface clinically against cognitive science, usability heuristics, and five distinct user archetypes.

---

## 1. Fresh Eyes Delegation Protocol (Cross-Agent)

- **When the host runtime supports subagents** (e.g., Antigravity `invoke_subagent` with `research`, Claude Code subagents, Codex subagents):
  - Spawn a **fresh, read-only reviewer subagent** for any `critique` request or after completing a major greenfield/redesign build.
  - Pass it **only**:
    1. Path to this rubric (`references/06-ux-critique-fresh-eyes.md`)
    2. Path to `DESIGN.md` (if present) and the target UI files / routes
    3. Paths to freshly captured screenshots from `scripts/visual-audit.mjs` (320 / 768 / 1440px), when available
    4. The user's stated goal and surface mode—**NOT** your own build rationale or excuses!
  - Instruct the subagent to return a blunt, evidence-backed critique report using the structure below.
- **When running in a single-thread agent without subagents:**
  - Explicitly switch roles: inspect the rendered screenshots and code as an external UX auditor seeing the product for the first time, without defending earlier choices.

---

## 2. Four-Pillar Critique Rubric

### Pillar A — Cognitive Load Check (Cowan ≤4 Rule)
Inspect the primary screen and flow against 8 concrete checks:
1. **Single focus:** Is the main task unmistakable without competing visual banners or rival CTAs?
2. **Working memory (≤4):** Are simultaneous choices, filters, or items per visual group kept to ≤4 (or clearly chunked/disclosed)?
3. **Proximity & grouping:** Do related items sit closer together than unrelated groups?
4. **Clear hierarchy:** Is there an obvious 1 → 2 → 3 reading sequence rather than uniform visual weight?
5. **Sequential decisions:** Does the flow avoid forcing reading + configuring + navigating simultaneously?
6. **Zero memory bridges:** Does the user never have to memorize info from a prior screen or closed tab to act here?
7. **Plain language:** Are labels free from internal engineering jargon or unexplained acronyms?
8. **Progressive disclosure:** Are advanced/rare options tucked away until needed?

*Rating:* 0–1 failures = Low load (healthy) · 2–3 = Moderate (tighten) · 4+ = High overload (P0/P1 redesign priority).

### Pillar B — Usability Heuristics Scoring (Nielsen's 10, Scored `0–4`)
Be strict: `4` means genuinely exemplary; `2` means usable with obvious friction; `0–1` means broken.

| # | Heuristic | What to verify |
| :--- | :--- | :--- |
| 1 | **Visibility of System Status** | Immediate feedback on click/save, loading skeletons, active nav state, inline validation, multi-step progress. |
| 2 | **Match With Real World** | Audience's natural language, logical info order, familiar icons paired with text when ambiguous. |
| 3 | **User Control & Freedom** | Clear Escape / Cancel / Back / Undo / Clear filters—never trapping users in dead ends or forced flows. |
| 4 | **Consistency & Standards** | Identical terminology, predictable control behavior, adherence to `DESIGN.md` and platform norms. |
| 5 | **Error Prevention** | Constraints preventing bad inputs, smart defaults, confirmations/undo for destructive actions, draft retention. |
| 6 | **Recognition Over Recall** | Visible key actions, contextual hints, recent items, clear labels instead of cryptic icon-only bars. |
| 7 | **Flexibility & Efficiency** | Keyboard navigation/shortcuts, sensible defaults, batch actions for repeat operators without cluttering beginners. |
| 8 | **Aesthetic & Minimalist Signal** | Every visible element earns its pixels; zero decorative noise competing with content. |
| 9 | **Error Diagnosis & Recovery** | Plain-language problem + actionable fix right near the source; never wipes user input. |
| 10 | **Contextual Help** | Concise inline hints, tooltips, or searchable docs right at high-friction decision points. |

**Total Score:** `/ 40` (34–40 = Shipping-grade · 26–33 = Solid, targeted polish needed · <26 = Structural UX issues to resolve before launch).

### Pillar C — Five User Archetypes Walkthrough
Pick the **3 most relevant archetypes** for the surface (or all 5 on critical flows) and mentally execute the primary task as each person. Report concrete failures—never generic advice:

1. **The Impatient Operator** *(power user)*: Skips onboarding, hits `Tab`/`Cmd+K`/`Esc`, expects instant speed and zero redundant confirmations. *Red flags:* unskippable tours, sluggish animations (>300ms), mouse-only primary flows.
2. **The Skeptical First-Timer** *(cold visitor)*: Decides in 5 seconds whether this is clear and trustworthy; reads literally. *Red flags:* vague headline, jargon, unlabeled icons, buried proof, unclear next step.
3. **The Keyboard & Screen-Reader User** *(accessibility-dependent)*: Tabs linearly, zooms to 200%, relies on focus rings, semantic headings, ARIA announcements, and contrast. *Red flags:* invisible focus, click-only `<div>` buttons, color-only status, contrast drops.
4. **The Edge-Case Breaker** *(stress tester)*: Enters 90-character names, tests 0 results, refreshes mid-form, clicks submit twice, views broken image URLs. *Red flags:* clipped text, blank empty states, lost draft state, silent errors.
5. **The One-Handed Commuter** *(mobile 375px / 320px)*: Uses thumb only, gets interrupted mid-task, on spotty mobile data. *Red flags:* tiny tap targets (<44px), primary CTA stuck in top-left corner, horizontal scroll, multi-MB unoptimized hero assets.

### Pillar D — Originality & Substitution Check
Ask bluntly:
1. **Substitution Test:** *If we swapped the brand name and logo for an unrelated company, would this page layout still feel equally interchangeable?* (Exempt dense standard data tables/settings in `Operate` mode.)
2. **Anti-Slop Check:** Flag any generic AI tells, invented proof, ghost cards, unbalanced spacing, or drift from `DESIGN.md` Named Rules.

---

## 3. Required Output Format (Actionable Backlog)

Structure every critique cleanly so a follow-up `polish` pass can fix issues immediately:

```markdown
# UX Critique — <Target Surface>

- **Surface Mode:** Persuade / Operate / Read / Experience
- **Evidence Inspected:** <files, live URL, screenshots at 320/768/1440px, or "code-only — visual render unverified">
- **Heuristics Score:** XX / 40 · **Cognitive Load:** Low / Moderate / High

## Priority Issues
- **[P0 — Blocker]** <Specific element/file>: <What breaks & user impact> → **Fix:** <Exact change>
- **[P1 — High Impact]** ...
- **[P2 — Polish]** ...
- **[P3 — Nice-to-Have]** ...

## Persona Findings
- **<Archetype>:** <Concrete friction observed>

## Substitution & Visual Craft Note
- <Honest assessment of distinctiveness, hierarchy, and DESIGN.md adherence>

## What Already Works Well
- <2–3 concrete strengths to protect during fixes>
```
