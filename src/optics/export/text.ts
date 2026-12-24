/**
 * Export text — numbers, ASCII text, line wrapping and the header every exported file opens with.
 *
 * OSLO and FRED refuse Unicode `.zmx` files, so the three lens formats are ASCII. The CSV keeps its accents.
 */

import {
  lensDisplaySubtitle,
  patentExampleSuffix,
  sourceDocumentKind,
} from "../../utils/catalog/lensPatentMetadata.js";
import { SITE_URL, canonicalPagePath } from "../../utils/seo/siteUrls.js";
import { formatFNumber } from "../first-order/format.js";
import type { ExportModel, ExportNote } from "./exportTypes.js";

/** Exported files stop at this field angle: a field of 90° or more has no slope. */
export const MAX_WRITTEN_FIELD_DEG = 89;

/** The fields every lens format lists, as shares of the half field. */
const FIELD_SHARES = [0, 0.7, 1];

/* ── Numbers ── */

/**
 * Write a number as the shortest text that reads back as the same double.
 *
 * @param value - finite number
 * @returns decimal or `E` notation, never a negative zero
 */
export function num(value: number): string {
  return String(value === 0 ? 0 : value).replace("e", "E");
}

/**
 * Write a refractive index to eight decimals.
 *
 * @param index - refractive index
 * @returns fixed-point text
 */
export function indexText(index: number): string {
  return index.toFixed(8);
}

/**
 * Convert nanometres to micrometres without binary noise: 0.5875618, not 0.5875617999999999.
 *
 * @param nm - wavelength in nm
 * @returns micrometres as text
 */
export function micronText(nm: number): string {
  return num(Number((nm / 1000).toFixed(9)));
}

/**
 * Field angles to write.
 *
 * @param model - neutral lens model
 * @returns 0, 0.7 and 1 of the half field in degrees, the half field capped at 89°
 */
export function writtenFieldsDeg(model: ExportModel): number[] {
  const halfField = Math.min(model.halfFieldDeg, MAX_WRITTEN_FIELD_DEG);
  return FIELD_SHARES.map((share) => share * halfField);
}

/* ── Text ── */

/** Characters of catalog names and citations that Unicode decomposition leaves outside ASCII. */
const ASCII_REPLACEMENTS: Readonly<Record<string, string>> = {
  "\u2018": "'",
  "\u2019": "'",
  "\u2032": "'",
  "\u201c": '"',
  "\u201d": '"',
  "\u2044": "/",
  "\u2192": "->",
  "\u2248": "~",
  "\u00d7": "x",
  "\u00b7": "-",
  ß: "ss",
  ø: "o",
  Ø: "O",
  æ: "ae",
  Æ: "AE",
  ł: "l",
  Ł: "L",
  α: "alpha",
  Δ: "delta-",
  θ: "theta-",
  μ: "u",
  ν: "v",
};

/**
 * Reduce text to printable ASCII: accents are dropped, common symbols spelled out, and a run of characters with no
 * equivalent, such as a Japanese name, becomes one `?`.
 *
 * @param text - authored text
 * @returns characters 0x20 to 0x7e only
 */
export function asciiText(text: string): string {
  return (
    text
      // "12¼" must not become "121/4".
      .replace(/(\d)(?=[\u00bc-\u00be\u2150-\u215e])/g, "$1 ")
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[\u2010-\u2015\u2212]/g, "-")
      .replace(/[^\x20-\x7e]/g, (character) => ASCII_REPLACEMENTS[character] ?? "\u0000")
      .replace(/\0(?:[ \0]*\0)?/g, "?")
  );
}

/**
 * Break text at spaces so that no line is longer than `width`, except one unbroken word such as an address.
 *
 * @param text - one paragraph
 * @param width - longest line in characters
 * @returns one or more lines
 */
export function wrapText(text: string, width: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/).filter(Boolean)) {
    if (line && line.length + 1 + word.length > width) {
      lines.push(line);
      line = word;
    } else line = line ? `${line} ${word}` : word;
  }
  return line ? [...lines, line] : lines;
}

/**
 * Join lines with the CRLF line ends all four formats take.
 *
 * @param lines - file lines without line ends
 * @returns file text ending in a line end
 */
export function fileText(lines: readonly string[]): string {
  return `${lines.join("\r\n")}\r\n`;
}

/* ── Header ── */

/** Terms the maintainer chose for exported files. They cover the file, not the values a patent prints. */
const LICENSE_LINE = "CC BY-NC 4.0 https://creativecommons.org/licenses/by-nc/4.0/";

/**
 * Where the numbers come from, that they are not the maker's, and the terms of use: the same for every file of a lens.
 *
 * @param model - neutral lens model
 * @returns English paragraphs, not yet reduced to ASCII or wrapped
 */
export function sourceLines({ state }: ExportModel): string[] {
  const { source, attachedTeleconverter: converter } = state.lens;
  const citation = lensDisplaySubtitle(source);
  const issuer = sourceDocumentKind(source.source) === "maker-document" ? `${source.source.issuer}: ` : "";
  return [
    ...(citation ? [`Source: ${issuer}${citation}`] : []),
    ...(converter
      ? [
          `Teleconverter: ${converter.name}${
            converter.patentNumber ? `, ${converter.patentNumber}${patentExampleSuffix(converter.patentExample)}` : ""
          }`,
        ]
      : []),
    "A model of the published design, not the maker's production data.",
    // Many patents leave the back focus out, and a few printed gaps were changed to hold focus. No field records which.
    "Zoom and focus positions are the source's. Some gaps, often the last one, are calculated or adjusted for focus.",
    LICENSE_LINE,
    `Credit: Surface & Stop, ${SITE_URL}${canonicalPagePath(`/lens/${converter?.hostKey ?? source.key}`)}`,
  ];
}

/**
 * How the file states its glass.
 *
 * @param model - neutral lens model
 * @returns one paragraph; none where elements state different lines
 */
export function glassLines({ primaryLine }: ExportModel): string[] {
  return primaryLine
    ? [`Glass is given by index, stated for the ${primaryLine} line, which is the primary wavelength.`]
    : [];
}

/** That a lens file leaves its movements out. */
export const MOVEMENT_TEXT = "Shift and tilt are not written: the lens is centered.";

/**
 * The header of a lens file, one paragraph per entry: its source and terms, the position written, and what each note
 * means for this file.
 *
 * @param model - neutral lens model
 * @returns English paragraphs, not yet reduced to ASCII or wrapped
 */
export function headerLines(model: ExportModel): string[] {
  const { fNumber, objectDistanceMm } = model.position;
  return [
    ...sourceLines(model),
    `Published position: focal length ${rounded(model.focalLengthMm, 3)} mm, f/${formatFNumber(fNumber)}, ${
      objectDistanceMm === null
        ? "object at infinity"
        : `object ${rounded(objectDistanceMm, 3)} mm before the first surface`
    }`,
    ...glassLines(model),
    ...model.notes.map((note) => noteText(note, model)),
  ];
}

function noteText(note: ExportNote, model: ExportModel): string {
  switch (note) {
    case "movement-not-written":
      return MOVEMENT_TEXT;
    case "estimated-object-distance":
      return "The object distance is the focus slider's, not one the source states.";
    case "field-capped-at-89":
      return `The half field is ${rounded(model.halfFieldDeg, 2)} degrees; the fields written stop at ${MAX_WRITTEN_FIELD_DEG}.`;
    case "air-aperture-not-written":
      return "An extra aperture in an air gap is not written, because its plane falls outside the gap.";
  }
}

function rounded(value: number, decimals: number): string {
  return num(Number(value.toFixed(decimals)));
}
