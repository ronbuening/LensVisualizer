import type { BokehPreviewPair } from "../../hooks/analysisTransport.js";
import type { Theme } from "../../../types/theme.js";
import BokehPreviewGrid from "./BokehPreviewGrid.js";

interface BokehPreviewContentProps {
  pair: BokehPreviewPair;
  t: Theme;
  title?: string;
}

export default function BokehPreviewContent({ pair, t, title = "Bokeh Preview (Beta)" }: BokehPreviewContentProps) {
  const hasInfinity = pair.infinity !== null;
  const nearFocus = pair.nearFocus;
  const label = nearFocus?.fields[0]?.label;
  const source = typeof label === "object" ? label.source : undefined;
  const isFoldedCloseFocus = source === "distant-at-close-focus";
  const foldedCloseFocusUnavailable = isFoldedCloseFocus && !nearFocus?.fields.some((field) => field.usable);
  const previewPlaneUnreachable = nearFocus?.fields.some(
    ({ brightnessCharacter }) =>
      typeof brightnessCharacter !== "string" && brightnessCharacter.unavailableReason === "preview-plane-unreachable",
  );

  return (
    <>
      <h3 style={{ fontSize: 14, margin: "0 0 4px", color: t.label, fontFamily: "inherit" }}>{title}</h3>
      <p style={{ fontSize: 10, color: t.muted, margin: "0 0 12px", lineHeight: 1.5, fontFamily: "inherit" }}>
        Circularized blur disks show spherical-aberration brightness character at 0%, 25%, 50%, and 75% field height.
        The small inset in each tile shows the surviving pupil footprint, separating mechanical vignetting from the main
        SA readout. Brighter rims indicate edge-bright blur; brighter centers indicate center-bright blur. Rays sample
        positions on the real aperture stop evenly, as in OpticStudio with ray aiming and in CODE V, so behind a front
        group the brightness also carries how the stop maps onto the entrance pupil.
      </p>
      {source && hasInfinity ? (
        <p style={{ fontSize: 10, color: t.muted, margin: "0 0 12px", lineHeight: 1.5, fontFamily: "inherit" }}>
          C/R estimates the center-to-rim brightness ratio. A range shows the spread between two sampling patterns.
        </p>
      ) : null}

      {!hasInfinity && (!nearFocus || source) ? (
        <p style={{ fontSize: 11, color: t.muted, textAlign: "center", padding: 20, fontFamily: "inherit" }}>
          {source
            ? "Infinity preview unavailable for this optical configuration."
            : "Insufficient focus range to compute bokeh preview for this lens."}
        </p>
      ) : null}

      {hasInfinity ? (
        <div style={{ marginBottom: 16 }}>
          <h4 style={{ fontSize: 11, margin: "0 0 6px", color: t.label, fontFamily: "inherit" }}>INFINITY SOURCE</h4>
          <p style={{ fontSize: 9, color: t.muted, margin: "0 0 4px", fontFamily: "inherit" }}>
            Point source at infinity, intercepted at the current focus plane
          </p>
          <BokehPreviewGrid result={pair.infinity!} t={t} />
        </div>
      ) : null}

      {source === "fixed-focus" ? (
        <p style={{ fontSize: 10, color: t.muted, margin: "0 0 4px", fontFamily: "inherit" }}>
          Close-focus travel is not modelled for this lens.
        </p>
      ) : nearFocus ? (
        <div>
          <h4 style={{ fontSize: 11, margin: "0 0 6px", color: t.label, fontFamily: "inherit" }}>
            {isFoldedCloseFocus ? "CLOSE-FOCUS CONFIGURATION" : "NEAR FOCUS SOURCE"}
          </h4>
          <p style={{ fontSize: 9, color: t.muted, margin: "0 0 4px", fontFamily: "inherit" }}>
            {isFoldedCloseFocus
              ? "Distant point source traced through the close-focus optical configuration"
              : "Point source at minimum focus distance, intercepted at the current focus plane"}
          </p>
          {foldedCloseFocusUnavailable ? (
            <p style={{ fontSize: 10, color: t.muted, margin: "0 0 4px", fontFamily: "inherit" }}>
              {previewPlaneUnreachable
                ? "Preview unavailable. The reference rays cannot reach the preview plane after their final optical encounter."
                : "Preview unavailable. No field produced a usable footprint at the preview plane."}
            </p>
          ) : (
            <BokehPreviewGrid result={nearFocus} t={t} />
          )}
        </div>
      ) : null}
    </>
  );
}
