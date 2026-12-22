/**
 * Measure slider-drag latency in a real browser against a production build.
 *
 * The Node benchmarks time computation; they cannot see React commits, style recalculation, running CSS
 * animations or tasks that block input. This script builds the client once, serves it, drags each slider of a
 * fixed set of views in headless Chromium and reports what one tick costs. It is report-only: it prints a table
 * and writes a record only when `--out` names a file.
 *
 * Usage: node scripts/benchmark-slider-drag.mjs [--url=<base>] [--throttle=N] [--steps=N] [--out=<file>]
 *   [--only=<substring>] [--dry-run]
 *
 * `--url` measures a server that is already running instead of building one. `--throttle` is Chromium's CPU
 * slowdown factor. Set PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH when the installed Chromium differs from the one
 * this Playwright version expects.
 */

/* The page callbacks below run in the browser, not in Node. */
/* global document, window, requestAnimationFrame, getComputedStyle, PointerEvent, HTMLInputElement */
/* global MutationObserver */

import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = join(import.meta.dirname, "..");
const LABEL = "slider-drag";
const PREFS_KEY = "lensvis:prefs";

/* A drag's first ticks run cold code; they are measured but left out of the summary. */
export const WARMUP_TICKS = 8;

const SONY = "sony-fe-24-70mm-f28-gm-ii";
const PC_NIKKOR = "nikon-pc-nikkor-19mm-f4e-ed";
const GF = "fujifilm-gf-20-35mm-f4-r-wr";

/* Every ray family, the densest fans and every optional overlay: the heaviest picture a reader can ask for. */
const HEAVY_PREFS = {
  v: 3,
  showOnAxis: true,
  showOffAxis: "trueAngle",
  rayDensity: "diagnostic",
  showChromatic: true,
  chromR: true,
  chromG: true,
  chromB: true,
  chromV: true,
  showPupils: true,
  showCardinals: true,
  showCardinalFocal: true,
  showCardinalPrincipal: true,
  showCardinalNodal: true,
  showCardinalDimensions: true,
};
/* The drawer cases isolate analysis cost, so they keep monochrome rays. */
const DENSE_PREFS = { v: 3, showOnAxis: true, showOffAxis: "trueAngle", rayDensity: "diagnostic", showPupils: true };

/** Views measured on every run; `prefs` is written to localStorage before the page loads. */
export const SLIDER_DRAG_CASES = [
  { id: "sony-default", path: `/lens/${SONY}`, prefs: null },
  { id: "pc-nikkor-default", path: `/lens/${PC_NIKKOR}`, prefs: null },
  { id: "gf-default", path: `/lens/${GF}`, prefs: null },
  { id: "compare-default", path: `/compare/${SONY}/${GF}`, prefs: null },
  { id: "sony-heavy", path: `/lens/${SONY}`, prefs: HEAVY_PREFS },
  { id: "pc-nikkor-heavy", path: `/lens/${PC_NIKKOR}`, prefs: HEAVY_PREFS },
  { id: "compare-heavy", path: `/compare/${SONY}/${GF}`, prefs: HEAVY_PREFS },
  { id: "sony-drawer", path: `/lens/${SONY}?v=1&ad=1`, prefs: DENSE_PREFS },
  { id: "pc-nikkor-drawer", path: `/lens/${PC_NIKKOR}?v=1&ad=1`, prefs: DENSE_PREFS },
  { id: "compare-drawer", path: `/compare/${SONY}/${GF}?v=1&ad=1`, prefs: DENSE_PREFS },
];

/**
 * Parse the command line.
 *
 * @param {readonly string[]} argv - arguments after the script name
 * @returns {{ url: string | null, throttle: number, steps: number, out: string | null, only: string | null,
 *   dryRun: boolean }} the options
 * @throws when an argument is unknown or a value is missing or invalid
 */
export function parseArgs(argv) {
  const options = { url: null, throttle: 1, steps: 40, out: null, only: null, dryRun: false };
  for (const arg of argv) {
    if (arg === "--dry-run") {
      options.dryRun = true;
      continue;
    }
    const match = /^--(url|throttle|steps|out|only)=(.+)$/.exec(arg);
    if (!match) throw new Error(`Unknown or incomplete option: ${arg}`);
    const [, name, value] = match;
    if (name === "throttle" || name === "steps") {
      const number = Number(value);
      const valid = name === "steps" ? Number.isInteger(number) && number > WARMUP_TICKS : number >= 1;
      if (!valid) throw new Error(`Invalid --${name}: ${value}`);
      options[name] = number;
    } else {
      options[name] = value;
    }
  }
  return options;
}

/**
 * Median of a list of numbers.
 *
 * @param {readonly number[]} values - at least one finite number
 * @returns {number} the middle value, or the mean of the middle two
 */
export function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = sorted.length >> 1;
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

/**
 * Reduce one drag's raw ticks to the reported figures.
 *
 * @param {readonly { syncMs: number, runningAnimations: number, outlineLagPx: number, analysisUpdated: boolean }[]}
 *   ticks - every tick, in order
 * @returns {{ syncMedianMs: number, syncMaxMs: number, runningAnimationsMax: number, outlineLagPxMax: number,
 *   analysisUpdates: number }} steady-state sync time (warm-up ticks excluded), the worst animation readings over the
 *   whole drag, and the number of ticks on which the open analysis tab changed
 */
export function summarizeTicks(ticks) {
  const steady = ticks.slice(WARMUP_TICKS).map((tick) => tick.syncMs);
  const round = (value) => Math.round(value * 100) / 100;
  return {
    syncMedianMs: round(median(steady)),
    syncMaxMs: round(Math.max(...steady)),
    runningAnimationsMax: Math.max(...ticks.map((tick) => tick.runningAnimations)),
    outlineLagPxMax: round(Math.max(...ticks.map((tick) => tick.outlineLagPx))),
    analysisUpdates: ticks.filter((tick) => tick.analysisUpdated).length,
  };
}

/**
 * Sum complete trace events by name, in milliseconds, separating the page's main thread from its workers.
 *
 * @param {readonly { ph?: string, name?: string, dur?: number, pid?: number, tid?: number, args?: { name?: string } }[]}
 *   events - Chromium trace events, including the `thread_name` metadata that identifies each thread
 * @returns {{ scriptMs: number, workerScriptMs: number, styleMs: number, layoutMs: number, paintMs: number,
 *   gcMs: number }} main-thread totals, plus script time spent on worker threads
 */
export function summarizeTrace(events) {
  const threadId = (event) => `${event.pid}:${event.tid}`;
  const mainThreads = new Set();
  const workerThreads = new Set();
  for (const event of events) {
    if (event.ph !== "M" || event.name !== "thread_name") continue;
    if (event.args?.name === "CrRendererMain") mainThreads.add(threadId(event));
    else if (event.args?.name?.startsWith("DedicatedWorker")) workerThreads.add(threadId(event));
  }
  const totals = {};
  let workerScript = 0;
  for (const event of events) {
    if (event.ph !== "X" || !event.dur || !event.name) continue;
    if (mainThreads.has(threadId(event))) totals[event.name] = (totals[event.name] ?? 0) + event.dur / 1000;
    else if (event.name === "FunctionCall" && workerThreads.has(threadId(event))) workerScript += event.dur / 1000;
  }
  const round = (value) => Math.round(value * 10) / 10;
  const ms = (...names) => round(names.reduce((sum, name) => sum + (totals[name] ?? 0), 0));
  return {
    scriptMs: ms("FunctionCall"),
    workerScriptMs: round(workerScript),
    styleMs: ms("UpdateLayoutTree"),
    layoutMs: ms("Layout"),
    paintMs: ms("Paint"),
    gcMs: ms("MinorGC", "MajorGC"),
  };
}

/**
 * Render results as a fixed-width table.
 *
 * @param {readonly object[]} results - one entry per case and slider, as `measureCase` returns them
 * @returns {string} the table, one row per entry
 */
export function formatTable(results) {
  const header = [
    "case",
    "slider",
    "sync med",
    "sync max",
    "main/tick",
    "worker/tick",
    "tab updates",
    "style",
    "paint",
    "anims",
    "lag px",
    "tasks >50 ms",
  ];
  const rows = results.map((result) => [
    result.caseId,
    result.slider,
    result.syncMedianMs.toFixed(1),
    result.syncMaxMs.toFixed(1),
    (result.scriptMs / result.ticks).toFixed(1),
    (result.workerScriptMs / result.ticks).toFixed(1),
    result.analysisOpen ? `${result.analysisUpdates}/${result.ticks}` : "-",
    result.styleMs.toFixed(0),
    result.paintMs.toFixed(0),
    String(result.runningAnimationsMax),
    result.outlineLagPxMax.toFixed(1),
    result.longTasksMs.length ? result.longTasksMs.join(" ") : "none",
  ]);
  const widths = header.map((title, column) => Math.max(title.length, ...rows.map((row) => row[column].length)));
  return [header, ...rows].map((row) => row.map((cell, column) => cell.padEnd(widths[column])).join("  ")).join("\n");
}

/**
 * Runs in the page: drag one slider across its range and time each tick.
 *
 * A tick is one `input` event on the real range input; React renders and commits inside the dispatch. Two
 * animation frames follow so deferred work and paint belong to the tick that caused them.
 *
 * @param {{ label: string, steps: number }} request - slider aria-label and tick count
 * @returns {Promise<{ analysisOpen: boolean, ticks: { syncMs: number, runningAnimations: number, outlineLagPx: number,
 *   analysisUpdated: boolean }[] }>} whether an analysis tab is open, and one entry per tick
 */
async function dragSliderInPage({ label, steps }) {
  const input = [...document.querySelectorAll('input[type="range"]')].find(
    (candidate) => candidate.getAttribute("aria-label") === label,
  );
  const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
  const min = Number(input.min);
  const max = Number(input.max);
  const start = input.value;
  const nextFrame = () => new Promise((resolve) => requestAnimationFrame(resolve));
  const firstX = (pathData) => Number(/-?\d+(\.\d+)?/.exec(pathData ?? "")?.[0] ?? Number.NaN);
  const outlines = [...document.querySelectorAll('svg path[role="button"]')];
  /* The open analysis tab marks its content with aria-busy; a tab that updates live mutates on most ticks. */
  const analysis = document.querySelector("[aria-busy]");
  let analysisMutations = 0;
  const observer = new MutationObserver((records) => {
    analysisMutations += records.length;
  });
  if (analysis) observer.observe(analysis, { subtree: true, childList: true, characterData: true, attributes: true });

  input.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
  await nextFrame();
  const ticks = [];
  for (let step = 1; step <= steps; step++) {
    const mutationsBefore = analysisMutations;
    const began = performance.now();
    setValue.call(input, String(min + ((max - min) * step) / steps));
    input.dispatchEvent(new Event("input", { bubbles: true }));
    const syncMs = performance.now() - began;
    await nextFrame();
    /* An outline whose painted `d` differs from its attribute is mid-transition: it trails its own markers. */
    let outlineLagPx = 0;
    for (const outline of outlines) {
      const lag = Math.abs(firstX(getComputedStyle(outline).d) - firstX(outline.getAttribute("d")));
      if (lag > outlineLagPx) outlineLagPx = lag;
    }
    const runningAnimations = document.getAnimations().length;
    await nextFrame();
    ticks.push({ syncMs, runningAnimations, outlineLagPx, analysisUpdated: analysisMutations > mutationsBefore });
  }
  observer.disconnect();
  input.dispatchEvent(new PointerEvent("pointerup", { bubbles: true }));
  await new Promise((resolve) => setTimeout(resolve, 700));
  setValue.call(input, start);
  input.dispatchEvent(new Event("input", { bubbles: true }));
  await new Promise((resolve) => setTimeout(resolve, 700));
  return { analysisOpen: analysis !== null, ticks };
}

/**
 * Load one view and drag each of its sliders.
 *
 * @param {import("@playwright/test").Browser} browser - launched Chromium
 * @param {string} baseUrl - origin serving the build
 * @param {{ id: string, path: string, prefs: object | null }} testCase - view to measure
 * @param {{ throttle: number, steps: number }} options - CPU slowdown and ticks per drag
 * @returns {Promise<object[]>} one result per slider on the page
 */
async function measureCase(browser, baseUrl, testCase, { throttle, steps }) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await context.addInitScript(
    ({ key, prefs }) => {
      if (prefs) localStorage.setItem(key, prefs);
      window.__longTasks = [];
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) window.__longTasks.push(Math.round(entry.duration));
      }).observe({ entryTypes: ["longtask"] });
    },
    { key: PREFS_KEY, prefs: testCase.prefs ? JSON.stringify(testCase.prefs) : null },
  );
  const page = await context.newPage();
  await page.goto(`${baseUrl}${testCase.path}`, { waitUntil: "networkidle" });
  await page.waitForSelector('input[type="range"]');
  /* Let the first settled analysis and lazy chunks finish before any drag is timed. */
  await page.waitForTimeout(2500);
  const client = await context.newCDPSession(page);
  if (throttle > 1) await client.send("Emulation.setCPUThrottlingRate", { rate: throttle });
  const labels = await page.evaluate(() => [
    ...new Set([...document.querySelectorAll('input[type="range"]')].map((input) => input.getAttribute("aria-label"))),
  ]);

  const results = [];
  for (const label of labels) {
    await page.evaluate(() => {
      window.__longTasks = [];
    });
    await browser.startTracing(page, { categories: ["devtools.timeline", "__metadata"] });
    const { analysisOpen, ticks } = await page.evaluate(dragSliderInPage, { label, steps });
    const trace = JSON.parse((await browser.stopTracing()).toString());
    const longTasksMs = await page.evaluate(() => window.__longTasks);
    results.push({
      caseId: testCase.id,
      slider: label,
      ticks: steps,
      analysisOpen,
      ...summarizeTicks(ticks),
      ...summarizeTrace(trace.traceEvents ?? trace),
      longTasksMs,
    });
    console.error(`${LABEL}: ${testCase.id} ${label} ${results.at(-1).syncMedianMs} ms`);
  }
  await context.close();
  return results;
}

/**
 * Build the client without minification and serve it.
 *
 * @returns {Promise<{ url: string, close: () => Promise<void> }>} the server's origin and its teardown
 */
async function buildAndServe() {
  const { build, preview } = await import("vite");
  const outDir = mkdtempSync(join(os.tmpdir(), "slider-drag-"));
  /* Function names survive in profiles taken against this build; timing differs little from the minified one. */
  await build({ root: ROOT, logLevel: "warn", build: { outDir, emptyOutDir: true, minify: false } });
  const server = await preview({
    root: ROOT,
    logLevel: "warn",
    build: { outDir },
    preview: { port: 0, host: "127.0.0.1" },
  });
  const address = server.httpServer.address();
  return {
    url: `http://127.0.0.1:${address.port}`,
    close: async () => {
      await new Promise((resolve) => server.httpServer.close(resolve));
      rmSync(outDir, { recursive: true, force: true });
    },
  };
}

/**
 * Run the benchmark.
 *
 * @param {readonly string[]} argv - arguments after the script name
 */
async function main(argv) {
  const options = parseArgs(argv);
  const cases = SLIDER_DRAG_CASES.filter((testCase) => !options.only || testCase.id.includes(options.only));
  if (cases.length === 0) throw new Error(`No case matches --only=${options.only}`);
  if (options.dryRun) {
    console.log(cases.map((testCase) => `${testCase.id}  ${testCase.path}`).join("\n"));
    return;
  }

  const { chromium } = await import("@playwright/test");
  const server = options.url ? { url: options.url.replace(/\/$/, ""), close: async () => {} } : await buildAndServe();
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
  });
  const results = [];
  try {
    for (const testCase of cases) results.push(...(await measureCase(browser, server.url, testCase, options)));
  } finally {
    await browser.close();
    await server.close();
  }

  console.log(formatTable(results));
  if (options.out) {
    const git = (...args) => execFileSync("git", args, { cwd: ROOT, encoding: "utf8" }).trim();
    const record = {
      measuredAt: new Date().toISOString(),
      commit: git("rev-parse", "--short", "HEAD"),
      dirty: git("status", "--porcelain").length > 0,
      machine: { cpu: os.cpus()[0]?.model ?? "unknown", platform: `${os.platform()} ${os.release()}` },
      chromium: browser.version(),
      cpuThrottle: options.throttle,
      warmupTicks: WARMUP_TICKS,
      results,
    };
    writeFileSync(options.out, `${JSON.stringify(record, null, 2)}\n`);
  }
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  main(process.argv.slice(2)).catch((error) => {
    console.error(`${LABEL}: ${error instanceof Error ? error.message : error}`);
    process.exitCode = 1;
  });
}
