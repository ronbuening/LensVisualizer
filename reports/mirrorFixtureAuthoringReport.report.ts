/**
 * Mirror fixture authoring report.
 *
 * Scans hidden/reference mirror fixtures and emits a markdown checklist for
 * optical-path, mirror, blocker, annular, and image-plane metadata.
 *
 * Runs only via `npm run generate:reports`, never in `npm test`; its job is to emit an authoring report.
 *
 * Preview: `npm run generate:reports -- mirrorFixtureAuthoringReport`
 */
import type { LensDataV2Input } from "../src/types/lensDataV2.js";
import { describe, expect, it } from "vitest";
import { refreshNotice, TRACKED_REPORT_DIR, writeReport } from "./reportOutput.js";
import { canonicalInput, buildLens } from "../src/optics/buildLens.js";
import { foldedHitOrderLabelsForDisplay } from "../src/optics/diagramGeometry.js";
import { computeFieldGeometryAtState } from "../src/optics/fieldGeometry.js";
import { annularStopZone, doLayoutForRuntimeLens as doLayout } from "../src/optics/optics.js";
import { validateCanonicalLens } from "../src/optics/validation.js";
import type { RuntimeLens, SurfaceData } from "../src/types/optics.js";
import { LENS_CATALOG, isDebugLensKey } from "../src/utils/catalog/lensCatalog.js";

const modules = import.meta.glob<{ default: LensDataV2Input }>("../src/lens-data/**/*.data.ts", { eager: true });

const REPORT_DIR = TRACKED_REPORT_DIR;
const REPORT_PATH = `${REPORT_DIR}/mirror-fixtures.generated.md`;

interface FixtureRow {
  key: string;
  name: string;
  filePath: string;
  pathMode: string;
  hitOrder: string[];
  imagePlane: string;
  reflectLabels: string[];
  blockLabels: string[];
  annularLabels: string[];
  secondSurfaceLabels: string[];
  tiltedLabels: string[];
  stopObstruction: string;
  halfField: string;
  validationErrors: string[];
}

function toRepoRelativeLensPath(modulePath: string): string {
  const lensDataIndex = modulePath.indexOf("src/lens-data/");
  return lensDataIndex >= 0 ? modulePath.slice(lensDataIndex) : modulePath.replace(/^(\.\.\/)+/, "");
}

function buildLensFilePathByKey(): Map<string, string> {
  const paths = new Map<string, string>();
  for (const [modulePath, mod] of Object.entries(modules)) {
    if (mod.default?.key) paths.set(mod.default.key, toRepoRelativeLensPath(modulePath));
  }
  return paths;
}

function hasMirrorFixtureMetadata(data: {
  opticalPath?: unknown;
  surfaces: readonly { innerSd?: number; interaction?: import("../src/types/optics.js").SurfaceInteraction }[];
}): boolean {
  return (
    Boolean(data.opticalPath) ||
    data.surfaces.some(
      (surface) =>
        surface.innerSd !== undefined ||
        surface.interaction?.type === "reflect" ||
        surface.interaction?.type === "block" ||
        surface.interaction?.normal !== undefined,
    )
  );
}

function surfaceLabels(L: RuntimeLens, predicate: (surface: SurfaceData) => boolean): string[] {
  return L.S.filter(predicate).map((surface) => surface.label);
}

function formatNumber(value: number): string {
  return Number.isInteger(value) ? value.toFixed(0) : value.toFixed(2);
}

function describeImagePlane(L: RuntimeLens): string {
  const plane = L.imagePlane;
  return `${plane.label}: z=${formatNumber(plane.z)}, y=${formatNumber(plane.y)}, n=(${formatNumber(
    plane.normal.z,
  )}, ${formatNumber(plane.normal.y)})`;
}

/** The stop's open annulus and the height its field reference rays cross it at, when its centre is blocked. */
function describeStopObstruction(L: RuntimeLens): string {
  const zone = annularStopZone(L, L.stopPhysSD);
  if (!zone) return "None";
  return `blocked r=${formatNumber(zone.blockedSemiDiameterMm)}, stop r=${formatNumber(
    zone.stopSemiDiameterMm,
  )}, reference rays at ±${formatNumber(zone.referenceHeightMm)}`;
}

function describeHalfField(L: RuntimeLens): string {
  const halfFieldDeg = computeFieldGeometryAtState(0, 0, L).halfFieldDeg;
  return `${formatNumber(halfFieldDeg)}° (${L.projection.maxTraceFieldDeg === undefined ? "traced" : "declared"})`;
}

function describePathMode(L: RuntimeLens): string {
  if (L.opticalPath.surfaceLabels) return "explicit";
  return L.opticalPath.mode;
}

function formatLabels(labels: readonly string[]): string {
  return labels.length > 0 ? labels.map((label) => `\`${label}\``).join(" -> ") : "None";
}

function escapeTableCell(value: string): string {
  return value.replace(/\|/g, "\\|").replace(/\n/g, "<br>");
}

function fixtureRows(): FixtureRow[] {
  const filePathByKey = buildLensFilePathByKey();
  return Object.entries(LENS_CATALOG)
    .filter(([key, data]) => data.visible === false && isDebugLensKey(key) && hasMirrorFixtureMetadata(data))
    .map(([key, data]) => {
      const validationErrors = validateCanonicalLens(canonicalInput(data));
      const L = buildLens(data);
      const layout = doLayout(0, 0, L);
      const hitOrder = foldedHitOrderLabelsForDisplay({
        L,
        zPos: layout.z,
        focusT: 0,
        zoomT: 0,
        aberrationT: 0,
        currentPhysStopSD: L.stopPhysSD,
        currentEPSD: L.EP.epSD,
      });

      return {
        key,
        name: data.name ?? key,
        filePath: filePathByKey.get(key) ?? `src/lens-data/${key}.data.ts`,
        pathMode: describePathMode(L),
        hitOrder,
        imagePlane: describeImagePlane(L),
        reflectLabels: surfaceLabels(L, (surface) => surface.interaction?.type === "reflect"),
        blockLabels: surfaceLabels(L, (surface) => surface.interaction?.type === "block"),
        annularLabels: surfaceLabels(L, (surface) => surface.innerSd !== undefined),
        secondSurfaceLabels: surfaceLabels(L, (surface) => surface.interaction?.mirrorKind === "second-surface"),
        tiltedLabels: surfaceLabels(L, (surface) => surface.interaction?.normal !== undefined),
        stopObstruction: describeStopObstruction(L),
        halfField: describeHalfField(L),
        validationErrors,
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

function buildReport(rows: FixtureRow[]): string {
  const validationIssueCount = rows.filter((row) => row.validationErrors.length > 0).length;
  const secondSurfaceCount = rows.filter((row) => row.secondSurfaceLabels.length > 0).length;
  const tiltedCount = rows.filter((row) => row.tiltedLabels.length > 0).length;
  const annularCount = rows.filter((row) => row.annularLabels.length > 0).length;

  const lines: string[] = [];
  lines.push("# Mirror Fixture Authoring Report (auto-generated)");
  lines.push("");
  lines.push(
    "Hidden/reference fixtures that exercise mirror, folded-path, annular, blocker, and image-plane metadata.",
  );
  lines.push("");
  lines.push(refreshNotice("npm run generate:reports -- mirrorFixtureAuthoringReport"));
  lines.push("Preview the mirror report set with `npm run generate:mirror-reports`.");
  lines.push("");
  lines.push("## Summary");
  lines.push("");
  lines.push(`- **${rows.length}** hidden/reference fixtures scanned`);
  lines.push(`- **${secondSurfaceCount}** fixtures include second-surface mirror metadata`);
  lines.push(`- **${tiltedCount}** fixtures include tilted meridional plane metadata`);
  lines.push(`- **${annularCount}** fixtures include annular aperture or obstruction metadata`);
  lines.push(`- **${validationIssueCount}** fixtures currently report validation errors`);
  lines.push("");
  lines.push("## Fixture Matrix");
  lines.push("");
  lines.push("| Fixture | Path | Hit order | Image plane | Reflect | Block | Annular | Second surface | Validation |");
  lines.push("|---|---|---|---|---|---|---|---|---|");
  for (const row of rows) {
    const validation = row.validationErrors.length > 0 ? `${row.validationErrors.length} issue(s)` : "OK";
    lines.push(
      `| [${escapeTableCell(row.name)}](../../${row.filePath}) | ${row.pathMode} | ${escapeTableCell(
        formatLabels(row.hitOrder),
      )} | ${escapeTableCell(row.imagePlane)} | ${escapeTableCell(formatLabels(row.reflectLabels))} | ${escapeTableCell(
        formatLabels(row.blockLabels),
      )} | ${escapeTableCell(formatLabels(row.annularLabels))} | ${escapeTableCell(
        formatLabels(row.secondSurfaceLabels),
      )} | ${validation} |`,
    );
  }
  lines.push("");
  lines.push("## Fixture Details");
  lines.push("");
  for (const row of rows) {
    lines.push(`### [${row.name}](../../${row.filePath})`);
    lines.push("");
    lines.push(`- Key: \`${row.key}\``);
    lines.push(`- Path mode: ${row.pathMode}`);
    lines.push(`- Hit order: ${formatLabels(row.hitOrder)}`);
    lines.push(`- Image plane: ${row.imagePlane}`);
    lines.push(`- Reflective surfaces: ${formatLabels(row.reflectLabels)}`);
    lines.push(`- Blocking surfaces: ${formatLabels(row.blockLabels)}`);
    lines.push(`- Annular surfaces: ${formatLabels(row.annularLabels)}`);
    lines.push(`- Second-surface coatings: ${formatLabels(row.secondSurfaceLabels)}`);
    lines.push(`- Tilted planes: ${formatLabels(row.tiltedLabels)}`);
    lines.push(`- Stop obstruction: ${row.stopObstruction}`);
    lines.push(`- Half-field: ${row.halfField}`);
    if (row.validationErrors.length > 0) {
      lines.push("- Validation:");
      for (const error of row.validationErrors) lines.push(`  - ${error}`);
    } else {
      lines.push("- Validation: OK");
    }
    lines.push("");
  }
  return `${lines.join("\n")}\n`;
}

describe("mirror fixture authoring report", () => {
  it("emits a hidden/reference mirror fixture report", () => {
    const rows = fixtureRows();
    const report = buildReport(rows);

    writeReport(REPORT_PATH, report);

    expect(rows.length).toBeGreaterThan(0);
    expect(rows.some((row) => row.key === "reference-mangin-second-surface-mirror")).toBe(true);
    expect(report).toContain("Second-surface coatings");
  });
});
