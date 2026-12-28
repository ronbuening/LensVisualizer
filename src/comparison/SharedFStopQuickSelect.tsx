/**
 * SharedFStopQuickSelect — quick-select row for shared comparison f-stops.
 *
 * The aperture slider exposes a continuous log-scale position, but the readout
 * row is easier to use when it also offers the discrete f-stop series implied
 * by the compared lenses' combined stop lists.
 */

import type { CSSProperties } from "react";
import { textRun } from "../utils/text.js";
import { msg } from "../i18n/viewerMsg.js";

interface SharedFStopQuickSelectProps {
  fstopSeriesA: number[];
  fstopSeriesB: number[];
  widerFopen: number;
  sharedMaxFstop: number;
  currentFNumber: number;
  onSelect: (value: number) => void;
}

const QUICK_SELECT_STYLE: CSSProperties = { marginTop: 6, display: "flex", gap: 14, flexWrap: "wrap", fontSize: 9 };

/**
 * Stop label at two decimals without trailing zeros, so f/2 stays "2" and 1.4563… reads "1.46".
 *
 * @param value - f-number of the stop
 * @returns label text without the "f/" prefix
 */
function stopLabel(value: number): string {
  return String(Math.round(value * 100) / 100);
}

export default function SharedFStopQuickSelect({
  fstopSeriesA,
  fstopSeriesB,
  widerFopen,
  sharedMaxFstop,
  currentFNumber,
  onSelect,
}: SharedFStopQuickSelectProps) {
  /* A design's wide-open f-number is unrounded (1.4563…); stops that print alike collapse to the first. */
  const quickStops = [...new Set([...fstopSeriesA, ...fstopSeriesB])]
    .sort((a, b) => a - b)
    .filter((value) => value >= widerFopen - 0.1 && value <= sharedMaxFstop)
    .map((value) => ({ value, label: stopLabel(value) }))
    .filter((stop, index, stops) => index === 0 || stops[index - 1].label !== stop.label);

  return (
    <div style={QUICK_SELECT_STYLE}>
      {quickStops.map(({ value, label }) => (
        <button
          key={label}
          onClick={() => onSelect(value)}
          aria-label={msg("viewer.aperture.set", { value: label })}
          style={{
            background: "none",
            border: "none",
            padding: 0,
            font: "inherit",
            color: "inherit",
            cursor: "pointer",
            opacity: Math.abs(currentFNumber - value) < 0.15 ? 1 : 0.55,
            transition: "opacity 0.15s",
          }}
        >
          {textRun("f/", label)}
        </button>
      ))}
    </div>
  );
}
