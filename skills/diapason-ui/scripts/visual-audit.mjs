#!/usr/bin/env node
/**
 * Diapason UI — Lightweight, opt-in visual & DOM audit script.
 *
 * Security defaults:
 * - Loopback/localhost targets only by default (use --allow-remote for public URLs)
 * - Always blocks cloud metadata & link-local addresses (169.254.0.0/16, fe80::/10, metadata.*)
 * - Read-only request filter (aborts POST/PUT/PATCH/DELETE mutations)
 * - Masks input/textarea values visually before screenshots by default (prevents PII leaks)
 *
 * Requires Playwright only when invoked (zero forced dependencies).
 *
 * Usage:
 *   node visual-audit.mjs --url http://127.0.0.1:3000 --out .diapason-audit/run-01
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DEFAULT_VIEWPORTS = [
  { name: "mobile-320", width: 320, height: 740, isMobile: true },
  { name: "tablet-768", width: 768, height: 1024, isMobile: true },
  { name: "desktop-1440", width: 1440, height: 900, isMobile: false },
];

const BLOCKED_HOSTS = new Set([
  "metadata.google.internal",
  "metadata.goog",
  "instance-data",
  "169.254.169.254",
  "fd00:ec2::254",
]);

function normalizeHost(hostname) {
  return hostname.toLowerCase().replace(/^\[|\]$/g, "");
}

export function isLoopbackHost(hostname) {
  const h = normalizeHost(hostname);
  return (
    h === "localhost" ||
    h.endsWith(".localhost") ||
    h === "::1" ||
    h === "0:0:0:0:0:0:0:1" ||
    /^127\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(h)
  );
}

export function isBlockedMetadataOrLinkLocal(hostname) {
  const h = normalizeHost(hostname);
  if (BLOCKED_HOSTS.has(h)) return true;
  if (/^169\.254\.\d{1,3}\.\d{1,3}$/.test(h)) return true;
  if (/^fe[89ab][0-9a-f]:/i.test(h)) return true;
  return false;
}

export function validateAuditUrl(rawUrl, { allowRemote = false } = {}) {
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch (err) {
    return { ok: false, error: `Invalid URL: ${err.message}` };
  }

  if (!["http:", "https:"].includes(parsed.protocol)) {
    return { ok: false, error: "Only http:// and https:// URLs are supported." };
  }

  if (parsed.username || parsed.password) {
    return { ok: false, error: "Credentials embedded in URL are not allowed." };
  }

  if (isBlockedMetadataOrLinkLocal(parsed.hostname)) {
    return {
      ok: false,
      error: `Blocked metadata/link-local host: ${parsed.hostname}`,
    };
  }

  if (!allowRemote && !isLoopbackHost(parsed.hostname)) {
    return {
      ok: false,
      error: `Refusing non-localhost host "${parsed.hostname}" by default (SSRF protection). Pass --allow-remote explicitly if you intend to audit a remote URL.`,
    };
  }

  return { ok: true, url: parsed };
}

function parseArgs(argv) {
  const opts = {
    url: null,
    out: ".diapason-audit/latest",
    fullPage: true,
    allowRemote: false,
    unmaskInputs: false,
    timeout: 20000,
    browserExecutable: null,
    viewports: DEFAULT_VIEWPORTS,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      opts.help = true;
    } else if (arg === "--url") {
      opts.url = argv[++i];
    } else if (arg === "--out") {
      opts.out = argv[++i];
    } else if (arg === "--no-full-page") {
      opts.fullPage = false;
    } else if (arg === "--allow-remote") {
      opts.allowRemote = true;
    } else if (arg === "--unmask-inputs") {
      opts.unmaskInputs = true;
    } else if (arg === "--timeout") {
      opts.timeout = Number(argv[++i]) || 20000;
    } else if (arg === "--browser-executable") {
      opts.browserExecutable = argv[++i];
    } else if (arg === "--viewports") {
      const raw = argv[++i] || "";
      const widths = raw
        .split(",")
        .map((n) => parseInt(n.trim(), 10))
        .filter((n) => n >= 280 && n <= 3840);
      if (widths.length > 0) {
        opts.viewports = widths.map((w) => ({
          name: `vp-${w}`,
          width: w,
          height: w < 600 ? 740 : w < 1024 ? 1024 : 900,
          isMobile: w < 800,
        }));
      }
    }
  }

  return opts;
}

async function loadPlaywright() {
  for (const pkg of ["playwright", "playwright-core"]) {
    try {
      const mod = await import(pkg);
      return mod.default || mod;
    } catch {
      // try next package name
    }
  }
  return null;
}

function formatMarkdownReport(report) {
  const lines = [
    `# Diapason Visual & DOM Audit`,
    ``,
    `- **URL:** \`${report.url}\``,
    `- **Timestamp:** ${report.timestamp}`,
    `- **Inputs masked in screenshots:** ${report.inputsMasked ? "yes" : "passwords/private only"}`,
    `- **Note:** Automated checks report objective DOM measurements only—inspect the screenshots below for visual hierarchy, typography, and art-direction quality.`,
    ``,
  ];

  for (const vp of report.viewports) {
    lines.push(`## ${vp.name} (${vp.width}×${vp.height})`);
    lines.push(`- **Screenshot:** \`${vp.screenshot}\``);
    lines.push(
      `- **Horizontal overflow:** ${vp.overflowPx > 0 ? `FAIL (+${vp.overflowPx}px)` : "PASS (0px)"}`
    );
    lines.push(`- **Console errors:** ${vp.consoleErrors.length}`);
    lines.push(`- **Page errors:** ${vp.pageErrors.length}`);
    lines.push(`- **Failed requests (>=400):** ${vp.failedRequests.length}`);
    lines.push(
      `- **Loaded fonts (${vp.loadedFonts.length}):** ${vp.loadedFonts.join(", ") || "none detected"}`
    );
    lines.push(
      `- **Semantics:** lang=\`${vp.semantics.lang || "missing"}\` · title=\`${vp.semantics.hasTitle ? "ok" : "missing"}\` · main=\`${vp.semantics.hasMain ? "ok" : "missing"}\` · h1 count=${vp.semantics.h1Count}`
    );
    lines.push(`- **Images missing alt:** ${vp.images.missingAlt} · **Broken images:** ${vp.images.broken}`);
    lines.push(`- **Unlabeled interactive elements:** ${vp.controls.unlabeled}`);
    if (vp.isMobile) {
      lines.push(`- **Small touch targets (<44px):** ${vp.controls.smallTouchTargets}`);
    }
    lines.push(
      `- **Keyboard focus sample:** ${vp.focusSample.checked} tested, ${vp.focusSample.visibleFocus} with visible outline/ring change`
    );

    if (vp.consoleErrors.length > 0) {
      lines.push(`- **Error details:**`);
      for (const err of vp.consoleErrors.slice(0, 5)) lines.push(`  - \`${err}\``);
    }
    lines.push(``);
  }

  return lines.join("\n");
}

async function run() {
  const opts = parseArgs(process.argv.slice(2));

  if (opts.help || !opts.url) {
    console.log(
      "Usage: node visual-audit.mjs --url <http://127.0.0.1:...> [--out <dir>] [--viewports 320,768,1440] [--no-full-page] [--allow-remote] [--unmask-inputs] [--browser-executable <path>]"
    );
    process.exit(opts.help ? 0 : 1);
  }

  const check = validateAuditUrl(opts.url, { allowRemote: opts.allowRemote });
  if (!check.ok) {
    console.error(`Security check failed: ${check.error}`);
    process.exit(1);
  }

  const pw = await loadPlaywright();
  if (!pw || !pw.chromium) {
    console.error(
      [
        "Playwright is not installed in the current environment.",
        "Diapason keeps Playwright optional so it never bloats your projects.",
        "To enable visual captures, install Playwright in your workspace or globally:",
        "  npm install -D playwright && npx playwright install chromium",
      ].join("\n")
    );
    process.exit(2);
  }

  const outDir = path.resolve(opts.out);
  fs.mkdirSync(outDir, { recursive: true });

  const launchOptions = { headless: true };
  if (opts.browserExecutable) {
    launchOptions.executablePath = opts.browserExecutable;
  }

  const browser = await pw.chromium.launch(launchOptions);
  const report = {
    url: opts.url,
    timestamp: new Date().toISOString(),
    inputsMasked: !opts.unmaskInputs,
    viewports: [],
    hasBlockers: false,
  };

  try {
    for (const vp of opts.viewports) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: vp.isMobile ? 2 : 1,
      });

      const page = await context.newPage();
      const consoleErrors = [];
      const pageErrors = [];
      const failedRequests = [];

      // Block mutations, file:// probes, and metadata endpoints
      await page.route("**/*", (route) => {
        const req = route.request();
        const method = req.method();
        if (!["GET", "HEAD", "OPTIONS"].includes(method)) {
          return route.abort();
        }
        try {
          const reqUrl = new URL(req.url());
          if (
            !["http:", "https:", "data:", "blob:"].includes(reqUrl.protocol) ||
            isBlockedMetadataOrLinkLocal(reqUrl.hostname)
          ) {
            return route.abort();
          }
        } catch {
          return route.abort();
        }
        return route.continue();
      });

      page.on("console", (msg) => {
        if (msg.type() === "error") consoleErrors.push(msg.text());
      });
      page.on("pageerror", (err) => {
        pageErrors.push(String(err));
      });
      page.on("response", (res) => {
        if (res.status() >= 400) {
          failedRequests.push(`${res.status()} ${res.url()}`);
        }
      });

      await page.goto(opts.url, { waitUntil: "networkidle", timeout: opts.timeout });
      await page.evaluate(() => document.fonts && document.fonts.ready);

      // Mask sensitive input values visually before capture to prevent accidental PII leakage
      await page.evaluate((maskAllInputs) => {
        const alwaysSensitive = document.querySelectorAll(
          'input[type="password"], [data-private], [data-sensitive]'
        );
        for (const el of alwaysSensitive) {
          el.style.filter = "blur(6px)";
        }
        if (maskAllInputs) {
          const fields = document.querySelectorAll("input:not([type='button']):not([type='submit']), textarea");
          for (const f of fields) {
            if (f.value) f.style.webkitTextSecurity = "disc";
          }
        }
      }, !opts.unmaskInputs);

      const screenshotName = `${vp.name}.png`;
      const screenshotPath = path.join(outDir, screenshotName);
      await page.screenshot({ path: screenshotPath, fullPage: opts.fullPage });

      const metrics = await page.evaluate((isMobile) => {
        const overflowPx = Math.max(
          0,
          Math.round(document.documentElement.scrollWidth - window.innerWidth)
        );

        const loadedFonts = [];
        if (document.fonts) {
          for (const f of document.fonts) {
            if (f.status === "loaded" && !loadedFonts.includes(f.family)) {
              loadedFonts.push(f.family);
            }
          }
        }

        const imgs = Array.from(document.querySelectorAll("img"));
        let missingAlt = 0;
        let broken = 0;
        for (const img of imgs) {
          if (!img.hasAttribute("alt")) missingAlt++;
          if (img.complete && img.naturalWidth === 0) broken++;
        }

        const interactives = Array.from(
          document.querySelectorAll(
            'a[href], button:not([disabled]), input:not([type="hidden"]):not([disabled]), select:not([disabled]), textarea:not([disabled]), [role="button"]'
          )
        );

        let unlabeled = 0;
        let smallTouchTargets = 0;
        for (const el of interactives) {
          const rect = el.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) continue;

          const text = (el.textContent || "").trim();
          const ariaLabel = (el.getAttribute("aria-label") || "").trim();
          const ariaLabelledBy = el.getAttribute("aria-labelledby");
          const title = (el.getAttribute("title") || "").trim();
          const id = el.getAttribute("id");
          const hasBoundLabel = id && document.querySelector(`label[for="${CSS.escape(id)}"]`);
          const insideLabel = Boolean(el.closest("label"));

          if (!text && !ariaLabel && !ariaLabelledBy && !title && !hasBoundLabel && !insideLabel) {
            unlabeled++;
          }

          if (isMobile && (rect.width < 44 || rect.height < 44)) {
            smallTouchTargets++;
          }
        }

        return {
          overflowPx,
          loadedFonts,
          semantics: {
            lang: document.documentElement.getAttribute("lang") || "",
            hasTitle: Boolean(document.title && document.title.trim().length > 0),
            hasMain: Boolean(document.querySelector("main")),
            h1Count: document.querySelectorAll("h1").length,
          },
          images: { total: imgs.length, missingAlt, broken },
          controls: { total: interactives.length, unlabeled, smallTouchTargets },
        };
      }, vp.isMobile);

      // Sample keyboard focus ring visibility on first 5 Tab stops
      let checkedFocus = 0;
      let visibleFocus = 0;
      for (let t = 0; t < 5; t++) {
        await page.keyboard.press("Tab");
        const hasRing = await page.evaluate(() => {
          const el = document.activeElement;
          if (!el || el === document.body || el === document.documentElement) return null;
          const style = window.getComputedStyle(el);
          const outlineVisible =
            style.outlineStyle !== "none" && parseFloat(style.outlineWidth) > 0;
          const shadowVisible = style.boxShadow && style.boxShadow !== "none";
          return outlineVisible || shadowVisible;
        });
        if (hasRing === null) break;
        checkedFocus++;
        if (hasRing) visibleFocus++;
      }

      if (metrics.overflowPx > 0 || pageErrors.length > 0 || metrics.images.broken > 0) {
        report.hasBlockers = true;
      }

      report.viewports.push({
        name: vp.name,
        width: vp.width,
        height: vp.height,
        isMobile: vp.isMobile,
        screenshot: screenshotName,
        consoleErrors,
        pageErrors,
        failedRequests,
        ...metrics,
        focusSample: { checked: checkedFocus, visibleFocus },
      });

      await context.close();
    }
  } finally {
    await browser.close();
  }

  fs.writeFileSync(path.join(outDir, "report.json"), JSON.stringify(report, null, 2));
  fs.writeFileSync(path.join(outDir, "report.md"), formatMarkdownReport(report));

  console.log(`Audit complete. Report written to ${outDir}`);
  for (const vp of report.viewports) {
    console.log(
      `  - ${vp.name}: overflow=${vp.overflowPx}px · errors=${vp.consoleErrors.length + vp.pageErrors.length} · brokenImgs=${vp.images.broken} · unlabeled=${vp.controls.unlabeled}`
    );
  }

  process.exit(report.hasBlockers ? 1 : 0);
}

const isDirectRun =
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  run().catch((err) => {
    console.error(`Visual audit error: ${err.message}`);
    process.exit(1);
  });
}
