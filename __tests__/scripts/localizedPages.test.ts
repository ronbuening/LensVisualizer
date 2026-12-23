import { describe, expect, it } from "vitest";
import {
  TRANSLATION_IDS,
  allLocalizedRoutes,
  localizedRoutes,
  redirectsWithShellRules,
  shellRules,
} from "../../scripts/localized-pages.mjs";

const ROUTES = ["/", "/lenses", "/lens/example", "/authors", "/authors/someone", "/teleconverters/tc-1"];

describe("translated pages of a build", () => {
  it("prefixes only the routes that have a page in every language", () => {
    expect(localizedRoutes(ROUTES, "ja")).toEqual(["/ja", "/ja/lenses", "/ja/authors", "/ja/teleconverters/tc-1"]);
    expect(allLocalizedRoutes(ROUTES)).toHaveLength(4 * TRANSLATION_IDS.length);
  });

  it("gives a shell rule to every other pattern, and none that could hide a prerendered page", () => {
    const manifestPaths = ["/", "/authors", "/authors/:author", "/articles", "/lens/:slug"];
    expect(shellRules({ manifestPaths, pageTexts: { "/lens/:slug": "viewer" } }, "ja")).toEqual([
      "/ja/authors/:author /ja/app-shell/ 200",
      "/ja/authors/:author/ /ja/app-shell/ 200",
      "/ja/articles /ja/app-shell/ 200",
      "/ja/articles/ /ja/app-shell/ 200",
      "/ja/lens/:slug /ja/viewer-shell/ 200",
      "/ja/lens/:slug/ /ja/viewer-shell/ 200",
    ]);
  });

  it("puts static rules ahead of the existing file, whose first dynamic rule makes every later rule count as one", () => {
    const patterns = { manifestPaths: ["/articles", "/lens/:slug"], pageTexts: { "/lens/:slug": "viewer" } } as const;
    const lines = redirectsWithShellRules("/old /new/ 301\n/compare/* / 200\n", patterns).split("\n");
    const at = (start: string) => lines.findIndex((line) => line.startsWith(start));
    expect(at("/ja/articles ")).toBeLessThan(at("/old "));
    expect(at("/ja/lens/:slug ")).toBeGreaterThan(at("/compare/* "));
  });
});
