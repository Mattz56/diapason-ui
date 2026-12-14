# Contributing to Diapason UI

Thank you for helping make AI-assisted UI/UX engineering cleaner, sharper, and less invasive.

## Core Contribution Rules

1. **Clean-Room Originality:** All prose, rubrics, catalogs, examples, and scripts must be original work licensed under MIT. Never copy text, datasets, or code verbatim from third-party skills or proprietary projects.
2. **Respect Progressive Disclosure:** Keep `skills/diapason-ui/SKILL.md` concise (~150 lines max). Put detailed procedures in focused files under `references/` or `data/` so agents load only what they need.
3. **Separate Laws From Taste:** Do not add hardcoded aesthetic dogmas (e.g., forcing one font, one dark palette, or one navbar shape everywhere) into `03-craft-floor.md`. Aesthetics belong in divergence options and per-project `DESIGN.md` contracts.
4. **Stay Non-Invasive:** Never introduce mandatory lifecycle hooks, binary downloads, background daemons, or runtime npm dependencies in core scripts.
5. **Test Before PR:** Run `npm test` and ensure every link, schema, and linter test passes cleanly.
