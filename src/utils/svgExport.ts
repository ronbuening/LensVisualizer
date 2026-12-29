/**
 * Standalone SVG pictures made in the page: text that is safe in XML and fitted to a width in monospace columns, and
 * the PNG of a finished SVG. A caption is drawn as `<text>` lines, which SVG neither wraps nor measures before it is
 * rendered, so widths are counted in columns of the picture's monospace font.
 */

/** SVG text with the logical size it was laid out for. */
export interface SvgExport {
  svg: string;
  width: number;
  height: number;
}

function xmlSafeText(text: string): string {
  // XML 1.0 excludes unpaired surrogates, most controls and U+FFFE/U+FFFF.
  return Array.from(text, (character) => {
    const point = character.codePointAt(0)!;
    return point === 0x9 ||
      point === 0xa ||
      point === 0xd ||
      (point >= 0x20 && point <= 0xd7ff) ||
      (point >= 0xe000 && point <= 0xfffd) ||
      point >= 0x10000
      ? character
      : "�";
  }).join("");
}

/** Escape text for an SVG text node or a double-quoted attribute. */
export function xml(text: string): string {
  return xmlSafeText(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function fallbackGraphemes(text: string): string[] {
  const clusters: string[] = [];
  let joinNext = false;
  let regionalIndicators = 0;
  for (const point of Array.from(text)) {
    const regional = /\p{Regional_Indicator}/u.test(point);
    // Marks include both BMP and supplementary variation selectors.
    if (
      clusters.length > 0 &&
      (joinNext || /\p{M}|\p{Emoji_Modifier}|\u200d/u.test(point) || (regional && regionalIndicators % 2 === 1))
    ) {
      clusters[clusters.length - 1] += point;
    } else {
      clusters.push(point);
    }
    joinNext = point === "\u200d";
    regionalIndicators = regional ? regionalIndicators + 1 : 0;
  }
  return clusters;
}

export function graphemes(text: string): string[] {
  const safe = xmlSafeText(text);
  return typeof Intl.Segmenter === "function"
    ? Array.from(new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(safe), ({ segment }) => segment)
    : fallbackGraphemes(safe);
}

function graphemeWidth(grapheme: string): number {
  // Approximate monospace columns: East Asian wide glyphs and emoji occupy two.
  // A joined emoji or accented letter occupies the width of one grapheme.
  const point = grapheme.codePointAt(0)!;
  return /\p{Extended_Pictographic}|\p{Regional_Indicator}|\u20e3/u.test(grapheme) ||
    (point >= 0x1100 && point <= 0x115f) ||
    (point >= 0x2329 && point <= 0x232a) ||
    (point >= 0x2e80 && point <= 0xa4cf) ||
    (point >= 0xac00 && point <= 0xd7a3) ||
    (point >= 0xf900 && point <= 0xfaff) ||
    (point >= 0xfe10 && point <= 0xfe6f) ||
    (point >= 0xff01 && point <= 0xff60) ||
    (point >= 0xffe0 && point <= 0xffe6) ||
    (point >= 0x20000 && point <= 0x3fffd)
    ? 2
    : 1;
}

/** Monospace columns the graphemes occupy. */
export function textWidth(segments: string[]): number {
  return segments.reduce((width, segment) => width + graphemeWidth(segment), 0);
}

function prefixEnd(segments: string[], width: number, start = 0): number {
  let end = start;
  let used = 0;
  while (end < segments.length && used + graphemeWidth(segments[end]) <= width) {
    used += graphemeWidth(segments[end]);
    end++;
  }
  return end;
}

/** Cut to `width` columns, ending in an ellipsis when anything was cut. */
export function truncate(text: string, width: number): string {
  const segments = graphemes(text);
  return prefixEnd(segments, width) === segments.length
    ? segments.join("")
    : `${segments.slice(0, prefixEnd(segments, width - 1)).join("")}…`;
}

/** Break at a space past `minLineWidth` columns, or at the column limit. Use zero to prefer whole words. */
export function wrap(text: string, width: number, minLineWidth = width / 2): string[] {
  const segments = graphemes(xmlSafeText(text).replace(/\s+/g, " "));
  const lines: string[] = [];
  let start = 0;
  let end = prefixEnd(segments, width, start);
  while (end < segments.length) {
    const space = segments.lastIndexOf(" ", end);
    if (space > start && textWidth(segments.slice(start, space)) > minLineWidth) end = space;
    lines.push(segments.slice(start, end).join(""));
    start = end;
    while (segments[start] === " ") start++;
    end = prefixEnd(segments, width, start);
  }
  return [...lines, segments.slice(start).join("")];
}

/**
 * Rasterize a standalone SVG at twice its logical resolution.
 * @param image - SVG text and logical dimensions
 * @returns PNG Blob, rejecting unsupported image/canvas/encoding paths for the UI to disclose
 */
export async function svgPngBlob(image: SvgExport): Promise<Blob> {
  const url = URL.createObjectURL(new Blob([image.svg], { type: "image/svg+xml;charset=utf-8" }));
  try {
    const bitmap = new Image();
    await new Promise<void>((resolve, reject) => {
      bitmap.onload = () => resolve();
      bitmap.onerror = () => reject(new Error("SVG could not be loaded"));
      bitmap.src = url;
    });
    const canvas = document.createElement("canvas");
    canvas.width = image.width * 2;
    canvas.height = image.height * 2;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Canvas unavailable");
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("PNG encoding unavailable"))), "image/png");
    });
  } finally {
    URL.revokeObjectURL(url);
  }
}
