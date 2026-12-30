/**
 * Prescription export — writes a published position of a lens in a file format, or says why the format cannot hold the
 * lens, and writes the table of every published position.
 *
 * The entry points take a lens and one of its own positions, never a prepared state: a file must hold the source's
 * gaps, and a state between stations holds interpolated ones.
 */

import type { RuntimeLens } from "../../types/optics.js";
import { compiledLensFromRuntime } from "../prescription/identity.js";
import { writeCatalogReadme, writeGlassCatalog } from "./agf.js";
import { writeCodeV, codeVHoldsPower } from "./codev.js";
import { writeCsv } from "./csv.js";
import { buildExportModel, indexReferenceLines } from "./exportModel.js";
import { exportPositions } from "./exportPositions.js";
import type {
  ExportedFile,
  ExportFormat,
  ExportModel,
  ExportNote,
  ExportPosition,
  ExportProblem,
  ExportResult,
} from "./exportTypes.js";
import { writeOslo } from "./oslo.js";
import { writeZemax } from "./zemax.js";

const WRITERS: Readonly<Record<ExportFormat, { extension: string; write: (model: ExportModel) => string }>> = {
  zemax: { extension: "zmx", write: (model) => writeZemax(model) },
  codev: { extension: "seq", write: writeCodeV },
  oslo: { extension: "len", write: writeOslo },
};

/**
 * Write one published position of a lens as a lens file.
 *
 * @param L - runtime lens, with a mounted teleconverter as part of it
 * @param position - position from `exportPositions`, or its station indices
 * @param format - lens-file format
 * @param options - `glassCatalog` makes a Zemax file take its glass from the catalog of `exportGlassCatalog`, which has to
 * travel with it; the other formats state every written index themselves and ignore it
 * @returns the file and its notes, or every reason the format cannot hold this lens
 * @throws RangeError when the source does not publish the position
 */
export function exportPrescription(
  L: RuntimeLens,
  position: Pick<ExportPosition, "zoomIndex" | "focusIndex">,
  format: ExportFormat,
  { glassCatalog = false }: { glassCatalog?: boolean } = {},
): ExportResult {
  const problems = exportProblems(L, format);
  if (problems.length) return { ok: false, problems };
  const model = buildExportModel(L, position);
  const { extension, write } = WRITERS[format];
  return {
    ok: true,
    fileName: `${fileStem(L)}-${model.position.name}.${extension}`,
    text: format === "zemax" && glassCatalog ? writeZemax(model, fileStem(L)) : write(model),
    notes: model.notes,
  };
}

/**
 * Write the glass catalog that Zemax files exported with `glassCatalog` need, and how to install it.
 *
 * @param L - runtime lens, with a mounted teleconverter as part of it
 * @returns the `.agf` file, one for all positions of the lens, and a `README.txt`
 * @throws RangeError when the source publishes no position
 */
export function exportGlassCatalog(L: RuntimeLens): readonly [catalog: ExportedFile, readme: ExportedFile] {
  const [position] = exportPositions(L);
  if (!position) throw new RangeError(`${L.source.key} publishes no position`);
  const model = buildExportModel(L, position);
  const fileName = `${fileStem(L)}.agf`;
  return [
    { fileName, text: writeGlassCatalog(model), notes: [] },
    { fileName: "README.txt", text: writeCatalogReadme(model, fileName), notes: [] },
  ];
}

/**
 * Write every published position of a lens as one table. No lens is refused.
 *
 * @param L - runtime lens, with a mounted teleconverter as part of it
 * @returns the `.csv` file and the notes that apply to at least one position
 * @throws RangeError when the source publishes no position, which only a finite-only lens can lack
 */
export function exportPrescriptionTable(L: RuntimeLens): ExportedFile {
  const models = exportPositions(L).map((position) => buildExportModel(L, position, "all"));
  if (!models.length) throw new RangeError(`${L.source.key} publishes no position`);
  // The table states the half field as it is, and holds an air aperture wherever its plane lies.
  const inTable: readonly ExportNote[] = ["movement-not-written", "estimated-object-distance"];
  return {
    fileName: `${fileStem(L)}.csv`,
    text: writeCsv(models),
    notes: inTable.filter((note) => models.some(({ notes }) => notes.includes(note))),
  };
}

/**
 * Every reason a format cannot hold a lens, the same at all of its positions.
 *
 * @param L - runtime lens
 * @param format - lens-file format
 * @returns reason codes; empty when the format holds the lens
 */
export function exportProblems(L: RuntimeLens, format: ExportFormat): ExportProblem[] {
  const lens = compiledLensFromRuntime(L);
  const { surfaces } = lens;
  const problems: ExportProblem[] = [];
  // Central holes and tilted planes belong to mirror systems; no lens format is written for them either.
  if (
    lens.flags.isFoldedOptics ||
    surfaces.some(({ innerSd, profile, interaction }) => innerSd || profile.planeNormal || interaction.normal)
  )
    problems.push("folded-path");
  if (surfaces.some(({ diffractive }) => diffractive)) problems.push("diffractive-surface");
  if (lens.imageSurface) problems.push("curved-image");
  if (indexReferenceLines(lens).length > 1) problems.push("mixed-index-reference");
  if (
    format === "codev" &&
    surfaces.some(({ asphere }) =>
      Object.entries(asphere ?? {}).some(
        ([key, value]) => key !== "K" && value && !codeVHoldsPower(Number(key.slice(1))),
      ),
    )
  )
    problems.push("codev-odd-asphere");
  return problems;
}

/** Lens key, with the converter's when one is mounted: the same host position has other numbers behind it. */
function fileStem({ source, attachedTeleconverter: converter }: RuntimeLens): string {
  return converter ? `${converter.hostKey}-with-${converter.key}` : source.key;
}
