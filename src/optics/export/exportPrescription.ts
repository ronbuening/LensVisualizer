/**
 * Prescription export — writes one prepared lens state in a file format, or says why the format cannot hold it.
 */

import { writeCodeV, codeVHoldsPower } from "./codev.js";
import { writeCsv } from "./csv.js";
import { buildExportModel, indexReferenceLines } from "./exportModel.js";
import type {
  ExportFormat,
  ExportModel,
  ExportNote,
  ExportProblem,
  ExportRequest,
  ExportResult,
} from "./exportTypes.js";
import { writeOslo } from "./oslo.js";
import { writeZemax } from "./zemax.js";
import type { PreparedGeometry } from "../types.js";

interface FormatWriter {
  extension: Extract<ExportResult, { ok: true }>["extension"];
  write: (model: ExportModel, notes: readonly ExportNote[]) => string;
}

const WRITERS: Readonly<Record<ExportFormat, FormatWriter>> = {
  zemax: { extension: "zmx", write: writeZemax },
  codev: { extension: "seq", write: writeCodeV },
  oslo: { extension: "len", write: writeOslo },
  csv: { extension: "csv", write: writeCsv },
};

/**
 * Write a prepared lens state as a prescription file.
 *
 * @param request - prepared state, current stop radius and f-number, as the viewer shows them
 * @param format - file format
 * @returns the file text and its notes, or every reason the format cannot hold this state
 */
export function exportPrescription(request: ExportRequest, format: ExportFormat): ExportResult {
  const problems = exportProblems(request.state, format);
  if (problems.length) return { ok: false, problems };
  const model = buildExportModel(request);
  // The CSV lists no fields, so nothing in it is capped.
  const notes = format === "csv" ? model.notes.filter((note) => note !== "field-capped-at-89") : model.notes;
  const { extension, write } = WRITERS[format];
  return { ok: true, text: write(model, notes), extension, notes };
}

/** Every reason a format cannot hold a state. A CSV is a table and holds them all. */
function exportProblems(state: PreparedGeometry, format: ExportFormat): ExportProblem[] {
  if (format === "csv") return [];
  const { surfaces, lens } = state;
  const problems: ExportProblem[] = [];
  // Central holes and tilted planes belong to mirror systems; no lens format is written for them either.
  if (
    lens.flags.isFoldedOptics ||
    surfaces.some(({ innerSd, profile, interaction }) => innerSd || profile.planeNormal || interaction.normal)
  )
    problems.push("folded-path");
  if (surfaces.some(({ diffractive }) => diffractive)) problems.push("diffractive-surface");
  if (lens.imageSurface) problems.push("curved-image");
  if (indexReferenceLines(state).length > 1) problems.push("mixed-index-reference");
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
