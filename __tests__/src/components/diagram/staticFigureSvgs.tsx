/**
 * Static SVG generator and sync guard shared by the article figure series.
 *
 * Article markdown references /diagrams/<series>/*.svg; in the app those paths are substituted with the themed
 * React components, so the static files only serve direct URL hits (feeds, social embeds, hotlinks). Each file
 * embeds the dark and light renders of the same component and switches between them with a
 * prefers-color-scheme media query.
 *
 * By default a series test COMPARES the generated markup against the committed files and fails on any drift:
 * CI builds deploy from the checkout, so a stale committed fallback would otherwise ship silently after a
 * component edit. The series' generate script sets its write variable to rewrite the files instead.
 */
import { expect } from "vitest";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import type { ComponentType } from "react";

export interface StaticFigureSeries {
  /** Folder of the committed fallbacks, and the component folder named in each file's header. */
  outDir: string;
  sourceDir: string;
  /** npm script that regenerates the files, and whether this run should write them. */
  generateScript: string;
  write: boolean;
  /** Prefix of the theme classes and of the gradient ids the components use, e.g. "sa". */
  prefix: string;
  figures: ReadonlyArray<[string, ComponentType<{ isDark: boolean }>]>;
}

interface RenderedSvg {
  viewBox: string;
  ariaLabel: string;
  inner: string;
}

function splitSvg(markup: string, prefix: string, theme: string): RenderedSvg {
  const viewBox = /viewBox="([^"]+)"/.exec(markup)?.[1];
  const ariaLabel = /aria-label="([^"]+)"/.exec(markup)?.[1];
  const inner = /^<svg[^>]*>([\s\S]*)<\/svg>$/.exec(markup)?.[1];
  if (!viewBox || !ariaLabel || inner === undefined) throw new Error("unexpected diagram SVG markup");
  // Namespace gradient ids so the dark and light copies inside one document cannot collide.
  const namespaced = inner.replace(new RegExp(`(url\\(#|id=")(${prefix}\\d{2}-)`, "g"), `$1${theme}-$2`);
  return { viewBox, ariaLabel, inner: namespaced };
}

function buildStaticSvg(series: StaticFigureSeries, Diagram: ComponentType<{ isDark: boolean }>): string {
  const { prefix } = series;
  const dark = splitSvg(renderToStaticMarkup(<Diagram isDark />), prefix, "dark");
  const light = splitSvg(renderToStaticMarkup(<Diagram isDark={false} />), prefix, "light");
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${dark.viewBox}" width="100%" role="img" aria-label="${dark.ariaLabel}">`,
    `  <!-- Generated from ${series.sourceDir} by npm run ${series.generateScript}; do not edit by hand. -->`,
    `  <style>`,
    `    .${prefix}-light { display: none; }`,
    `    @media (prefers-color-scheme: light) {`,
    `      .${prefix}-dark { display: none; }`,
    `      .${prefix}-light { display: inline; }`,
    `    }`,
    `  </style>`,
    `  <g class="${prefix}-dark">${dark.inner}</g>`,
    `  <g class="${prefix}-light">${light.inner}</g>`,
    `</svg>`,
    ``,
  ].join("\n");
}

/** Write the series' fallbacks, or assert that the committed ones match the components. */
export function checkStaticFigureSvgs(series: StaticFigureSeries): void {
  if (series.write) mkdirSync(series.outDir, { recursive: true });
  for (const [name, Diagram] of series.figures) {
    const svg = buildStaticSvg(series, Diagram);
    expect(svg).toContain(`class="${series.prefix}-dark"`);
    expect(svg).toContain(`class="${series.prefix}-light"`);
    expect(svg).toContain("prefers-color-scheme: light");
    // Both renders must carry the shared background so each theme is complete on its own.
    expect(svg).toContain("#12151e");
    expect(svg).toContain("#eff2f8");

    const filePath = `${series.outDir}/${name}.svg`;
    if (series.write) {
      writeFileSync(filePath, svg);
    } else {
      let committed = "";
      try {
        committed = readFileSync(filePath, "utf-8");
      } catch {
        // fall through to the assertion below with the empty string
      }
      expect(committed, `${filePath} is stale or missing — run: npm run ${series.generateScript}`).toBe(svg);
    }
  }
}
