/** Self-contained SVG captions wrap the rendered chart without rebuilding its series. */
import type { Theme } from "../../../../types/theme.js";
import { graphemes, textWidth, truncate, wrap, xml, type SvgExport } from "../../../../utils/svgExport.js";
import { MTF_DISCLAIMER, mtfContextBlock, type MtfExportInfo } from "./mtfExportContext.js";

export interface MtfChartSnapshot {
  content: string;
  width: number;
  height: number;
  legend: ReadonlyArray<{ text: string; icon?: string }>;
}

/**
 * Add an explicit theme, font, legend and reproducibility caption to serialized chart contents.
 * @param chart - trusted SVG inner markup and legend from the rendered MTF figure
 * @param info - metadata carried by CSV downloads, and the caption
 * @param theme - resolved active theme tokens, without page CSS dependencies
 * @returns standalone SVG text and logical dimensions for rasterization
 */
export function buildMtfSvg(
  chart: MtfChartSnapshot,
  { context, caption: text }: MtfExportInfo,
  theme: Theme,
): SvgExport {
  const width = 1000;
  const chartHeight = Math.round((chart.height / chart.width) * (width - 32));
  let y = chartHeight + 38;
  const legend = chart.legend
    .map(({ text, icon }) => {
      const lines = wrap(text, 127);
      const markup = `${icon ? `<svg x="16" y="${y - 9}" width="20" height="10" viewBox="0 0 20 10">${icon}</svg>` : ""}${lines.map((line, i) => `<text x="${icon ? 44 : 16}" y="${y + i * 16}">${xml(line)}</text>`).join("")}`;
      y += lines.length * 16;
      return markup;
    })
    .join("");
  y += 16;
  // At 12 px, 128 Latin monospace columns fit inside the chart's 16 px margins.
  const link = truncate(text.link, 128 - textWidth(graphemes(text.date)) - 3);
  const caption = [...text.lines, `${link} · ${text.date}`, MTF_DISCLAIMER]
    .flatMap((line) => wrap(line, 128))
    .map((line) => {
      const markup = `<text x="16" y="${y}">${xml(line)}</text>`;
      y += 17;
      return markup;
    })
    .join("");
  const height = y + 16;
  return {
    width,
    height,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" font-family="'JetBrains Mono','SF Mono','Fira Code',monospace" font-size="12" fill="${xml(theme.value)}" color="${xml(theme.value)}"><title>${xml(text.title)}</title><desc>${xml(mtfContextBlock(context))}</desc><rect width="100%" height="100%" fill="${xml(theme.panelBg)}"/><svg x="16" y="16" width="${width - 32}" height="${chartHeight}" viewBox="0 0 ${chart.width} ${chart.height}">${chart.content}</svg><g fill="${xml(theme.muted)}">${legend}</g><g aria-label="MTF export caption">${caption}</g></svg>`,
  };
}
