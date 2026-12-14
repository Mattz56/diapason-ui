#!/usr/bin/env node
/**
 * Diapason UI — Non-invasive cross-agent installer.
 *
 * Installs ONLY the `diapason-ui` skill folder into standard Agent Skills paths.
 * Never installs hooks, never touches settings.json, never downloads binaries.
 *
 * Usage:
 *   node bin/install.mjs --global [--agents antigravity,claude,codex,cursor] [--link] [--dry-run]
 *   node bin/install.mjs --project [target-dir] [--agents universal|all|...] [--link] [--dry-run]
 *   node bin/install.mjs --uninstall --global [--agents all]
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_NAME = "diapason-ui";
const SKILL_SOURCE = path.resolve(__dirname, "..", "skills", SKILL_NAME);

function getTargets(scope, projectDir) {
  const home = os.homedir();
  if (scope === "global") {
    return {
      antigravity: path.join(home, ".gemini", "config", "skills", SKILL_NAME),
      claude: path.join(home, ".claude", "skills", SKILL_NAME),
      codex: path.join(home, ".agents", "skills", SKILL_NAME),
      cursor: path.join(home, ".cursor", "skills", SKILL_NAME),
      windsurf: path.join(home, ".codeium", "windsurf", "skills", SKILL_NAME),
      opencode: path.join(home, ".config", "opencode", "skills", SKILL_NAME),
    };
  }

  const root = path.resolve(projectDir || process.cwd());
  return {
    universal: path.join(root, ".agents", "skills", SKILL_NAME),
    antigravity: path.join(root, ".agents", "skills", SKILL_NAME),
    codex: path.join(root, ".agents", "skills", SKILL_NAME),
    claude: path.join(root, ".claude", "skills", SKILL_NAME),
    cursor: path.join(root, ".cursor", "skills", SKILL_NAME),
    windsurf: path.join(root, ".windsurf", "skills", SKILL_NAME),
    copilot: path.join(root, ".github", "skills", SKILL_NAME),
  };
}

function parseArgs(argv) {
  const opts = {
    scope: null,
    projectDir: process.cwd(),
    agents: null,
    link: false,
    uninstall: false,
    dryRun: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--help" || a === "-h") opts.help = true;
    else if (a === "--global" || a === "-g") opts.scope = "global";
    else if (a === "--project" || a === "-p") {
      opts.scope = "project";
      if (argv[i + 1] && !argv[i + 1].startsWith("-")) {
        opts.projectDir = argv[++i];
      }
    } else if (a === "--agents" || a === "-a") {
      opts.agents = (argv[++i] || "")
        .split(",")
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);
    } else if (a === "--link") opts.link = true;
    else if (a === "--uninstall") opts.uninstall = true;
    else if (a === "--dry-run") opts.dryRun = true;
  }

  return opts;
}

function printHelp() {
  console.log(`
Diapason UI Installer (zero hooks, zero binaries, standard SKILL.md only)

Usage:
  diapason-ui --global [options]            Install for your user account
  diapason-ui --project [dir] [options]     Install into a specific project

Options:
  --agents <list>   Comma-separated agents or "all"
                    Global:  antigravity, claude, codex, cursor, windsurf, opencode
                    Project: universal (.agents/skills), claude, cursor, windsurf, copilot
  --link            Symlink instead of copying (great for local development)
  --uninstall       Remove only the diapason-ui skill directory
  --dry-run         Preview actions without modifying disk
  -h, --help        Show this help message
`);
}

function detectInstalledGlobalAgents(targets) {
  const detected = [];
  for (const [agent, dest] of Object.entries(targets)) {
    const configRoot = path.dirname(path.dirname(dest));
    if (fs.existsSync(configRoot)) detected.push(agent);
  }
  return detected;
}

function copyDir(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.cpSync(src, dest, { recursive: true, force: true });
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help || !opts.scope) {
    printHelp();
    process.exit(opts.help ? 0 : 1);
  }

  if (!fs.existsSync(path.join(SKILL_SOURCE, "SKILL.md"))) {
    console.error(`Error: skill source not found at ${SKILL_SOURCE}`);
    process.exit(1);
  }

  const allTargets = getTargets(opts.scope, opts.projectDir);
  let selectedKeys;

  if (opts.agents && opts.agents.includes("all")) {
    selectedKeys = Object.keys(allTargets);
  } else if (opts.agents && opts.agents.length > 0) {
    selectedKeys = opts.agents.filter((k) => {
      if (!allTargets[k]) {
        console.warn(`Warning: unknown agent "${k}" for ${opts.scope} scope (skipped).`);
        return false;
      }
      return true;
    });
  } else if (opts.scope === "global") {
    selectedKeys = detectInstalledGlobalAgents(allTargets);
    if (selectedKeys.length === 0) {
      selectedKeys = ["antigravity", "claude", "codex"];
    }
  } else {
    selectedKeys = ["universal"];
  }

  // Deduplicate destination paths
  const uniquePaths = new Map();
  for (const key of selectedKeys) {
    const dest = allTargets[key];
    if (!uniquePaths.has(dest)) uniquePaths.set(dest, []);
    uniquePaths.get(dest).push(key);
  }

  for (const [dest, labels] of uniquePaths.entries()) {
    const tag = labels.join(", ");
    if (opts.uninstall) {
      if (opts.dryRun) {
        console.log(`[dry-run] Would remove (${tag}): ${dest}`);
      } else if (fs.existsSync(dest) || fs.lstatSync(dest, { throwIfNoEntry: false })) {
        fs.rmSync(dest, { recursive: true, force: true });
        console.log(`Removed (${tag}): ${dest}`);
      } else {
        console.log(`Not installed (${tag}): ${dest}`);
      }
      continue;
    }

    if (path.resolve(dest) === path.resolve(SKILL_SOURCE)) {
      console.error(`Refusing to overwrite skill source directory itself: ${dest}`);
      process.exit(1);
    }

    if (opts.dryRun) {
      console.log(`[dry-run] Would ${opts.link ? "symlink" : "copy"} (${tag}) -> ${dest}`);
      continue;
    }

    fs.rmSync(dest, { recursive: true, force: true });
    fs.mkdirSync(path.dirname(dest), { recursive: true });

    if (opts.link) {
      fs.symlinkSync(SKILL_SOURCE, dest, "dir");
      console.log(`Linked (${tag}) -> ${dest}`);
    } else {
      copyDir(SKILL_SOURCE, dest);
      console.log(`Installed (${tag}) -> ${dest}`);
    }
  }

  if (!opts.dryRun && !opts.uninstall) {
    console.log("\nDone. Zero hooks installed, zero config files modified.");
  }
}

main();
