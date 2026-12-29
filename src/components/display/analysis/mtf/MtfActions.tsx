/**
 * Clipboard and download actions stay available independently of chart results.
 *
 * A row of buttons under the chart, or, in a comparison column's header, one button that opens them all as a menu.
 */
import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type RefObject } from "react";
import type { MtfSweepSample, MtfResult } from "../../../../types/mtf.js";
import type { Theme } from "../../../../types/theme.js";
import { msg } from "../../../../i18n/viewerMsg.js";
import type { MtfChartFrequency, MtfChartView, MtfFrequencyField } from "../../../../utils/state/mtfPreferences.js";
import { mtfCsv } from "./mtfCsv.js";
import type { MtfExportInfo } from "./mtfExportContext.js";
import { mtfSweepCsv, mtfAllSamplesCsv, mtfViewCsv } from "./mtfExportCsv.js";
import { buildMtfSvg } from "./mtfExportImage.js";
import { downloadBlob } from "../../../../utils/downloadBlob.js";
import { svgPngBlob } from "../../../../utils/svgExport.js";
import { snapshotMtfChart } from "./mtfDownload.js";

interface MtfActionsProps {
  result: MtfResult | null;
  sweepSamples?: readonly MtfSweepSample[];
  sweepFields?: readonly number[];
  frequencies: readonly MtfChartFrequency[];
  t: Theme;
  diagnostic?: boolean;
  stale?: boolean;
  /** A blocking warning or unavailable chart prevents data copying and downloads. */
  disabledReason?: string;
  comparison?: MtfResult | null;
  comparisonFNumber?: number;
  diffractionLimit?: boolean;
  getMtfLink?: () => string;
  getExportInfo?: () => MtfExportInfo;
  chartRef?: RefObject<HTMLElement | null>;
  view?: MtfChartView;
  frequencyField?: MtfFrequencyField;
  /** Chart overlays may still be pending while the clipboard table omits their empty arrays. */
  exportComparison?: MtfResult | null;
  /** `menu` folds Copy CSV into the export menu behind one small button, named by `menuLabel`. */
  variant?: "row" | "menu";
  menuLabel?: string;
}

const ACTION_BUTTON = (t: Theme): CSSProperties => ({
  background: "none",
  border: `1px solid ${t.panelBorder}`,
  borderRadius: 4,
  color: t.value,
  cursor: "pointer",
  font: "inherit",
  padding: "2px 8px",
});

interface MtfCopyLinkButtonProps {
  getLink: () => string;
  t: Theme;
  /** Where the outcome is announced; left out, the button says it beside itself. */
  onStatus?: (status: string) => void;
}

/** Copies the address that restores the reader's MTF settings, and says whether the browser allowed it. */
export function MtfCopyLinkButton({ getLink, t, onStatus }: MtfCopyLinkButtonProps) {
  const [status, setStatus] = useState<string | null>(null);
  const report = onStatus ?? setStatus;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(getLink());
      report(msg("mtf.copied"));
    } catch {
      report(msg("mtf.copyFailed"));
    }
  };
  return (
    <>
      <button type="button" onClick={() => void copy()} style={ACTION_BUTTON(t)}>
        {msg("mtf.copyLink")}
      </button>
      {onStatus ? null : <span aria-live="polite">{status}</span>}
    </>
  );
}

export default function MtfActions({
  result,
  sweepSamples = [],
  sweepFields = [],
  frequencies,
  t,
  diagnostic = false,
  stale = false,
  disabledReason,
  comparison = null,
  comparisonFNumber = 8,
  diffractionLimit = false,
  getMtfLink,
  getExportInfo,
  chartRef,
  view = "field",
  frequencyField = "overview",
  exportComparison = comparison,
  variant = "row",
  menuLabel,
}: MtfActionsProps) {
  const asMenu = variant === "menu";
  const dataDisabledReason =
    disabledReason || (stale ? msg("mtf.updating") : !result ? msg("mtf.noResult") : undefined);
  const isSweep = view === "aperture" || view === "zoom";
  const [copyStatus, setCopyStatus] = useState<string | null>(null);
  const [exportOpen, setExportOpen] = useState(false);
  const [exportBusy, setExportBusy] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);
  const menuOpen = exportOpen && !dataDisabledReason && !!getExportInfo;
  const menuId = useId();
  const exportButton = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const openAtEnd = useRef(false);
  useEffect(() => {
    if (!exportOpen) return;
    const items = menu.current?.querySelectorAll<HTMLButtonElement>("button:not(:disabled)");
    items?.[openAtEnd.current ? items.length - 1 : 0]?.focus();
  }, [exportOpen]);
  const menuKeys = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Tab") {
      setExportOpen(false);
      exportButton.current?.focus();
      return;
    }
    if (event.key === "Escape") {
      setExportOpen(false);
      exportButton.current?.focus();
      event.preventDefault();
      return;
    }
    const items = [...(menu.current?.querySelectorAll<HTMLButtonElement>("button:not(:disabled)") ?? [])];
    const current = items.indexOf(document.activeElement as HTMLButtonElement);
    const index =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? items.length - 1
          : event.key === "ArrowDown"
            ? (current + 1) % items.length
            : event.key === "ArrowUp"
              ? (current - 1 + items.length) % items.length
              : null;
    if (index !== null) {
      event.preventDefault();
      items[index]?.focus();
    }
  };
  const exportChart = async (kind: "view" | "all" | "svg" | "png") => {
    if (dataDisabledReason || !result || exportBusy || !getExportInfo) return;
    setExportOpen(false);
    exportButton.current?.focus();
    setExportError(null);
    setExportBusy(true);
    try {
      const info = getExportInfo();
      const { context } = info;
      const options = {
        result,
        context,
        view,
        frequencies,
        frequencyField,
        diagnostic,
        comparison: exportComparison,
        comparisonFNumber,
        diffractionLimit,
        sweepSamples,
        sweepFields,
      };
      const stem = `${context.lens_key.replace(/[^a-zA-Z0-9_-]/g, "-")}-${view === "field" ? "image-height" : view}-${context.generation_date}`;
      if (kind === "view" || kind === "all") {
        const csv = kind === "view" ? mtfViewCsv(options) : mtfAllSamplesCsv(options);
        downloadBlob(
          new Blob([csv], { type: "text/csv;charset=utf-8" }),
          `${stem}-${kind === "all" ? "all-sampled-values" : "this-view"}.csv`,
        );
      } else {
        if (!chartRef?.current) throw new Error("Chart unavailable");
        const image = buildMtfSvg(snapshotMtfChart(chartRef.current), info, t);
        const blob =
          kind === "png" ? await svgPngBlob(image) : new Blob([image.svg], { type: "image/svg+xml;charset=utf-8" });
        downloadBlob(blob, `${stem}.${kind}`);
      }
    } catch {
      setExportError(msg(kind === "png" ? "mtf.exportPngFailed" : "mtf.exportFailed"));
    } finally {
      setExportBusy(false);
    }
  };
  const copy = async () => {
    if (dataDisabledReason || !result) return;
    if (asMenu) {
      setExportOpen(false);
      exportButton.current?.focus();
    }
    try {
      await navigator.clipboard.writeText(
        isSweep
          ? mtfSweepCsv({ sweepSamples, sweepFields, frequencies, diagnostic, diffractionLimit })
          : mtfCsv(result, frequencies, diagnostic, comparison, diffractionLimit, comparisonFNumber),
      );
      setCopyStatus(msg("mtf.copied"));
    } catch {
      setCopyStatus(msg("mtf.copyFailed"));
    }
  };
  const exportDisabled = !!dataDisabledReason || !getExportInfo || exportBusy;
  const menuDisabled = asMenu ? !!dataDisabledReason || exportBusy : exportDisabled;
  const menuItems = [
    ...(asMenu ? ([["copy", msg("mtf.copyCsv")]] as const) : []),
    ["view", msg("mtf.exportView")],
    ["all", msg("mtf.exportAll")],
    ["svg", "SVG"],
    ["png", "PNG"],
  ] as const;
  const exportMenu = (
    <div
      style={{ position: "relative" }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setExportOpen(false);
      }}
    >
      <button
        ref={exportButton}
        type="button"
        aria-label={asMenu ? menuLabel : undefined}
        aria-haspopup="menu"
        aria-expanded={asMenu ? exportOpen && !menuDisabled : menuOpen}
        aria-controls={menuId}
        disabled={menuDisabled}
        title={dataDisabledReason ?? (asMenu ? menuLabel : undefined)}
        onClick={() => {
          openAtEnd.current = false;
          setExportOpen(!exportOpen);
        }}
        onKeyDown={(event) => {
          if (menuDisabled) return;
          if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
          event.preventDefault();
          openAtEnd.current = event.key === "ArrowUp";
          setExportOpen(true);
        }}
        style={ACTION_BUTTON(t)}
      >
        {asMenu ? "⋯" : msg(exportBusy ? "mtf.exporting" : "mtf.export")}
      </button>
      <div
        ref={menu}
        id={menuId}
        hidden={asMenu ? !exportOpen || menuDisabled : !menuOpen}
        role="menu"
        aria-label={msg("mtf.exports")}
        onKeyDown={menuKeys}
        style={{
          position: "absolute",
          /* Under the chart the menu opens upward; in a column header there is only room below. */
          ...(asMenu ? { top: "100%" } : { bottom: "100%" }),
          right: 0,
          zIndex: 2,
          padding: 4,
          minWidth: 210,
          border: `1px solid ${t.panelBorder}`,
          borderRadius: 4,
          background: t.panelBg,
        }}
      >
        {menuItems.map(([kind, label]) => (
          <button
            key={kind}
            type="button"
            role="menuitem"
            tabIndex={-1}
            disabled={
              kind === "copy"
                ? !!dataDisabledReason
                : !!dataDisabledReason || !getExportInfo || ((kind === "svg" || kind === "png") && !chartRef)
            }
            title={dataDisabledReason}
            onClick={() => void (kind === "copy" ? copy() : exportChart(kind))}
            style={{
              display: "block",
              width: "100%",
              textAlign: "left",
              background: "none",
              border: "none",
              borderRadius: 3,
              color: t.value,
              cursor: "pointer",
              font: "inherit",
              padding: "6px 8px",
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
  if (asMenu) {
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 6, color: t.muted, fontSize: 11, fontWeight: 400 }}>
        <span aria-live="polite">{copyStatus}</span>
        {exportError ? <span role="alert">{exportError}</span> : null}
        {exportMenu}
      </div>
    );
  }
  return (
    <div style={{ color: t.muted, fontSize: 11, minWidth: 0 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8, marginTop: 6 }}>
        <button
          type="button"
          disabled={!!dataDisabledReason}
          title={dataDisabledReason}
          onClick={() => void copy()}
          style={ACTION_BUTTON(t)}
        >
          {msg("mtf.copyCsv")}
        </button>
        {getMtfLink ? <MtfCopyLinkButton getLink={getMtfLink} t={t} onStatus={setCopyStatus} /> : null}
        {exportMenu}
        <span aria-live="polite">{copyStatus}</span>
      </div>
      {exportError ? <p role="alert">{exportError}</p> : null}
      {stale ? <p>{msg("mtf.exportStale")}</p> : null}
    </div>
  );
}
