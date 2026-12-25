/**
 * A picture of the lens diagram as it stands on screen: the rendered SVG, wrapped with its background and a caption
 * that says which lens and state it shows and where it came from.
 *
 * The diagram is not redrawn. Its markup is copied, so the picture has the rays, overlays, zoom and selection the
 * reader sees, and anything the diagram learns to draw later is in the picture without a change here.
 */

import type { Theme } from "../../../types/theme.js";
import { graphemes, textWidth, truncate, wrap, xml, type SvgExport } from "../../../utils/svgExport.js";

export interface DiagramSnapshot {
  /** Inner markup of the rendered diagram, with its own definitions. */
  content: string;
  /** The part of the diagram's coordinates on screen: its full extent, or the zoomed and panned window. */
  viewBox: readonly [x: number, y: number, width: number, height: number];
}

/** Readable lines under the picture, in the page's language like the diagram's own labels. */
export interface DiagramCaption {
  title: string;
  lines: readonly string[];
  link: string;
  date: string;
}

const WIDTH = 1200;
const MARGIN = 16;
const TITLE_SIZE = 15;
const TEXT_SIZE = 12;
const LINE_HEIGHT = 17;
/* A monospace glyph is 0.6 em wide: columns that fit between the margins at each size. */
const TITLE_COLUMNS = Math.floor((WIDTH - 2 * MARGIN) / (TITLE_SIZE * 0.6));
const TEXT_COLUMNS = Math.floor((WIDTH - 2 * MARGIN) / (TEXT_SIZE * 0.6));

/**
 * Copy the mounted diagram's markup and visible window.
 * @param svg - the diagram's `<svg>` element
 */
export function snapshotDiagram(svg: SVGSVGElement): DiagramSnapshot {
  const box = (svg.getAttribute("viewBox") ?? "")
    .trim()
    .split(/[\s,]+/)
    .map(Number);
  const [x, y, width, height] = box;
  if (box.length !== 4 || !box.every(Number.isFinite) || !(width > 0 && height > 0)) {
    throw new Error("Diagram unavailable");
  }
  return { content: svg.innerHTML, viewBox: [x, y, width, height] };
}

/**
 * Wrap a diagram snapshot as a standalone SVG.
 * @param diagram - trusted markup from the rendered diagram
 * @param caption - lens, state and origin
 * @param theme - resolved active theme, so the picture needs none of the page's styles
 * @returns SVG text and logical dimensions for rasterization
 */
export function buildDiagramSvg(diagram: DiagramSnapshot, caption: DiagramCaption, theme: Theme): SvgExport {
  const [x, y, boxWidth, boxHeight] = diagram.viewBox;
  const innerWidth = WIDTH - 2 * MARGIN;
  const diagramHeight = Math.round((boxHeight / boxWidth) * innerWidth);
  let lineY = MARGIN + diagramHeight + 28;
  const text = (line: string, attributes = "") => {
    const markup = `<text x="${MARGIN}" y="${lineY}"${attributes}>${xml(line)}</text>`;
    lineY += LINE_HEIGHT;
    return markup;
  };
  const title = wrap(caption.title, TITLE_COLUMNS)
    .map((line) => text(line, ` font-size="${TITLE_SIZE}" font-weight="600" fill="${xml(theme.title)}"`))
    .join("");
  lineY += 2;
  const link = truncate(caption.link, TEXT_COLUMNS - textWidth(graphemes(caption.date)) - 3);
  const lines = [...caption.lines, `${link} · ${caption.date}`]
    .flatMap((line) => wrap(line, TEXT_COLUMNS))
    .map((line) => text(line))
    .join("");
  const height = lineY - LINE_HEIGHT + MARGIN + 4;
  return {
    width: WIDTH,
    height,
    svg:
      `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${height}" viewBox="0 0 ${WIDTH} ${height}"` +
      ` font-family="'JetBrains Mono','SF Mono','Fira Code',monospace" font-size="${TEXT_SIZE}">` +
      `<title>${xml(caption.title)}</title>` +
      `<rect width="100%" height="100%" fill="${xml(theme.bg)}"/>` +
      `<svg x="${MARGIN}" y="${MARGIN}" width="${innerWidth}" height="${diagramHeight}"` +
      ` viewBox="${x} ${y} ${boxWidth} ${boxHeight}">${diagram.content}</svg>` +
      `<g fill="${xml(theme.muted)}">${title}${lines}</g></svg>`,
  };
}
