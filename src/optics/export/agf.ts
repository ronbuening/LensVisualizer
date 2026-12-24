/**
 * Glass catalog writer — the glasses of a lens as an OpticStudio `.agf` catalog, and how to install it.
 *
 * A `.zmx` model glass is exact at the d line only. With this catalog OpticStudio computes every other line from our own
 * index curve. Syntax and its evidence: agent_docs/architecture/prescription-export.md, "Glass catalog `.agf`".
 */

import { fitSchott } from "./dispersionFit.js";
import { mediumDispersion } from "./exportModel.js";
import type { ExportModel } from "./exportTypes.js";
import { glassTable, type NamedGlass } from "./glassTable.js";
import { asciiText, fileText, num, sourceLines, wrapText } from "./text.js";

/** Longest comment the format allows for a catalog or a glass. */
const COMMENT_WIDTH = 140;
/** Just outside the g and C lines, so that rounding never puts a written wavelength out of range. */
const RANGE_UM = [0.435, 0.657] as const;
const README_WIDTH = 78;

/**
 * Write the distinct glasses of a lens as a catalog. They are the same at all of its positions.
 *
 * @param model - neutral model of the lens at any position
 * @returns `.agf` text, ASCII with CRLF line ends
 */
export function writeGlassCatalog(model: ExportModel): string {
  const comment = asciiText(`Glass of ${model.name}, fitted by Surface & Stop. CC BY-NC 4.0`);
  return fileText([
    `CC ${comment.slice(0, COMMENT_WIDTH)}`,
    ...glassTable(model.surfaces).glasses.flatMap((glass) => catalogEntry(glass, model.wavelengthsNm[0])),
  ]);
}

function catalogEntry(glass: NamedGlass, referenceNm: number): string[] {
  const dispersion = mediumDispersion(glass);
  const coefficients = fitSchott(glass.indexAt, referenceNm);
  return [
    // Formula 1 is Schott. Then a placeholder number, nd, vd, no substitution, "special" status and melt frequency.
    `NM ${glass.name} 1 1 ${num(glass.modelIndices[0])} ${num(dispersion?.vd ?? 0)} 1 3 1`,
    `GC ${asciiText([glass.glass, "density and transmission not modeled"].filter(Boolean).join("; ")).slice(0, COMMENT_WIDTH)}`,
    `ED 0 0 0 ${num(dispersion?.dPgF ?? 0)} 1`,
    `CD ${[...coefficients, 0, 0, 0, 0].map(num).join(" ")}`,
    // No thermal data. The reference temperature is the lens file's own 20 °C.
    "TD 0 0 0 0 0 0 20",
    "OD -1 -1 -1 -1 -1 -1",
    `LD ${RANGE_UM.join(" ")}`,
    ...RANGE_UM.map((um) => `IT ${um} 1 10`),
  ];
}

/**
 * How to use the catalog, for the archive that holds it.
 *
 * @param model - neutral model of the lens at any position
 * @param catalogName - file name of the catalog, with its extension
 * @returns plain text, ASCII with CRLF line ends
 */
export function writeCatalogReadme(model: ExportModel, catalogName: string): string {
  const paragraphs = [
    model.name,
    `1. Copy ${catalogName} into OpticStudio's glass catalog folder. It is named Glasscat; Setup > Project Preferences > Folders shows where it is.`,
    `2. Open a .zmx file from this archive. It names the catalog itself. If OpticStudio was open while you copied the catalog, restart it first.`,
    "The catalog holds this lens's glasses by index, under names such as LV1. The comment on each surface gives the catalog name of the glass where one is known. Each index is the source's at the line it states, and ours at the others.",
    "These files have not been opened in OpticStudio yet.",
    ...sourceLines(model),
  ];
  return fileText(paragraphs.flatMap((text) => [...wrapText(asciiText(text), README_WIDTH), ""]));
}
