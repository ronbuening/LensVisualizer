/**
 * What must not load messages, however indirectly: a worker cannot see the page's language, and the English text of the
 * viewer and the relationship maps would slow down every other page.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import { describe, expect, it } from "vitest";

const SRC = fileURLToPath(new URL("../../../src", import.meta.url));

/** The modules a file loads at run time; type-only imports are erased and load nothing. */
function runtimeImports(file: string): string[] {
  const source = ts.createSourceFile(file, readFileSync(file, "utf8"), ts.ScriptTarget.Latest);
  return source.statements.flatMap((statement) => {
    if (!ts.isImportDeclaration(statement) && !ts.isExportDeclaration(statement)) return [];
    const { moduleSpecifier } = statement;
    const typeOnly = ts.isImportDeclaration(statement) ? statement.importClause?.isTypeOnly : statement.isTypeOnly;
    if (typeOnly || !moduleSpecifier || !ts.isStringLiteral(moduleSpecifier) || !moduleSpecifier.text.startsWith("."))
      return [];
    const base = resolve(dirname(file), moduleSpecifier.text);
    return [base.replace(/\.js$/, ".ts"), base.replace(/\.js$/, ".tsx")].filter(existsSync);
  });
}

/** The shortest import chain from a module to another, or null. */
function importChain(from: string, to: string): string[] | null {
  const importer = new Map<string, string | null>([[from, null]]);
  for (const file of importer.keys()) {
    if (file === to) {
      const chain: string[] = [];
      for (let step: string | null = file; step; step = importer.get(step)!) chain.unshift(relative(SRC, step));
      return chain;
    }
    for (const next of runtimeImports(file)) if (!importer.has(next)) importer.set(next, file);
  }
  return null;
}

function workersUnder(directory: string): string[] {
  return readdirSync(join(SRC, directory), { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? workersUnder(path) : path.endsWith(".worker.ts") ? [path] : [];
  });
}

const workers = workersUnder("");

describe("worker imports", () => {
  it.each(workers)("%s reaches no interface messages", (worker) => {
    for (const module of ["msg.ts", "viewerMsg.ts", "mapMsg.ts", "lensTerms.ts"]) {
      expect(importChain(join(SRC, worker), join(SRC, "i18n", module))).toBeNull();
    }
  });

  it("finds both workers, and a chain where there is one", () => {
    expect(workers).toHaveLength(2);
    expect(importChain(join(SRC, "utils/catalog/patentCatalog.ts"), join(SRC, "i18n/msg.ts"))).not.toBeNull();
  });
});

describe("text of the viewer and the maps", () => {
  /** Page files of the route manifest, with the text each names. */
  const manifest = readFileSync(join(SRC, "routes/routeManifest.tsx"), "utf8");
  const routes = [...manifest.matchAll(/import\("\.\.\/pages\/(\w+)\.js"\),?(?:\s*text: "(\w+)")?/g)];
  const pages = routes.map(([, page, text]) => ({ file: `pages/${page}.tsx`, text: text ?? "none" }));
  /* The catalog is loaded beside a viewer page, so it may run before the viewer's translation is there. */
  const others = ["main.tsx", "utils/catalog/lensCatalog.ts"].map((file) => ({ file, text: "none" }));

  it.each([...others, ...pages])("$file loads the text the route manifest names: $text", ({ file, text }) => {
    const loads = (module: string) => importChain(join(SRC, file), join(SRC, "i18n", module)) !== null;
    const loaded = { viewer: loads("viewerMsg.ts"), maps: loads("mapMsg.ts"), catalog: loads("catalogText.ts") };
    expect(loaded).toEqual({ viewer: text === "viewer", maps: text === "maps", catalog: text === "catalog" });
    if (text !== "viewer") expect(loads("elementTerms.ts")).toBe(false);
  });

  it("covers every page", () => {
    const files = readdirSync(join(SRC, "pages")).filter((file) => file.endsWith("Page.tsx"));
    expect(pages.map(({ file }) => file).sort()).toEqual(files.map((file) => `pages/${file}`).sort());
    expect(pages.filter(({ text }) => text !== "none")).toHaveLength(12);
  });
});
