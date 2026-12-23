/**
 * What must not load messages, however indirectly: a worker cannot see the page's language, and the viewer's English
 * text would slow down every other page.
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
    for (const module of ["msg.ts", "viewerMsg.ts", "lensTerms.ts"]) {
      expect(importChain(join(SRC, worker), join(SRC, "i18n", module))).toBeNull();
    }
  });

  it("finds both workers, and a chain where there is one", () => {
    expect(workers).toHaveLength(2);
    expect(importChain(join(SRC, "utils/catalog/patentCatalog.ts"), join(SRC, "i18n/msg.ts"))).not.toBeNull();
  });
});

describe("viewer text", () => {
  const chainFrom = (file: string) => importChain(join(SRC, file), join(SRC, "i18n/viewerMsg.ts"));
  /** Page files of the route manifest, by whether the manifest marks them as containing the viewer. */
  const manifest = readFileSync(join(SRC, "routes/routeManifest.tsx"), "utf8");
  const routes = [...manifest.matchAll(/import\("\.\.\/pages\/(\w+)\.js"\),?(\s*viewer: true)?/g)];
  const pagesWhere = (viewer: boolean) =>
    routes.filter((route) => !!route[2] === viewer).map((route) => `pages/${route[1]}.tsx`);

  /* The catalog is loaded beside a viewer page, so it may run before the viewer's translation is there. */
  it.each(["main.tsx", "utils/catalog/lensCatalog.ts", ...pagesWhere(false)])("does not load with %s", (file) => {
    expect(chainFrom(file)).toBeNull();
    expect(importChain(join(SRC, file), join(SRC, "i18n/elementTerms.ts"))).toBeNull();
  });

  it.each(pagesWhere(true))("is loaded ahead of %s, which the route manifest marks as a viewer page", (file) => {
    expect(chainFrom(file)).not.toBeNull();
  });

  it("covers every page", () => {
    const pages = readdirSync(join(SRC, "pages")).filter((file) => file.endsWith("Page.tsx"));
    expect(routes.map((route) => `${route[1]}.tsx`).sort()).toEqual(pages.sort());
    expect(pagesWhere(true)).toHaveLength(3);
  });
});
