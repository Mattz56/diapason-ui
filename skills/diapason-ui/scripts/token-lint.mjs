#!/usr/bin/env node
/**
 * Diapason UI — Zero-dependency DESIGN.md token & contrast linter.
 *
 * Validates YAML frontmatter in DESIGN.md:
 * - Required sections (name, mode, colors, typography, spacing, radii)
 * - Valid dial ranges (1..10) and surface mode
 * - Color syntax (#RGB, #RRGGBB, oklch(L C H))
 * - WCAG 2.2 contrast ratios (normal >= 4.5, large >= 3.0, nontext >= 3.0)
 * - APCA perceptual lightness contrast (Lc) advisory warnings
 * - Spacing monotonicity & pure-black/pure-white advisory check
 *
 * Usage:
 *   node token-lint.mjs DESIGN.md [--json]
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const MAX_FILE_BYTES = 1024 * 1024; // 1 MB safety cap
const VALID_MODES = new Set(["persuade", "operate", "read", "experience"]);
const CONTRAST_THRESHOLDS = {
  normal: 4.5,
  large: 3.0,
  nontext: 3.0,
};
const APCA_ADVISORY = {
  normal: 60,
  large: 45,
  nontext: 30,
};

function stripInlineComment(raw) {
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === "'" && !inDouble) inSingle = !inSingle;
    else if (ch === '"' && !inSingle) inDouble = !inDouble;
    else if (ch === "#" && !inSingle && !inDouble) {
      if (i === 0 || /\s/.test(raw[i - 1])) {
        return raw.slice(0, i).trim();
      }
    }
  }
  return raw.trim();
}

function parseScalar(raw) {
  const value = stripInlineComment(raw);
  if (value === "") return "";
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }
  if (value === "true") return true;
  if (value === "false") return false;
  if (value === "null") return null;
  if (/^-?\d+(\.\d+)?$/.test(value)) return Number(value);

  if (value.startsWith("[") && value.endsWith("]")) {
    const inner = value.slice(1, -1).trim();
    if (!inner) return [];
    return splitTopLevel(inner, ",").map((item) => parseScalar(item));
  }

  if (value.startsWith("{") && value.endsWith("}")) {
    const inner = value.slice(1, -1).trim();
    const obj = {};
    if (!inner) return obj;
    for (const pair of splitTopLevel(inner, ",")) {
      const idx = pair.indexOf(":");
      if (idx === -1) continue;
      const k = parseScalar(pair.slice(0, idx));
      const v = parseScalar(pair.slice(idx + 1));
      if (k && !isForbiddenKey(k)) obj[k] = v;
    }
    return obj;
  }

  return value;
}

function splitTopLevel(str, delimiter) {
  const parts = [];
  let current = "";
  let inSingle = false;
  let inDouble = false;
  let depth = 0;

  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch === "'" && !inDouble) inSingle = !inSingle;
    else if (ch === '"' && !inSingle) inDouble = !inDouble;
    else if (!inSingle && !inDouble) {
      if (ch === "[" || ch === "{" || ch === "(") depth++;
      else if (ch === "]" || ch === "}" || ch === ")") depth--;
      else if (ch === delimiter && depth === 0) {
        parts.push(current.trim());
        current = "";
        continue;
      }
    }
    current += ch;
  }
  if (current.trim() !== "") parts.push(current.trim());
  return parts;
}

function isForbiddenKey(key) {
  return key === "__proto__" || key === "prototype" || key === "constructor";
}

function extractFrontmatter(markdown) {
  const normalized = markdown.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const match = normalized.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
  if (!match) return null;
  return match[1];
}

function parseYamlSubset(yamlText) {
  const lines = yamlText.split("\n");
  const root = {};
  const stack = [{ indent: -1, container: root }];

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const indent = rawLine.match(/^ */)[0].length;
    while (stack.length > 1 && indent <= stack[stack.length - 1].indent) {
      stack.pop();
    }
    const parent = stack[stack.length - 1].container;

    if (trimmed.startsWith("- ")) {
      const itemRaw = trimmed.slice(2).trim();
      if (!Array.isArray(parent)) continue;

      if (itemRaw.startsWith("{") && itemRaw.endsWith("}")) {
        parent.push(parseScalar(itemRaw));
      } else if (itemRaw.includes(":")) {
        const colonIdx = itemRaw.indexOf(":");
        const key = itemRaw.slice(0, colonIdx).trim();
        const rest = itemRaw.slice(colonIdx + 1).trim();
        const obj = {};
        if (!isForbiddenKey(key)) obj[key] = parseScalar(rest);
        parent.push(obj);
        stack.push({ indent: indent + 1, container: obj });
      } else {
        parent.push(parseScalar(itemRaw));
      }
      continue;
    }

    const colonIdx = trimmed.indexOf(":");
    if (colonIdx === -1) continue;
    const key = trimmed.slice(0, colonIdx).trim().replace(/^["']|["']$/g, "");
    if (isForbiddenKey(key)) continue;

    const rest = stripInlineComment(trimmed.slice(colonIdx + 1));
    if (rest === "") {
      // Peek next non-empty line to decide array vs object
      let nextIsArray = false;
      for (let j = i + 1; j < lines.length; j++) {
        const nt = lines[j].trim();
        if (!nt || nt.startsWith("#")) continue;
        const ni = lines[j].match(/^ */)[0].length;
        if (ni > indent && nt.startsWith("- ")) nextIsArray = true;
        break;
      }
      const nextContainer = nextIsArray ? [] : {};
      parent[key] = nextContainer;
      stack.push({ indent, container: nextContainer });
    } else {
      parent[key] = parseScalar(rest);
    }
  }

  return root;
}

function srgbChannelToLinear(c) {
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function linearToSrgbChannel(c) {
  const clamped = Math.min(1, Math.max(0, c));
  return clamped <= 0.0031308
    ? 12.92 * clamped
    : 1.055 * clamped ** (1 / 2.4) - 0.055;
}

function parseColor(value) {
  if (typeof value !== "string") return null;
  const v = value.trim();

  const hex3 = v.match(/^#([0-9a-fA-F]{3})$/);
  if (hex3) {
    const [r, g, b] = hex3[1]
      .split("")
      .map((ch) => parseInt(ch + ch, 16) / 255);
    return {
      r,
      g,
      b,
      rLin: srgbChannelToLinear(r),
      gLin: srgbChannelToLinear(g),
      bLin: srgbChannelToLinear(b),
      format: "hex",
      inGamut: true,
    };
  }

  const hex6 = v.match(/^#([0-9a-fA-F]{6})$/);
  if (hex6) {
    const num = parseInt(hex6[1], 16);
    const r = ((num >> 16) & 255) / 255;
    const g = ((num >> 8) & 255) / 255;
    const b = (num & 255) / 255;
    return {
      r,
      g,
      b,
      rLin: srgbChannelToLinear(r),
      gLin: srgbChannelToLinear(g),
      bLin: srgbChannelToLinear(b),
      format: "hex",
      inGamut: true,
    };
  }

  const oklch = v.match(
    /^oklch\(\s*([0-9.]+)(%?)\s+([0-9.]+)\s+([0-9.]+)(?:deg)?(?:\s*\/\s*[0-9.%]+)?\s*\)$/i
  );
  if (oklch) {
    const rawL = parseFloat(oklch[1]);
    const L = oklch[2] === "%" ? rawL / 100 : rawL;
    const C = parseFloat(oklch[3]);
    const H = parseFloat(oklch[4]);
    const hRad = (H * Math.PI) / 180;
    const a = C * Math.cos(hRad);
    const bLab = C * Math.sin(hRad);

    const l_ = L + 0.3963377774 * a + 0.2158037573 * bLab;
    const m_ = L - 0.1055613458 * a - 0.0638541728 * bLab;
    const s_ = L - 0.0894841775 * a - 1.291485548 * bLab;

    const l = l_ ** 3;
    const m = m_ ** 3;
    const s = s_ ** 3;

    const rLinRaw = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
    const gLinRaw = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
    const bLinRaw = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;

    const inGamut =
      rLinRaw >= -0.002 &&
      rLinRaw <= 1.002 &&
      gLinRaw >= -0.002 &&
      gLinRaw <= 1.002 &&
      bLinRaw >= -0.002 &&
      bLinRaw <= 1.002;

    const rLin = Math.min(1, Math.max(0, rLinRaw));
    const gLin = Math.min(1, Math.max(0, gLinRaw));
    const bLin = Math.min(1, Math.max(0, bLinRaw));

    return {
      r: linearToSrgbChannel(rLin),
      g: linearToSrgbChannel(gLin),
      b: linearToSrgbChannel(bLin),
      rLin,
      gLin,
      bLin,
      format: "oklch",
      inGamut,
    };
  }

  return null;
}

export function wcagContrast(colorA, colorB) {
  const yA = 0.2126 * colorA.rLin + 0.7152 * colorA.gLin + 0.0722 * colorA.bLin;
  const yB = 0.2126 * colorB.rLin + 0.7152 * colorB.gLin + 0.0722 * colorB.bLin;
  const lighter = Math.max(yA, yB);
  const darker = Math.min(yA, yB);
  return (lighter + 0.05) / (darker + 0.05);
}

export function apcaLc(fg, bg) {
  const toY = (c) =>
    0.2126729 * c.r ** 2.4 + 0.7151522 * c.g ** 2.4 + 0.072175 * c.b ** 2.4;
  let yTxt = toY(fg);
  let yBg = toY(bg);

  if (yTxt < 0.022) yTxt += (0.022 - yTxt) ** 1.414;
  if (yBg < 0.022) yBg += (0.022 - yBg) ** 1.414;

  if (Math.abs(yBg - yTxt) < 0.0005) return 0;

  if (yBg > yTxt) {
    const sapc = (yBg ** 0.56 - yTxt ** 0.57) * 1.14;
    return sapc < 0.1 ? 0 : (sapc - 0.027) * 100;
  } else {
    const sapc = (yBg ** 0.65 - yTxt ** 0.62) * 1.14;
    return sapc > -0.1 ? 0 : (sapc + 0.027) * 100;
  }
}

export function lintDesignMd(markdown, sourcePath = "DESIGN.md") {
  const errors = [];
  const warnings = [];
  const contrastResults = [];

  const fmRaw = extractFrontmatter(markdown);
  if (!fmRaw) {
    return {
      file: sourcePath,
      valid: false,
      errors: ["Missing YAML frontmatter delimited by --- at top of file."],
      warnings: [],
      contrast: [],
    };
  }

  const data = parseYamlSubset(fmRaw);

  if (!data.name || typeof data.name !== "string") {
    errors.push("Missing required frontmatter field: name.");
  }

  if (data.mode && !VALID_MODES.has(String(data.mode).toLowerCase())) {
    errors.push(
      `Invalid mode "${data.mode}". Expected one of: ${[...VALID_MODES].join(", ")}.`
    );
  } else if (!data.mode) {
    warnings.push("No surface mode declared (persuade | operate | read | experience).");
  }

  if (data.dials && typeof data.dials === "object") {
    for (const dial of ["variance", "density", "motion", "expression"]) {
      const val = data.dials[dial];
      if (val === undefined) {
        warnings.push(`Dial "${dial}" is missing under dials.`);
      } else if (typeof val !== "number" || val < 1 || val > 10) {
        errors.push(`Dial "${dial}" must be a number between 1 and 10 (got ${val}).`);
      }
    }
  }

  if (!data.colors || typeof data.colors !== "object" || Object.keys(data.colors).length === 0) {
    errors.push("Missing required frontmatter section: colors.");
  }
  if (!data.typography || typeof data.typography !== "object") {
    warnings.push("Missing frontmatter section: typography.");
  }
  if (!data.radii || typeof data.radii !== "object") {
    warnings.push("Missing frontmatter section: radii.");
  }

  // Parse all colors
  const parsedColors = {};
  if (data.colors && typeof data.colors === "object") {
    for (const [token, rawVal] of Object.entries(data.colors)) {
      const parsed = parseColor(String(rawVal));
      if (!parsed) {
        errors.push(
          `Invalid color value for colors.${token}: "${rawVal}" (expected #RGB, #RRGGBB, or oklch(...)).`
        );
      } else {
        parsedColors[token] = parsed;
        if (!parsed.inGamut) {
          warnings.push(
            `colors.${token} (${rawVal}) falls slightly outside sRGB gamut; verify sRGB fallback.`
          );
        }
      }
    }

    // Advisory check on raw #000000 ink
    const inkRaw = String(data.colors.ink || data.colors.foreground || "").toLowerCase();
    const canvasRaw = String(data.colors.canvas || data.colors.background || "").toLowerCase();
    if (inkRaw === "#000000" && canvasRaw === "#ffffff") {
      warnings.push(
        "Pure #000000 ink on #FFFFFF canvas detected. Consider tinted near-black ink (e.g. #14161A) for calmer reading ergonomics."
      );
    }
  }

  // Spacing scale monotonicity
  if (data.spacing && Array.isArray(data.spacing.scale)) {
    const scale = data.spacing.scale;
    for (let i = 1; i < scale.length; i++) {
      if (typeof scale[i] !== "number" || scale[i] <= scale[i - 1]) {
        errors.push(
          `spacing.scale must be strictly increasing numbers (found ${scale[i - 1]} followed by ${scale[i]}).`
        );
        break;
      }
    }
  }

  // Contrast pairs
  const pairs = Array.isArray(data.contrastPairs) ? data.contrastPairs : [];
  if (pairs.length === 0) {
    warnings.push(
      "No contrastPairs declared in frontmatter. Add contrastPairs to enforce automated WCAG 2.2 checks."
    );
  }

  for (const pair of pairs) {
    const fgKey = pair.fg || pair.foreground;
    const bgKey = pair.bg || pair.background;
    const usage = String(pair.usage || "normal").toLowerCase();

    if (!fgKey || !bgKey) {
      errors.push(`Malformed contrastPairs entry: ${JSON.stringify(pair)}.`);
      continue;
    }

    const fgColor = parsedColors[fgKey];
    const bgColor = parsedColors[bgKey];
    if (!fgColor) {
      errors.push(`contrastPairs references unknown color token "${fgKey}".`);
      continue;
    }
    if (!bgColor) {
      errors.push(`contrastPairs references unknown color token "${bgKey}".`);
      continue;
    }

    const minRatio = CONTRAST_THRESHOLDS[usage];
    if (!minRatio) {
      errors.push(
        `Unknown contrast usage "${usage}" for ${fgKey} on ${bgKey}. Use normal, large, or nontext.`
      );
      continue;
    }

    const ratio = wcagContrast(fgColor, bgColor);
    const lc = apcaLc(fgColor, bgColor);
    const pass = ratio >= minRatio;

    contrastResults.push({
      fg: fgKey,
      bg: bgKey,
      usage,
      ratio: Number(ratio.toFixed(2)),
      minRatio,
      apcaLc: Number(lc.toFixed(1)),
      pass,
    });

    if (!pass) {
      errors.push(
        `Contrast FAIL [${usage}]: ${fgKey} on ${bgKey} is ${ratio.toFixed(2)}:1 (requires >= ${minRatio}:1).`
      );
    } else if (Math.abs(lc) < (APCA_ADVISORY[usage] || 0)) {
      warnings.push(
        `APCA perceptual advisory [${usage}]: ${fgKey} on ${bgKey} passes WCAG (${ratio.toFixed(2)}:1) but has low |Lc|=${Math.abs(lc).toFixed(1)} (target >= ${APCA_ADVISORY[usage]}). Avoid thin font weights.`
      );
    }
  }

  return {
    file: sourcePath,
    name: data.name || null,
    mode: data.mode || null,
    valid: errors.length === 0,
    tokenCount: Object.keys(parsedColors).length,
    errors,
    warnings,
    contrast: contrastResults,
  };
}

// CLI entrypoint
const isDirectRun =
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  const args = process.argv.slice(2);
  const asJson = args.includes("--json");
  const target = args.find((a) => !a.startsWith("-")) || "DESIGN.md";

  if (args.includes("--help") || args.includes("-h")) {
    console.log("Usage: node token-lint.mjs <path/to/DESIGN.md> [--json]");
    process.exit(0);
  }

  const resolved = path.resolve(target);
  if (!fs.existsSync(resolved)) {
    console.error(`Error: file not found: ${resolved}`);
    process.exit(1);
  }

  const stat = fs.statSync(resolved);
  if (!stat.isFile()) {
    console.error(`Error: target is not a regular file: ${resolved}`);
    process.exit(1);
  }
  if (stat.size > MAX_FILE_BYTES) {
    console.error(
      `Error: file exceeds ${MAX_FILE_BYTES} bytes safety limit (${stat.size} bytes).`
    );
    process.exit(1);
  }

  const content = fs.readFileSync(resolved, "utf8");
  const report = lintDesignMd(content, target);

  if (asJson) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(`\nDiapason Token Lint — ${report.name || report.file}`);
    console.log(`Mode: ${report.mode || "unspecified"} · Color tokens: ${report.tokenCount}`);

    if (report.contrast.length > 0) {
      console.log("\nContrast Matrix (WCAG 2.2 + APCA Lc):");
      for (const c of report.contrast) {
        const badge = c.pass ? "PASS" : "FAIL";
        console.log(
          `  [${badge}] ${c.fg} on ${c.bg} (${c.usage}) -> ${c.ratio}:1 (min ${c.minRatio}:1) · APCA Lc ${c.apcaLc}`
        );
      }
    }

    if (report.warnings.length > 0) {
      console.log("\nWarnings:");
      for (const w of report.warnings) console.log(`  - ${w}`);
    }

    if (report.errors.length > 0) {
      console.log("\nErrors:");
      for (const e of report.errors) console.log(`  - ${e}`);
      console.log("\nResult: FAILED");
    } else {
      console.log("\nResult: PASSED");
    }
  }

  process.exit(report.valid ? 0 : 1);
}
