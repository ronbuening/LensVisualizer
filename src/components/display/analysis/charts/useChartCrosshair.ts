/**
 * useChartCrosshair — crosshair state for a chart read at discrete samples.
 *
 * The pointer picks the nearest sample, the arrow keys step through them, and a position reported by another chart
 * is followed while this chart has no crosshair of its own.
 */
import { useState, type KeyboardEvent, type PointerEvent } from "react";
import { nearestSampleIndex, type PlotArea } from "./chartMath.js";

interface ChartCrosshairOptions {
  /** x of every sample in ascending order; null where a sample has no position. */
  samples: ReadonlyArray<number | null | undefined>;
  area: PlotArea;
  /** The pointer's position, from its fraction across the plot, on the scale `position` uses. */
  locate: (fraction: number) => number;
  /** A sample's position on that scale; the sample value itself when omitted. */
  position?: (sample: number) => number;
  /** Position reported by another chart, in this chart's x units. */
  linkedX?: number | null;
  /** Reports this chart's own position, null when the pointer or focus leaves. */
  onChange?: (x: number | null) => void;
}

/**
 * @param options - the chart's samples, plot area and optional link to another chart
 * @returns the sample to read, whether it is this chart's own, and the handlers for the chart's focusable wrapper
 */
export function useChartCrosshair({
  samples,
  area,
  locate,
  position = (sample) => sample,
  linkedX = null,
  onChange,
}: ChartCrosshairOptions) {
  const [own, setOwn] = useState<number | null>(null);
  const setActive = (index: number | null) => {
    if (index === own) return;
    setOwn(index);
    onChange?.(index === null ? null : (samples[index] ?? null));
  };
  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.querySelector("svg")?.getBoundingClientRect();
    if (!rect || !(rect.width > 0)) return;
    const viewX = ((event.clientX - rect.left) * area.width) / rect.width;
    const target = locate((viewX - area.margin.left) / area.plotW);
    let best: number | null = null;
    samples.forEach((sample, i) => {
      if (typeof sample !== "number") return;
      const distance = (value: number) => Math.abs(position(value) - target);
      if (best === null || distance(sample) < distance(samples[best]!)) best = i;
    });
    setActive(best);
  };
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    // Step through samples that have an x position; Escape hides the crosshair.
    const valid = samples.flatMap((x, i) => (typeof x === "number" ? [i] : []));
    const at = own === null ? -1 : valid.indexOf(own);
    const last = valid.length - 1;
    const step = ({ ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 } as Record<string, number>)[event.key];
    if (step !== undefined && last >= 0)
      setActive(valid[at < 0 ? (step > 0 ? 0 : last) : Math.min(last, Math.max(0, at + step))]);
    else if (event.key === "Home" && last >= 0) setActive(valid[0]);
    else if (event.key === "End" && last >= 0) setActive(valid[last]);
    else if (event.key === "Escape" && own !== null) setActive(null);
    else return;
    event.preventDefault();
  };
  const leave = () => setActive(null);
  return {
    active: own ?? (linkedX === null ? null : nearestSampleIndex(samples, linkedX)),
    own,
    handlers: { onPointerMove, onPointerLeave: leave, onKeyDown, onBlur: leave },
  };
}
