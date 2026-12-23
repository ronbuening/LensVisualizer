/**
 * Build-time sitemap.xml generator.
 *
 * Reads route data from src/generated/build-metadata.json (produced by
 * generate-build-metadata.mjs) and writes sitemap.xml to dist/.
 *
 * Run after `vite build` + `prerender.mjs` via the build pipeline.
 */

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { allLocalizedRoutes, englishRoute } from "./localized-pages.mjs";
import { canonicalPageUrl } from "./site-url.mjs";
import { htmlHasNoindexDirective } from "./sitemap-lib.mjs";

const META_PATH = join(import.meta.dirname, "..", "src", "generated", "build-metadata.json");
const DIST_DIR = join(import.meta.dirname, "..", "dist");

/** Resolve a prerender route to its generated HTML file. */
function routeToFile(route) {
  return route === "/" ? join(DIST_DIR, "index.html") : join(DIST_DIR, route.slice(1), "index.html");
}

/** Assign sitemap priority based on route path prefix. */
function routePriority(route) {
  if (route === "/") return "1.0";
  if (route === "/search") return "0.9";
  if (route === "/lenses") return "0.9";
  if (route.startsWith("/lens/")) return "0.8";
  if (
    route === "/makers" ||
    route === "/authors" ||
    route === "/patents" ||
    route === "/mounts" ||
    route === "/formats" ||
    route === "/teleconverters" ||
    route === "/articles"
  )
    return "0.7";
  if (
    route.startsWith("/makers/") ||
    route.startsWith("/mounts/") ||
    route.startsWith("/formats/") ||
    route.startsWith("/teleconverters/") ||
    route.startsWith("/articles/") ||
    route.startsWith("/authors/")
  ) {
    return "0.6";
  }
  return "0.5";
}

function generateSitemap() {
  if (!existsSync(DIST_DIR)) {
    console.error("dist/ directory not found. Run `vite build` first.");
    process.exit(1);
  }
  if (!existsSync(META_PATH)) {
    console.error("build-metadata.json not found. Run generate-build-metadata.mjs first.");
    process.exit(1);
  }

  const buildMeta = JSON.parse(readFileSync(META_PATH, "utf-8"));
  const allRoutes = [...buildMeta.routes, ...allLocalizedRoutes(buildMeta.routes, { indexedOnly: true })];
  const routes = allRoutes.filter((route) => {
    const htmlPath = routeToFile(route);
    if (!existsSync(htmlPath)) {
      throw new Error(`Prerendered route missing while generating sitemap: ${route}`);
    }
    return !htmlHasNoindexDirective(readFileSync(htmlPath, "utf-8"));
  });
  const routeFreshness = buildMeta.routeFreshness || {};

  const urls = routes.map((route) => ({
    loc: canonicalPageUrl(route),
    lastmod: routeFreshness[englishRoute(route)]?.lastModified || new Date().toISOString().split("T")[0],
    priority: routePriority(englishRoute(route)),
  }));

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(
      ({ loc, lastmod, priority }) =>
        `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${priority}</priority>\n  </url>`,
    ),
    "</urlset>",
    "",
  ].join("\n");

  const outPath = join(DIST_DIR, "sitemap.xml");
  writeFileSync(outPath, xml, "utf-8");
  const excludedCount = allRoutes.length - routes.length;
  console.log(`Sitemap written to ${outPath} (${urls.length} URLs, ${excludedCount} noindex routes excluded)`);
}

generateSitemap();
