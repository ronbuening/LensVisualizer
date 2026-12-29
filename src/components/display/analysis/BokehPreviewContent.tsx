import type { BokehPreviewPair } from "../../hooks/analysisTransport.js";
import type { Theme } from "../../../types/theme.js";
import BokehPreviewGrid from "./BokehPreviewGrid.js";
import { msg } from "../../../i18n/viewerMsg.js";

interface BokehPreviewContentProps {
  pair: BokehPreviewPair;
  t: Theme;
  title?: string;
}

export default function BokehPreviewContent({ pair, t, title = msg("bokeh.title") }: BokehPreviewContentProps) {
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
        {msg("bokeh.intro")}
      </p>
      {source && hasInfinity ? (
        <p style={{ fontSize: 10, color: t.muted, margin: "0 0 12px", lineHeight: 1.5, fontFamily: "inherit" }}>
          {msg("bokeh.ratioNote")}
        </p>
      ) : null}

      {!hasInfinity && (!nearFocus || source) ? (
        <p style={{ fontSize: 11, color: t.muted, textAlign: "center", padding: 20, fontFamily: "inherit" }}>
          {source ? msg("bokeh.noInfinity") : msg("bokeh.noRange")}
        </p>
      ) : null}

      {hasInfinity ? (
        <div style={{ marginBottom: 16 }}>
          <h4 style={{ fontSize: 11, margin: "0 0 6px", color: t.label, fontFamily: "inherit" }}>
            {msg("bokeh.infinitySource")}
          </h4>
          <p style={{ fontSize: 9, color: t.muted, margin: "0 0 4px", fontFamily: "inherit" }}>
            {msg("bokeh.infinityNote")}
          </p>
          <BokehPreviewGrid result={pair.infinity!} t={t} />
        </div>
      ) : null}

      {source === "fixed-focus" ? (
        <p style={{ fontSize: 10, color: t.muted, margin: "0 0 4px", fontFamily: "inherit" }}>
          {msg("bokeh.noCloseFocus")}
        </p>
      ) : nearFocus ? (
        <div>
          <h4 style={{ fontSize: 11, margin: "0 0 6px", color: t.label, fontFamily: "inherit" }}>
            {isFoldedCloseFocus ? msg("bokeh.closeConfiguration") : msg("bokeh.nearSource")}
          </h4>
          <p style={{ fontSize: 9, color: t.muted, margin: "0 0 4px", fontFamily: "inherit" }}>
            {isFoldedCloseFocus ? msg("bokeh.closeNote") : msg("bokeh.nearNote")}
          </p>
          {foldedCloseFocusUnavailable ? (
            <p style={{ fontSize: 10, color: t.muted, margin: "0 0 4px", fontFamily: "inherit" }}>
              {previewPlaneUnreachable ? msg("bokeh.planeUnreachable") : msg("bokeh.noFootprint")}
            </p>
          ) : (
            <BokehPreviewGrid result={nearFocus} t={t} />
          )}
        </div>
      ) : null}
    </>
  );
}
