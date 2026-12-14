#!/usr/bin/env node
/**
 * Automated verification suite for Diapason UI.
 *
 * Checks:
 * 1. Agent Skills Open Standard compliance (SKILL.md frontmatter & naming)
 * 2. Relative link integrity across SKILL.md, references/, data/, README.md
 * 3. token-lint.mjs accuracy (example DESIGN.md, OKLCH math, contrast failures, dial validation)
 * 4. bin/install.mjs project install, symlink, dry-run, and clean uninstall
 * 5. Open-source privacy & hygiene scan (no local home paths, no secrets/keys)
 */

import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { lintDesignMd } from "../skills/diapason-ui/scripts/token-lint.mjs";
import { validateAuditUrl } from "../skills/diapason-ui/scripts/visual-audit.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SKILL_DIR = path.join(ROOT, "skills", "diapason-ui");

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  PASS  ${name}`);
    passed++;
  } catch (err) {
    console.error(`  FAIL  ${name}\n        ${err.message}`);
    failed++;
  }
}

function walkFiles(dir, ignoreDirs = new Set(["node_modules", ".git"])) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ignoreDirs.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, ignoreDirs));
    } else {
      results.push(full);
    }
  }
  return results;
}

console.log("Running Diapason UI test suite...\n");

test("SKILL.md satisfies Agent Skills Open Standard frontmatter", () => {
  const skillPath = path.join(SKILL_DIR, "SKILL.md");
  const content = fs.readFileSync(skillPath, "utf8");
  const fmMatch = content.match(/^---\n([\s\S]*?)\n---/);
  assert.ok(fmMatch, "SKILL.md must begin with YAML frontmatter");
  const fm = fmMatch[1];
  assert.match(fm, /^name:\s*diapason-ui$/m, "name must match folder name 'diapason-ui'");
  assert.match(fm, /^description:/m, "description field is required");
  assert.match(fm, /^license:\s*MIT$/m, "license field should be MIT");
  const lineCount = content.split("\n").length;
  assert.ok(lineCount <= 180, `SKILL.md should stay concise for progressive disclosure (got ${lineCount} lines)`);
});

test("All internal relative Markdown links resolve to existing files", () => {
  const mdFiles = walkFiles(ROOT).filter((f) => f.endsWith(".md"));
  const linkRegex = /\[[^\]]+\]\(([^)]+)\)/g;

  for (const file of mdFiles) {
    const content = fs.readFileSync(file, "utf8");
    for (const match of content.matchAll(linkRegex)) {
      const target = match[1].split("#")[0].trim();
      if (
        !target ||
        target.startsWith("http://") ||
        target.startsWith("https://") ||
        target.startsWith("mailto:")
      ) {
        continue;
      }
      const resolved = path.resolve(path.dirname(file), target);
      assert.ok(
        fs.existsSync(resolved),
        `Broken relative link in ${path.relative(ROOT, file)} -> ${target}`
      );
    }
  }
});

test("token-lint.mjs passes on examples/DESIGN.example.md", () => {
  const examplePath = path.join(ROOT, "examples", "DESIGN.example.md");
  const content = fs.readFileSync(examplePath, "utf8");
  const report = lintDesignMd(content, "examples/DESIGN.example.md");
  assert.equal(report.valid, true, `Expected valid example, got errors: ${report.errors.join("; ")}`);
  assert.equal(report.contrast.length, 9, "Expected 9 declared contrast pairs");
  assert.ok(report.contrast.every((c) => c.pass), "All example contrast pairs must pass WCAG 2.2");
});

test("token-lint.mjs supports native OKLCH contrast calculation", () => {
  const sample = `---
name: "OKLCH Test"
mode: "read"
dials:
  variance: 2
  density: 4
  motion: 1
  expression: 3
colors:
  canvas: "oklch(97.5% 0.006 95)"
  ink: "oklch(19% 0.01 260)"
  accent: "oklch(42% 0.11 160)"
  on-accent: "oklch(99% 0.002 95)"
contrastPairs:
  - { fg: "ink", bg: "canvas", usage: "normal" }
  - { fg: "on-accent", bg: "accent", usage: "normal" }
typography:
  body:
    fontFamily: "system-ui"
spacing:
  scale: [4, 8, 16, 32]
radii:
  sm: "6px"
---
# OKLCH Test
`;
  const report = lintDesignMd(sample);
  assert.equal(report.valid, true, `Expected valid OKLCH report, got: ${report.errors.join("; ")}`);
  assert.ok(report.contrast[0].ratio > 12, `Expected ink/canvas contrast > 12, got ${report.contrast[0].ratio}`);
});

test("token-lint.mjs catches failing WCAG contrast and out-of-range dials", () => {
  const failing = `---
name: "Broken System"
mode: "operate"
dials:
  variance: 15
  density: 5
  motion: 3
  expression: 4
colors:
  canvas: "#FFFFFF"
  ink: "#CCCCCC"
contrastPairs:
  - { fg: "ink", bg: "canvas", usage: "normal" }
---
# Broken
`;
  const report = lintDesignMd(failing);
  assert.equal(report.valid, false, "Expected invalid report");
  assert.ok(report.errors.some((e) => e.includes("Contrast FAIL")), "Should report contrast failure");
  assert.ok(report.errors.some((e) => e.includes('Dial "variance"')), "Should report out-of-range dial");
});

test("bin/install.mjs installs, links, and cleanly uninstalls in an isolated temp project", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "diapason-test-"));
  const installer = path.join(ROOT, "bin", "install.mjs");

  try {
    // Dry run must create nothing
    execFileSync(process.execPath, [installer, "--project", tmpDir, "--dry-run"], {
      stdio: "pipe",
    });
    assert.equal(
      fs.existsSync(path.join(tmpDir, ".agents", "skills", "diapason-ui")),
      false,
      "dry-run must not write files"
    );

    // Real install (universal + claude)
    execFileSync(
      process.execPath,
      [installer, "--project", tmpDir, "--agents", "universal,claude"],
      { stdio: "pipe" }
    );
    assert.ok(
      fs.existsSync(path.join(tmpDir, ".agents", "skills", "diapason-ui", "SKILL.md")),
      "universal skill should be installed"
    );
    assert.ok(
      fs.existsSync(path.join(tmpDir, ".claude", "skills", "diapason-ui", "SKILL.md")),
      "claude skill should be installed"
    );
    // Guarantee zero hooks created
    assert.equal(
      fs.existsSync(path.join(tmpDir, ".agents", "hooks.json")),
      false,
      "installer must NEVER create hooks.json"
    );

    // Clean uninstall
    execFileSync(
      process.execPath,
      [installer, "--uninstall", "--project", tmpDir, "--agents", "all"],
      { stdio: "pipe" }
    );
    assert.equal(
      fs.existsSync(path.join(tmpDir, ".agents", "skills", "diapason-ui")),
      false,
      "uninstall should remove universal skill"
    );
    assert.equal(
      fs.existsSync(path.join(tmpDir, ".claude", "skills", "diapason-ui")),
      false,
      "uninstall should remove claude skill"
    );
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("visual-audit.mjs enforces SSRF, metadata, protocol, and credential guards", () => {
  assert.equal(validateAuditUrl("http://127.0.0.1:3000").ok, true, "localhost IPv4 should pass");
  assert.equal(validateAuditUrl("http://localhost:5173").ok, true, "localhost hostname should pass");
  assert.equal(validateAuditUrl("http://[::1]:4173").ok, true, "localhost IPv6 should pass");

  assert.equal(
    validateAuditUrl("https://example.com").ok,
    false,
    "remote URL must be blocked without --allow-remote"
  );
  assert.equal(
    validateAuditUrl("https://example.com", { allowRemote: true }).ok,
    true,
    "remote public URL should pass when --allow-remote is explicit"
  );
  assert.equal(
    validateAuditUrl("http://169.254.169.254/latest/meta-data", { allowRemote: true }).ok,
    false,
    "cloud metadata IP must always be blocked even with --allow-remote"
  );
  assert.equal(
    validateAuditUrl("http://metadata.google.internal", { allowRemote: true }).ok,
    false,
    "GCP metadata host must always be blocked"
  );
  assert.equal(
    validateAuditUrl("file:///etc/passwd", { allowRemote: true }).ok,
    false,
    "file:// URLs must always be blocked"
  );
  assert.equal(
    validateAuditUrl("http://user:secret@127.0.0.1:3000").ok,
    false,
    "embedded URL credentials must be rejected"
  );
});

test("Open-source privacy & hygiene scan (zero local paths, zero secrets)", () => {
  const files = walkFiles(ROOT);
  const forbiddenPatterns = [
    { label: "local Linux home path", regex: /\/home\/[a-zA-Z0-9._-]+/ },
    { label: "local macOS home path", regex: /\/Users\/[a-zA-Z0-9._-]+/ },
    { label: "OpenAI/Anthropic/GitHub token", regex: /(sk-[a-zA-Z0-9]{20,}|ghp_[a-zA-Z0-9]{20,}|AKIA[0-9A-Z]{16})/ },
    { label: "private key header", regex: /-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----/ },
  ];

  for (const file of files) {
    if (file === path.join(ROOT, "tests", "run-tests.mjs")) continue;
    const content = fs.readFileSync(file, "utf8");
    for (const check of forbiddenPatterns) {
      assert.equal(
        check.regex.test(content),
        false,
        `Hygiene violation (${check.label}) detected in ${path.relative(ROOT, file)}`
      );
    }
  }
});

console.log(`\nSummary: ${passed} passed, ${failed} failed.`);
process.exit(failed > 0 ? 1 : 0);
