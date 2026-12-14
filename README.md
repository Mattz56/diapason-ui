# Diapason UI

**A non-invasive, question-first UI/UX design director, divergence engine, and polish skill for every AI coding agent.**

Diapason fixes the three recurring failure modes of AI frontend tooling:
1. **The Clone Problem:** Hardcoded "taste" skills make every site look identical (same font, same floating pill nav, same dark bento grid). Diapason separates **immutable UX/accessibility laws** from **freshly authored visual worlds**.
2. **Blind Guessing:** Instead of jumping straight into generic code, Diapason checks for `DESIGN.md`, offers to extract one from existing code when absent, asks **3–4 sharp discovery questions**, and presents **3 genuinely divergent art directions** (+ a *Clean Canon* option) before writing code.
3. **Invasive Tooling:** No mandatory lifecycle hooks hijacking every file edit, no native binary downloads, no background daemons, no multi-folder repo clutter. Just the open **Agent Skills (`SKILL.md`)** standard + two optional zero-dependency verification scripts.

---

## Compatible Coding Agents

Built natively on the open **Agent Skills** (`SKILL.md`) specification:

| Agent | Install Path (Global) | Install Path (Project) |
| :--- | :--- | :--- |
| **Google Antigravity** | `~/.gemini/config/skills/diapason-ui/` | `.agents/skills/diapason-ui/` |
| **Claude Code** | `~/.claude/skills/diapason-ui/` | `.claude/skills/diapason-ui/` |
| **OpenAI Codex** | `~/.agents/skills/diapason-ui/` | `.agents/skills/diapason-ui/` |
| **Cursor** | `~/.cursor/skills/diapason-ui/` | `.cursor/skills/diapason-ui/` |
| **Windsurf** | `~/.codeium/windsurf/skills/diapason-ui/` | `.windsurf/skills/diapason-ui/` |
| **GitHub Copilot** | — | `.github/skills/diapason-ui/` |
| **OpenCode** | `~/.config/opencode/skills/diapason-ui/` | `.agents/skills/diapason-ui/` |

---

## Quick Install

### Option 1 — Universal Skills CLI (Recommended once published on GitHub)
```bash
npx skills add Mattz56/diapason-ui
```

### Option 2 — Built-in Zero-Dependency Installer (Global or Per-Project)
```bash
git clone https://github.com/Mattz56/diapason-ui.git
cd diapason-ui

# Preview where it installs (never touches hooks or settings):
node bin/install.mjs --global --dry-run

# Install globally for your detected coding agents:
node bin/install.mjs --global

# Or symlink for instant local edits:
node bin/install.mjs --global --link --agents antigravity,claude,codex,cursor

# Clean uninstall anytime:
node bin/install.mjs --uninstall --global --agents all
```

### Option 3 — Manual Copy
Copy the single folder `skills/diapason-ui/` into your agent's `skills/` directory. Done.

---

## How Diapason Works

### Phase 0 — Automatic `DESIGN.md` Initialization Check
Before asking questions or editing files, Diapason silently scans your stack and checks for a root `DESIGN.md`:
- **Present:** Reads `DESIGN.md` (and any `docs/design-pages/<page>.md` override) as the binding visual contract.
- **Absent + Existing Codebase:** Summarizes your current visual identity and asks whether you want to **(A)** extract & formalize a `DESIGN.md` from existing code, **(B)** start a full redesign, or **(C)** stay lightweight for a narrow edit.
- **Absent + New Project:** Proceeds directly into Discovery.

### Round 1 — Compact Discovery Questions (3–4 Questions Max)
Determines what actually shapes the design without tedious forms:
- **Surface Mode:** `Persuade` (landing/marketing) · `Operate` (app/dashboard/SaaS) · `Read` (docs/editorial) · `Experience` (portfolio/showcase)
- **Visual Ambition:** Restrained → Editorial → Bold → **Showstopper ("Wow" factor with GSAP & Three.js)**
- **Real Usage Context:** Device, ambient light polarity, density
- **Brand Anchors & Anti-References:** Existing logo/colors/proof vs blank canvas, and what would immediately feel wrong

### Round 2 — Anti-Clone Divergence Gate
1. Names the **Category Rut** (what competitors and AI defaults always ship) **and** its **Predictable Opposite**.
2. Proposes **3 truly different Art Directions** (distinct visual worlds, OKLCH palettes, font pairings, first-viewport topologies, **4 Quantitative Dials** `VARIANCE / DENSITY / MOTION / EXPRESSION`, signature moment, and honest trade-offs) plus **Option 4: Clean Canon**.
3. Writes a single dual-layer root **`DESIGN.md`** (machine-validated YAML frontmatter + narrative + **Named Rules**) and builds on the **Immutable Craft Floor**.

---

## The Six On-Demand Modes

Progressive disclosure keeps context lean: only the references needed for your active request are loaded.

| Mode | Example Prompt | What Runs |
| :--- | :--- | :--- |
| **`design`** | *"Design our landing page / redesign the workspace"* | Phase 0 → Round 1 Questions → Round 2 Divergence (3 Worlds + Canon) → `DESIGN.md` → Build → Verify |
| **`extract`** | *"Create a DESIGN.md from our current app"* | Scans existing tokens/CSS/fonts/components, consolidates drift, lints contrast, authors root `DESIGN.md` |
| **`polish`** | *"Polish this flow before launch"* | **Refinement only (preserves brand identity).** 5-tier triage: blockers → 10 states → token drift → optical alignment & browser chrome → code cleanup |
| **`critique`** | *"Critique this UX with fresh eyes"* | **Fresh Eyes Protocol** (spawns an independent read-only reviewer subagent when supported): Cognitive Load (≤4), Nielsen's 10 Heuristics (0–4), 5 User Archetypes, Substitution Test, P0–P3 backlog |
| **`audit`** | *"Audit accessibility, contrast & mobile reflow"* | Runs WCAG 2.2 + APCA checks, semantic/keyboard verification, and optional Playwright capture at 320 / 768 / 1440px |
| **`tune`** | *"Make it bolder / quieter / distill / clarify copy / harden edge cases"* | Surgical recalibration along explicit dials without breaking your design system |
| **`motion`** | *"Add crisp micro-interactions / animate with GSAP or Three.js"* | 3-Tier Motion Engine: **Tier 1** Product UI (<300ms physics), **Tier 2** Story Loops + Magic UI / React Bits (strict 1–2 budget, restyled to tokens), **Tier 3** Showstopper **GSAP** (`ScrollTrigger`, `SplitText`, `Flip`) & **Three.js / R3F / GLSL** with strict perf, disposal & a11y guardrails |

---

## Optional Lightweight Scripts

Run only when you want automated checks—never triggered by forced hooks.

### 1. Token & Contrast Linter (Zero Dependencies)
Validates `DESIGN.md` YAML frontmatter, supports both `#Hex` and native `oklch(...)` math, checks **WCAG 2.2** ratios (`4.5:1` / `3.0:1`), and flags **APCA Lc** perceptual advisories:

```bash
node skills/diapason-ui/scripts/token-lint.mjs examples/DESIGN.example.md
node skills/diapason-ui/scripts/token-lint.mjs DESIGN.md --json
```

### 2. Visual & DOM Audit (Optional Playwright)
Captures `320px`, `768px`, and `1440px` screenshots of a local dev server and checks horizontal overflow, console/page errors, broken images, loaded webfonts, touch target sizing, and keyboard focus visibility:

```bash
node skills/diapason-ui/scripts/visual-audit.mjs --url http://127.0.0.1:3000 --out .diapason-audit/run-01
```

---

## Zero-Invasiveness Pledge

- **Zero lifecycle hooks** (`hooks.json` is never installed or modified)
- **Zero native binaries** or downloaded executables
- **Zero background daemons** or local servers blocking your shell
- **Zero hidden config sprawl** in your projects (only your own clean root `DESIGN.md`)
- **Zero runtime npm dependencies**

---

## Prior Art & Inspirations

Diapason UI is an original, clean-room synthesis inspired by open standards and pioneering projects across the design-engineering and AI-skills community:

- **Open Design Standards:** [Google Labs `DESIGN.md`](https://github.com/google-labs-code/design.md), [Agent Skills Specification](https://agentskills.io/), [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/), [Nielsen's 10 Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/), and OKLCH / APCA color science.
- **Community Design Skills & Ecosystems:** [pbakaus/impeccable](https://github.com/pbakaus/impeccable) *(refinement vocabulary, polish discipline, heuristic critique)*, [leonxlnx/taste-skill](https://github.com/leonxlnx/taste-skill) *(quantitative design dials & anti-slop discipline)*, [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) *(structured domain knowledge & master/page override architecture)*, [voltagent/awesome-design-md](https://github.com/voltagent/awesome-design-md) *(LLM-friendly `DESIGN.md` documentation structure)*, and [nexu-io/open-design](https://github.com/nexu-io/open-design) *(three-layer token architecture & modular skill protocols)*.
- **Motion & Copy-In Component Registries:** [Emil Kowalski's UI animation principles](https://emilkowal.ski/), [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits), [magicuidesign/magicui](https://github.com/magicuidesign/magicui), [GSAP](https://gsap.com/), and [Three.js](https://threejs.org/).

---

## Development & Verification

```bash
npm test
```

Runs frontmatter compliance checks, internal link integrity, `token-lint.mjs` unit tests (Hex + OKLCH + WCAG + APCA), installer dry-run/install/uninstall tests, and repository hygiene checks.

## License

[MIT](./LICENSE)
