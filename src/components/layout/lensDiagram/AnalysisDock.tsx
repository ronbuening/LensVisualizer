/**
 * AnalysisDock — desktop launcher and tab switcher for the analysis drawer.
 *
 * Two rows of analysis buttons with ZOOM spanning both rows at the right.
 * Clicking a button opens the drawer on that tab; clicking the lit button closes
 * it. Each button explains itself in a hover/focus tooltip. The single-lens view
 * renders the dock inside DiagramViewport; comparison view renders one shared
 * dock under both panes (SharedAnalysisDock), and its analysis workspace uses the
 * one-row "strip" as the tab switcher.
 */

import { memo, useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import PortalTooltip from "../../controls/PortalTooltip.js";
import type { AnalysisTab } from "../AnalysisDrawer.js";
import type { AnalysisTabId } from "../../../types/state.js";
import type { Theme } from "../../../types/theme.js";

const TOOLTIP_HOVER_DELAY_MS = 300;

export const ZOOM_DOCK_DESCRIPTION =
  "Magnify and pan the diagram. Scroll or +/− to zoom, drag or arrow keys to pan, Esc to exit.";

interface AnalysisDockProps {
  tabs: readonly AnalysisTab[];
  activeTab: AnalysisTabId;
  drawerOpen: boolean;
  onAnalysisTabChange: (tab: AnalysisTabId) => void;
  onAnalysisDrawerToggle: (open: boolean) => void;
  onZoomPanToggle: (active: boolean) => void;
  t: Theme;
  /** Id of the drawer the tab buttons control (single-lens view). */
  drawerId?: string;
  /**
   * "inline" sits on the diagram background; "shared" is a full-width strip in comparison view; "strip" is one row
   * of tabs without ZOOM, for the comparison analysis workspace where no diagram is on screen.
   */
  variant: "inline" | "shared" | "strip";
  /** Narrowest a strip tab may get; the strip then overflows its (scrolling) parent instead of squeezing its labels. */
  minTabWidth?: number;
}

const AnalysisDock = memo(function AnalysisDock({
  tabs,
  activeTab,
  drawerOpen,
  onAnalysisTabChange,
  onAnalysisDrawerToggle,
  onZoomPanToggle,
  t,
  drawerId,
  variant,
  minTabWidth = 0,
}: AnalysisDockProps) {
  const handleTabClick = (tabId: AnalysisTabId) => {
    if (drawerOpen && tabId === activeTab) {
      onAnalysisDrawerToggle(false);
      return;
    }
    if (tabId !== activeTab) onAnalysisTabChange(tabId);
    if (!drawerOpen) onAnalysisDrawerToggle(true);
  };

  const handleZoomClick = () => {
    if (drawerOpen) onAnalysisDrawerToggle(false);
    onZoomPanToggle(true);
  };

  const strip = variant === "strip";
  // Reserve the final column for ZOOM across both analysis rows.
  const columns = strip ? tabs.length : Math.ceil(tabs.length / 2) + 1;
  const containerStyle: CSSProperties = {
    display: "grid",
    gridTemplateColumns: `repeat(${columns}, minmax(${strip ? minTabWidth : 0}px, 1fr))`,
    gridTemplateRows: strip ? "34px" : "repeat(2, 34px)",
    gap: 6,
    flex: strip ? "1 1 auto" : "0 0 auto",
    minWidth: 0,
    ...(strip
      ? {}
      : variant === "shared"
        ? {
            padding: "8px 12px",
            borderTop: `1px solid ${t.panelDivider}`,
            background: t.headerBgColor,
            backgroundImage: t.headerBgImage,
            transition: "background-color 0.3s, border-color 0.3s",
          }
        : { padding: "8px 10px 15px" }),
  };

  return (
    <div role="group" aria-label="Aberrations & distortions" style={containerStyle}>
      {tabs.map((tab) => {
        const active = drawerOpen && tab.id === activeTab;
        return (
          <DockButton
            key={tab.id}
            description={tab.description}
            active={active}
            pressed={active}
            controls={drawerId}
            onClick={() => handleTabClick(tab.id)}
            t={t}
          >
            {tab.label}
          </DockButton>
        );
      })}
      {strip ? null : (
        <DockButton
          ariaLabel="Enter zoom and pan mode"
          description={ZOOM_DOCK_DESCRIPTION}
          active={false}
          doubleHeight
          onClick={handleZoomClick}
          t={t}
        >
          <span aria-hidden="true" style={{ fontSize: 16 }}>
            {"\uD83D\uDD0D"}
          </span>
          <span>ZOOM</span>
        </DockButton>
      )}
    </div>
  );
});

export default AnalysisDock;

/* ── Dock button with delayed hover tooltip ── */

function DockButton({
  children,
  ariaLabel,
  description,
  active,
  pressed,
  controls,
  doubleHeight = false,
  onClick,
  t,
}: {
  children: ReactNode;
  ariaLabel?: string;
  description: string;
  active: boolean;
  pressed?: boolean;
  controls?: string;
  doubleHeight?: boolean;
  onClick: () => void;
  t: Theme;
}) {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const hoverTimerRef = useRef<number | null>(null);
  /* Pointer presses also focus the button; only keyboard focus should open the tooltip immediately. */
  const pointerFocusRef = useRef(false);
  const descriptionId = useId();
  const [tooltipOpen, setTooltipOpen] = useState(false);

  const clearHoverTimer = () => {
    if (hoverTimerRef.current === null) return;
    window.clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = null;
  };

  const hideTooltip = () => {
    clearHoverTimer();
    setTooltipOpen(false);
  };

  useEffect(
    () => () => {
      if (hoverTimerRef.current !== null) window.clearTimeout(hoverTimerRef.current);
    },
    [],
  );

  const style: CSSProperties = {
    display: "block",
    minWidth: 0,
    height: 34,
    padding: "0 8px",
    lineHeight: "32px",
    borderRadius: 8,
    border: `1px solid ${active ? t.toggleActiveBorder : t.toggleBorder}`,
    boxShadow: active ? `inset 0 -2px 0 ${t.sliderAccent}` : "none",
    background: active ? t.toggleActiveBg : t.toggleBg,
    color: active ? t.toggleActiveText : t.muted,
    fontFamily: "inherit",
    fontSize: 10,
    letterSpacing: "0.08em",
    textAlign: "center",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    cursor: "pointer",
    transition: "all 0.25s",
    ...(doubleHeight
      ? {
          gridColumn: -2,
          gridRow: "1 / span 2",
          height: "auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 7,
          lineHeight: "normal",
        }
      : {}),
  };

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-label={ariaLabel}
        aria-pressed={pressed}
        aria-controls={controls}
        aria-describedby={descriptionId}
        onPointerDown={() => {
          pointerFocusRef.current = true;
        }}
        onClick={() => {
          pointerFocusRef.current = false;
          hideTooltip();
          onClick();
        }}
        onMouseEnter={() => {
          clearHoverTimer();
          hoverTimerRef.current = window.setTimeout(() => setTooltipOpen(true), TOOLTIP_HOVER_DELAY_MS);
        }}
        onMouseLeave={hideTooltip}
        onFocus={() => {
          if (!pointerFocusRef.current) setTooltipOpen(true);
          pointerFocusRef.current = false;
        }}
        onBlur={hideTooltip}
        onKeyDown={(event) => {
          if (event.key === "Escape") hideTooltip();
        }}
        style={style}
      >
        {children}
      </button>
      <span id={descriptionId} hidden>
        {description}
      </span>
      <PortalTooltip
        anchorRef={buttonRef}
        open={tooltipOpen}
        text={description}
        theme={t}
        placement="above"
        align="center"
      />
    </>
  );
}
