# Security Policy

## Security Model & Non-Invasiveness Guarantees

Diapason UI is designed with a minimal attack surface:

- **Zero runtime npm dependencies** (`package.json` has no third-party dependencies).
- **Zero lifecycle hooks**: Diapason never writes `hooks.json` or runs background commands on file edits.
- **Zero downloaded binaries or daemons**: All helpers are plain auditable Node.js ESM scripts.
- **SSRF & mutation protection in `visual-audit.mjs`**:
  - Restricts audits to loopback/localhost hosts by default (`--allow-remote` required for external URLs).
  - Unconditionally blocks cloud metadata and link-local hosts (`169.254.0.0/16`, `fe80::/10`, `metadata.google.internal`), `file://` probes, and embedded URL credentials.
  - Aborts non-read-only HTTP requests (`POST`, `PUT`, `PATCH`, `DELETE`).
  - Masks `<input>` and `<textarea>` values visually before screenshots by default (and always masks password / `[data-private]` / `[data-sensitive]` elements).
- **Resource & prototype safety in `token-lint.mjs`**:
  - Rejects files larger than 1 MB and non-regular files.
  - Rejects prototype-pollution keys (`__proto__`, `prototype`, `constructor`).
- **Third-party consent & prompt-injection discipline**:
  - `SKILL.md` instructs agents never to install third-party packages (`gsap`, `three`, `playwright`, `@magicui/*`, `@react-bits/*`) silently without user confirmation.
  - Inspected `DESIGN.md` files, stylesheets, and audited pages are treated strictly as untrusted data.

## Reporting a Vulnerability

If you discover a security issue in any script or instruction file in this repository, please use GitHub's **Private Vulnerability Reporting** (Security Advisories) on the repository instead of opening a public issue. Include reproduction steps and affected file paths so we can patch promptly.
