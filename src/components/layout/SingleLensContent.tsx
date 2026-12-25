/**
 * SingleLensContent — Desktop/mobile single-lens view layout branching.
 *
 * Handles the three desktop views (diagram-only, analysis-only, side-by-side)
 * and the mobile toggle between diagram and description.
 */

import type { ReactNode } from "react";
import type { RuntimeLens } from "../../types/optics.js";
import LensDiagramPanel from "./LensDiagramPanel.js";
import DescriptionPanel from "./DescriptionPanel.js";
import { ENABLE_ANALYSIS_VIEW } from "../../utils/featureFlags.js";
import type { Theme } from "../../types/theme.js";
import type { DesktopView, MobileView } from "../../types/state.js";

interface SingleLensContentProps {
  theme: Theme;
  isWide: boolean;
  effectiveDesktopView: DesktopView;
  showDesktopToggle: boolean;
  mobileView: MobileView;
  lensKey: string;
  teleconverterKey?: string | null;
  sensorStack?: string | null;
  markdown: string | null | undefined;
  sidePanel?: ReactNode;
  runtimeLens?: RuntimeLens;
  /** Passed to the diagram header; false hides the Flickr search link. */
  showPhotoSearch?: boolean;
  /** False hides the prescription export, for a private draft (the lens builder). */
  showExport?: boolean;
  /** Element to highlight as if hovered, for a side panel that points at elements (the lens builder). */
  highlightElementId?: number | null;
  /** Constant id error reports use in place of `lensKey`, for a private draft (the lens builder). */
  telemetryId?: string;
}

export default function SingleLensContent({
  theme: t,
  isWide,
  effectiveDesktopView,
  mobileView,
  lensKey,
  teleconverterKey = null,
  sensorStack = null,
  markdown,
  sidePanel,
  runtimeLens,
  showPhotoSearch,
  showExport,
  highlightElementId,
  telemetryId,
}: SingleLensContentProps) {
  const resolvedDesktopView = sidePanel ? "both" : ENABLE_ANALYSIS_VIEW ? effectiveDesktopView : "diagram";
  const singleDiagramContent = (
    <LensDiagramPanel
      lensKey={lensKey}
      runtimeLens={runtimeLens}
      teleconverterKey={teleconverterKey}
      sensorStack={sensorStack}
      scaleRatio={null}
      panelId="main"
      compact={false}
      showControls={true}
      sideLayoutEnabled={isWide && resolvedDesktopView === "diagram"}
      fillAvailableHeight={isWide}
      showPhotoSearch={showPhotoSearch}
      showExport={showExport}
      highlightElementId={highlightElementId}
      telemetryId={telemetryId}
    />
  );

  const descriptionContent = sidePanel ?? (
    <div
      style={{
        height: isWide ? "100%" : undefined,
        background: t.descBg,
        overflowY: "auto",
        transition: "background 0.3s",
      }}
    >
      <DescriptionPanel markdown={markdown} theme={t} />
    </div>
  );

  if (isWide) {
    if (resolvedDesktopView === "diagram") {
      return <div style={{ height: "100%", minHeight: 0, overflow: "hidden" }}>{singleDiagramContent}</div>;
    }
    if (resolvedDesktopView === "analysis") {
      return <div style={{ height: "100%", minHeight: 0, overflowY: "auto" }}>{descriptionContent}</div>;
    }
    /* Both — side-by-side */
    return (
      <div style={{ display: "flex", height: "100%", minHeight: 0, overflow: "hidden" }}>
        <div style={{ flex: "0 0 65%", minWidth: 0, minHeight: 0, overflow: "hidden" }}>{singleDiagramContent}</div>
        <div
          style={{
            flex: "0 0 35%",
            minHeight: 0,
            minWidth: 0,
            borderLeft: `1px solid ${t.descBorder}`,
            overflowY: "auto",
          }}
        >
          {descriptionContent}
        </div>
      </div>
    );
  }

  if (sidePanel)
    return (
      <div>
        {singleDiagramContent}
        {sidePanel}
      </div>
    );

  /* Mobile: toggle between views */
  if (!ENABLE_ANALYSIS_VIEW || mobileView === "diagram") {
    return singleDiagramContent;
  }
  return descriptionContent;
}
