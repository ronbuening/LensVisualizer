/**
 * Static prerender script.
 *
 * Builds the server entry with Vite SSR mode, then renders each route
 * to static HTML and writes it to the dist/ directory.
 *
 * Routes are read from src/generated/build-metadata.json (produced by
 * generate-build-metadata.mjs). After importing the SSR bundle, the
 * script validates that every route pattern in the React Router manifest
 * is covered by the generated route list — catching silent omissions
 * when new routes are added.
 *
 * Each translation is rendered by a child process (`--locale ja`), because the app reads its language once, when its
 * modules load. A translation gets its own pages for the routes in LOCALIZED_ROUTES, one empty shell for the rest,
 * a script holding its messages, and its own 404 page.
 *
 * Run after `vite build` (client) via the build pipeline.
 */

import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from "node:fs";
import { join, dirname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import {
  TRANSLATION_IDS,
  englishRoute,
  htmlTag,
  localePrefix,
  localizedRoutes,
  redirectsWithShellRules,
  shellRoute,
  shellTexts,
} from "./localized-pages.mjs";
import { globalsScript, loadProse, translationGlobals } from "./translation-messages.mjs";

const ROOT = join(import.meta.dirname, "..");
const DIST_DIR = join(ROOT, "dist");
const SERVER_DIR = join(ROOT, "dist-server");
const META_PATH = join(ROOT, "src", "generated", "build-metadata.json");
/** The client build's index.html, kept because the prerendered homepage replaces it in dist/. */
const TEMPLATE_PATH = join(SERVER_DIR, "template.html");
const NOT_FOUND_ROUTE = "/this-route-does-not-exist";

/**
 * Find the hashed KaTeX stylesheet emitted by the client build.
 *
 * KaTeX CSS is imported by the code-split markdown renderer (not the entry),
 * so no prerendered page references it statically. Pages whose rendered HTML
 * contains KaTeX markup get a direct <link> injected so math is styled
 * before (or without) JavaScript.
 */
function findKatexStylesheet() {
  const assets = readdirSync(join(DIST_DIR, "assets"));
  const file = assets.find((name) => /katex.*\.css$/i.test(name));
  return file ? `/assets/${file}` : null;
}

/**
 * Validate that every route pattern from the React Router manifest is
 * covered by the concrete route list from build-metadata.json.
 *
 * - Static paths (no `:` params) must appear verbatim.
 * - Parameterized patterns (e.g. `/lens/:slug`) must have at least one
 *   expanded route with a matching prefix.
 * - Patterns in CLIENT_ONLY_PATTERNS are skipped — these are rendered
 *   exclusively on the client (e.g. comparison pages with arbitrary pairs).
 * - Sections in OPTIONAL_SECTIONS may be absent as a whole: the build emits
 *   none of their routes while the catalog holds no published entry for them
 *   (every teleconverter can be a hidden test model). A partly emitted section
 *   is still checked.
 */
const CLIENT_ONLY_PATTERNS = ["/compare/:slugA/:slugB", "/lens-builder"];
const OPTIONAL_SECTIONS = ["/teleconverters"];

function isUnpublishedOptionalSection(pattern, routes) {
  const section = OPTIONAL_SECTIONS.find((prefix) => pattern === prefix || pattern.startsWith(`${prefix}/`));
  return section !== undefined && !routes.some((r) => r === section || r.startsWith(`${section}/`));
}

function validateManifestCoverage(manifestPaths, routes) {
  const missing = [];
  for (const pattern of manifestPaths) {
    if (CLIENT_ONLY_PATTERNS.includes(pattern)) continue;
    if (isUnpublishedOptionalSection(pattern, routes)) continue;
    if (pattern.includes(":")) {
      const prefix = pattern.slice(0, pattern.indexOf(":"));
      if (!routes.some((r) => r.startsWith(prefix))) {
        missing.push(pattern);
      }
    } else {
      if (!routes.includes(pattern)) {
        missing.push(pattern);
      }
    }
  }
  if (missing.length > 0) {
    console.error("Manifest routes not covered by build-metadata routes:");
    for (const m of missing) console.error(`  ${m}`);
    console.error("Update generate-build-metadata.mjs to expand these patterns.");
    process.exit(1);
  }
}

/** Put one page's head tags and body into the client HTML template, dropping the template's own head defaults. */
function fillTemplate(template, headTags, appHtml) {
  let pageHtml = template;
  /* Remove template defaults before injecting React's self-closing metadata tags. */
  pageHtml = pageHtml.replace(/\s*<meta\s+name="description"[^>]*\/>/g, "");
  pageHtml = pageHtml.replace(/\s*<link\s+rel="canonical"[^>]*\/>/g, "");
  pageHtml = pageHtml.replace(/\s*<!--\s*Open Graph\s*-->/g, "");
  pageHtml = pageHtml.replace(/\s*<meta\s+property="og:[^"]*"[^>]*\/>/g, "");
  pageHtml = pageHtml.replace(/\s*<!--\s*Twitter Card\s*-->/g, "");
  pageHtml = pageHtml.replace(/\s*<meta\s+name="twitter:[^"]*"[^>]*\/>/g, "");

  /* Replace the default <title> with the route-specific head tags. */
  pageHtml = pageHtml.replace(/<title>.*?<\/title>/, headTags.filter(Boolean).join("\n    "));

  /* Inject app HTML into the root div */
  return pageHtml.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
}

function helmetTags(helmet) {
  return [helmet.title.toString(), helmet.meta.toString(), helmet.link.toString(), helmet.script.toString()];
}

function writePage(route, html) {
  const outPath = route === "/" ? join(DIST_DIR, "index.html") : join(DIST_DIR, route.slice(1), "index.html");
  /* Routes derive from lens-data keys and taxonomy ids; never let one write outside dist/. */
  if (!resolve(outPath).startsWith(resolve(DIST_DIR) + sep)) {
    throw new Error(`Prerender route ${JSON.stringify(route)} resolves outside ${DIST_DIR}`);
  }
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, html, "utf-8");
}

/** Render `routes` (with their language prefix, if any) into dist/, each into the template for its English route. */
function renderRoutes(render, templateFor, routes) {
  const katexStylesheet = findKatexStylesheet();
  for (const route of routes) {
    const { html: appHtml, helmet } = render(englishRoute(route));
    const katexLink =
      katexStylesheet && appHtml.includes('class="katex') ? `<link rel="stylesheet" href="${katexStylesheet}"/>` : "";
    writePage(route, fillTemplate(templateFor(englishRoute(route)), [...helmetTags(helmet), katexLink], appHtml));
  }
}

/** Prerender a real 404 page: at the root for both hosts, in a translation's folder for Cloudflare Pages. */
function renderNotFound(render, template, folder) {
  const { html, helmet } = render(NOT_FOUND_ROUTE);
  writeFileSync(join(folder, "404.html"), fillTemplate(template, helmetTags(helmet), html), "utf-8");
}

async function importServerModule() {
  return import(join(ROOT, "dist-server", "entry-server.js"));
}

/** Write a file under a name that changes with its content, and return its path. */
function writeAsset(name, content, extension = "js") {
  const hash = createHash("sha256").update(content).digest("hex").slice(0, 8);
  const path = `/assets/${name}-${hash}.${extension}`;
  writeFileSync(join(DIST_DIR, path), content, "utf-8");
  return path;
}

/** Render one translation. Runs in its own process: the app reads the globals once, as its modules load. */
async function prerenderTranslation(locale) {
  const { site, ...parts } = await translationGlobals(locale);
  Object.assign(globalThis, { __SITE_LOCALE__: locale }, site, ...Object.values(parts));
  const { render, manifestPaths, pageTexts, provideProse, textOfRoute } = await importServerModule();

  /* A page fetches only its own description; the script of the catalog's text says where each one is. */
  const prose = loadProse(locale);
  provideProse(prose);
  parts.catalog.__CATALOG_PROSE__ = Object.fromEntries(
    Object.entries(prose).map(([key, file]) => [key, writeAsset(`${locale}-${key}`, file, "md")]),
  );

  const sitePath = writeAsset(`messages-${locale}`, globalsScript(site));
  const partPaths = Object.fromEntries(
    Object.entries(parts).map(([part, globals]) => [
      part,
      writeAsset(`${part}-messages-${locale}`, globalsScript(globals)),
    ]),
  );

  const appScript = '<script type="module"';
  const source = readFileSync(TEMPLATE_PATH, "utf-8");
  if (!source.includes('<html lang="en">') || !source.includes(appScript)) {
    throw new Error("index.html has no English <html> tag or no module script to put the messages before");
  }
  /* Deferred and module scripts run in document order, so the messages are set before the app's modules run. Every
   * page names the script of each part, which src/i18n/pageText.ts runs when the reader goes to a page that needs it. */
  const partAttributes = Object.entries(partPaths).map(([part, path]) => `data-${part}-messages="${path}"`);
  const siteScript = `<script defer src="${sitePath}" ${partAttributes.join(" ")}></script>`;
  const templateWith = (...scripts) =>
    source.replace('<html lang="en">', htmlTag(locale)).replace(appScript, [...scripts, appScript].join("\n    "));
  const template = templateWith(siteScript);
  const partTemplates = Object.fromEntries(
    Object.entries(partPaths).map(([part, path]) => [
      part,
      templateWith(siteScript, `<script defer src="${path}"></script>`),
    ]),
  );
  const templateFor = (part) => partTemplates[part] ?? template;

  const routes = localizedRoutes(JSON.parse(readFileSync(META_PATH, "utf-8")).routes, locale);
  renderRoutes(render, (route) => templateFor(textOfRoute(route)), routes);

  /* No canonical URL, so src/utils/seo/prerenderedPage.ts never takes a shell for a page worth keeping. */
  const shellHead = [
    '<title data-prerender-head="">Surface &amp; Stop</title>',
    '<meta name="robots" content="noindex,follow" data-prerender-head=""/>',
  ];
  const shellParts = shellTexts({ manifestPaths, pageTexts });
  for (const part of shellParts) {
    writePage(`${localePrefix(locale)}${shellRoute(part)}`, fillTemplate(templateFor(part), shellHead, ""));
  }
  renderNotFound(render, template, join(DIST_DIR, locale));
  console.log(`Prerendered ${routes.length} pages and ${shellParts.length} shells in "${locale}".`);
}

function runTranslation(locale) {
  return new Promise((done, fail) => {
    const child = spawn(process.execPath, [fileURLToPath(import.meta.url), "--locale", locale], { stdio: "inherit" });
    child.on("error", fail);
    child.on("exit", (code) => (code === 0 ? done() : fail(new Error(`Prerendering "${locale}" exited with ${code}`))));
  });
}

async function prerender() {
  if (!existsSync(DIST_DIR)) {
    console.error("dist/ not found. Run client build first.");
    process.exit(1);
  }
  if (!existsSync(META_PATH)) {
    console.error("build-metadata.json not found. Run generate-build-metadata.mjs first.");
    process.exit(1);
  }

  /* Read routes from the single source of truth */
  const buildMeta = JSON.parse(readFileSync(META_PATH, "utf-8"));
  const routes = buildMeta.routes;

  /* Build server entry with Vite */
  console.log("Building server entry...");
  const { build } = await import("vite");
  await build({
    configFile: join(ROOT, "vite.config.js"),
    build: {
      ssr: join(ROOT, "src", "entry-server.tsx"),
      outDir: SERVER_DIR,
      emptyOutDir: true,
      rollupOptions: {
        output: { format: "es" },
      },
    },
    ssr: {
      /* Bundle all deps into the output so we avoid CJS/ESM interop issues */
      noExternal: true,
    },
    logLevel: "warn",
  });

  /* Read the client HTML template */
  const template = readFileSync(join(DIST_DIR, "index.html"), "utf-8");
  writeFileSync(TEMPLATE_PATH, template, "utf-8");

  /* Import the built server module */
  const { render, manifestPaths, pageTexts } = await importServerModule();

  /* Validate manifest coverage before rendering */
  validateManifestCoverage(manifestPaths, routes);

  console.log(`Prerendering ${routes.length} routes...`);
  const translations = Promise.all(TRANSLATION_IDS.map(runTranslation));
  renderRoutes(render, () => template, routes);
  renderNotFound(render, template, DIST_DIR);
  console.log(`Prerendered ${routes.length} pages.`);
  await translations;

  const redirectsPath = join(DIST_DIR, "_redirects");
  const redirects = redirectsWithShellRules(readFileSync(redirectsPath, "utf-8"), { manifestPaths, pageTexts });
  writeFileSync(redirectsPath, redirects, "utf-8");
}

const localeFlag = process.argv.indexOf("--locale");
(localeFlag === -1 ? prerender() : prerenderTranslation(process.argv[localeFlag + 1])).catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});
