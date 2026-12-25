/** Browser-only adapter that captures an MTF figure as SVG markup. */
import type { MtfChartSnapshot } from "./mtfExportImage.js";

/**
 * Snapshot inline chart markup and its legend, including every currently shown reference.
 * @param figure - mounted MTF chart figure
 * @returns chart markup in its native viewBox coordinates
 */
export function snapshotMtfChart(figure: HTMLElement): MtfChartSnapshot {
  const svg = figure.querySelector("svg");
  if (!svg) throw new Error("Chart unavailable");
  const [, , width, height] = (svg.getAttribute("viewBox") ?? "").split(/\s+/).map(Number);
  if (!(width > 0 && height > 0)) throw new Error("Chart unavailable");
  return {
    content: svg.innerHTML,
    width,
    height,
    legend: [...(figure.querySelector("figcaption")?.children ?? [])].map((item) => ({
      text: item.textContent ?? "",
      icon: item.querySelector("svg")?.innerHTML,
    })),
  };
}
