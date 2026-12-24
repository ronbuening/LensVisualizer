/** The words of the export dialog: formats, positions, and what the engine's refusal and note codes mean. */

import type { ExportFormat, ExportNote, ExportPosition, ExportProblem } from "../../../optics/prescriptionExport.js";
import { formatDistanceM } from "../../../optics/optics.js";
import { msg } from "../../../i18n/viewerMsg.js";

/** A choice in the dialog: a lens file for one program, or the table of every position. */
export type ExportChoice = ExportFormat | "csv";

interface ExportFormatText {
  name: string;
  extension: string;
  description: string;
  /** What nobody has confirmed yet, for a program this site has not opened a file in. */
  unchecked: string | null;
}

/** In the order shown. Program and file names stay as they are in every language. */
export const EXPORT_FORMATS: Readonly<Record<ExportChoice, ExportFormatText>> = {
  zemax: {
    name: "Zemax",
    extension: ".zmx",
    description: msg("viewer.export.forZemax"),
    unchecked: msg("viewer.export.unchecked", { program: "OpticStudio" }),
  },
  codev: {
    name: "CODE V",
    extension: ".seq",
    description: msg("viewer.export.forProgram", { program: "CODE V" }),
    unchecked: msg("viewer.export.unchecked", { program: "CODE V" }),
  },
  oslo: {
    name: "OSLO",
    extension: ".len",
    description: msg("viewer.export.forProgram", { program: "OSLO" }),
    unchecked: msg("viewer.export.unchecked", { program: "OSLO" }),
  },
  csv: {
    name: msg("viewer.export.table"),
    extension: ".csv",
    description: msg("viewer.export.forSpreadsheet"),
    unchecked: null,
  },
};

export const EXPORT_CHOICES = Object.keys(EXPORT_FORMATS) as ExportChoice[];

const PROBLEM_TEXT: Readonly<Record<ExportProblem, string>> = {
  "folded-path": msg("viewer.export.noMirrors"),
  "diffractive-surface": msg("viewer.export.noDiffractive"),
  "curved-image": msg("viewer.export.noCurvedImage"),
  "mixed-index-reference": msg("viewer.export.noMixedIndex"),
  "codev-odd-asphere": msg("viewer.export.noOddAsphere"),
};

const NOTE_TEXT: Readonly<Record<ExportNote, string>> = {
  "movement-not-written": msg("viewer.export.noteMovement"),
  "estimated-object-distance": msg("viewer.export.noteDistance"),
  "field-capped-at-89": msg("viewer.export.noteField"),
  "air-aperture-not-written": msg("viewer.export.noteAirAperture"),
};

/** Why a format is refused; the first reason is enough, since any one of them rules the format out. */
export function exportProblemText(problems: readonly ExportProblem[]): string | null {
  return problems.length ? PROBLEM_TEXT[problems[0]] : null;
}

export function exportNoteText(note: ExportNote): string {
  return NOTE_TEXT[note];
}

/** A position as the viewer's sliders word it: "24.8 mm · ∞", or "38 cm" on a prime. */
export function exportPositionLabel({ focalLengthMm, distanceM }: ExportPosition, isZoom: boolean): string {
  const distance = distanceM === null ? "\u221e" : formatDistanceM(distanceM);
  return isZoom ? `${Number(focalLengthMm.toFixed(2))}\u00a0mm · ${distance}` : distance;
}
