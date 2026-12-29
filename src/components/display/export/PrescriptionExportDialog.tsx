/**
 * PrescriptionExportDialog — choose a published position and a file format, then download or copy the prescription.
 *
 * A centred dialog on a wide screen and a bottom sheet on a narrow one, with the same content. Formats that cannot hold
 * the lens stay in the list, disabled, with the reason. The first group downloads a picture of the diagram as it stands
 * on screen; it has its own buttons, because the position and format chosen below do not apply to it.
 */

import { Fragment, useId, useState, type CSSProperties, type KeyboardEvent } from "react";
import OverlayModal from "../../layout/OverlayModal.js";
import { ENGLISH_CONTENT_LANG } from "../../../i18n/pageLocale.js";
import { msg, splitMsg } from "../../../i18n/viewerMsg.js";
import type { ExportNote } from "../../../optics/prescriptionExport.js";
import type { RuntimeLens } from "../../../types/optics.js";
import type { Theme } from "../../../types/theme.js";
import { lensDisplaySubtitle } from "../../../utils/catalog/lensPatentMetadata.js";
import { downloadBlob } from "../../../utils/downloadBlob.js";
import { SITE_NAME } from "../../../utils/catalog/lensMetadata.js";
import { svgPngBlob } from "../../../utils/svgExport.js";
import { buildDiagramSvg, snapshotDiagram } from "./diagramImage.js";
import {
  EXPORT_CHOICES,
  EXPORT_FORMATS,
  exportNoteText,
  exportPositionLabel,
  exportProblemText,
} from "./exportText.js";
import usePrescriptionExport, { downloadExtension } from "./usePrescriptionExport.js";

const LICENSE_URL = "https://creativecommons.org/licenses/by-nc/4.0/";

interface PrescriptionExportDialogProps {
  /** The source's own system, with a mounted teleconverter but no sensor glass the reader added. */
  L: RuntimeLens;
  /** Whether the lens on screen has sensor glass that `L` leaves out. */
  sensorGlassLeftOut?: boolean;
  theme: Theme;
  isWide: boolean;
  /** Slider positions when the dialog opened; they only pick which published position is chosen first. */
  zoomT: number;
  focusT: number;
  /** The diagram on screen and what its caption says. Left out, the dialog offers no picture. */
  diagramPicture?: DiagramPicture;
  onClose: () => void;
}

export interface DiagramPicture {
  /** The mounted diagram, or null while it is not drawn. */
  find: () => SVGSVGElement | null;
  title: string;
  /** Source and state lines under the title. */
  lines: readonly string[];
  /** File name without its extension. */
  fileStem: string;
}

export default function PrescriptionExportDialog({
  L,
  sensorGlassLeftOut = false,
  theme: t,
  isWide,
  zoomT,
  focusT,
  diagramPicture,
  onClose,
}: PrescriptionExportDialogProps) {
  const {
    status,
    positions,
    positionIndex,
    setPositionIndex,
    allPositions,
    setAllPositions,
    choice,
    setChoice,
    glassCatalog,
    setGlassCatalog,
    problems,
    files,
    download,
  } = usePrescriptionExport(L, zoomT, focusT);
  const [message, setMessage] = useState<string | null>(null);
  const group = useId();
  const ready = status === "ready";
  const table = choice === "csv";
  const notes = [...new Set<ExportNote>(files.flatMap((file) => file.notes))];
  const source = lensDisplaySubtitle(L.source);
  const statusText =
    status === "failed" ? msg("viewer.export.failed") : status === "loading" ? msg("viewer.export.loading") : message;
  const [licenseBefore, licenseAfter] = splitMsg("viewer.export.license", "license", {});

  /* The drawer behind the dialog, and the diagram's zoom mode, also close on Escape: keep the key here. */
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || event.nativeEvent.isComposing) return;
    event.stopPropagation();
    event.preventDefault();
    onClose();
  };
  const save = () => {
    try {
      const file = download();
      if (file) downloadBlob(file.blob, file.fileName);
      setMessage(null);
    } catch {
      setMessage(msg("mtf.exportFailed"));
    }
  };
  const savePicture = async (kind: "svg" | "png") => {
    const svg = diagramPicture?.find();
    if (!diagramPicture || !svg) {
      setMessage(msg("viewer.export.pictureUnavailable"));
      return;
    }
    try {
      const date = new Date().toISOString().slice(0, 10);
      const image = buildDiagramSvg(
        snapshotDiagram(svg),
        {
          title: diagramPicture.title,
          lines: diagramPicture.lines,
          link: `${SITE_NAME} · ${window.location.href}`,
          date,
        },
        t,
      );
      const blob =
        kind === "png" ? await svgPngBlob(image) : new Blob([image.svg], { type: "image/svg+xml;charset=utf-8" });
      downloadBlob(blob, `${diagramPicture.fileStem}-diagram-${date}.${kind}`);
      setMessage(null);
    } catch {
      setMessage(msg(kind === "png" ? "mtf.exportPngFailed" : "mtf.exportFailed"));
    }
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(files[0].text);
      setMessage(msg("mtf.copied"));
    } catch {
      setMessage(msg("mtf.copyFailed"));
    }
  };

  const small: CSSProperties = { color: t.muted, fontSize: 11, lineHeight: 1.45, margin: 0 };
  const groupStyle: CSSProperties = { border: "none", margin: "14px 0 0", padding: 0, minWidth: 0 };
  const legend: CSSProperties = { color: t.label, fontSize: 10, letterSpacing: "0.1em", padding: 0, marginBottom: 6 };
  const row = (selected: boolean, disabled = false): CSSProperties => ({
    display: "flex",
    alignItems: "center",
    gap: 10,
    boxSizing: "border-box",
    minHeight: isWide ? 32 : 44,
    padding: isWide ? "5px 10px" : "8px 12px",
    marginBottom: 5,
    border: `1px solid ${selected ? t.toggleActiveBorder : t.toggleBorder}`,
    borderRadius: 6,
    background: selected ? t.toggleActiveBg : t.toggleBg,
    color: t.value,
    cursor: disabled ? "default" : "pointer",
    fontSize: 12.5,
  });
  const radio: CSSProperties = { accentColor: t.sliderAccent, flex: "0 0 auto", margin: 0 };
  const button = (primary: boolean): CSSProperties => ({
    boxSizing: "border-box",
    minHeight: isWide ? 32 : 44,
    flex: isWide ? undefined : primary ? "1 1 auto" : "0 1 auto",
    padding: "5px 16px",
    border: `1px solid ${primary ? t.descLinkColor : t.toggleBorder}`,
    borderRadius: 6,
    background: primary ? t.descLinkColor : t.toggleBg,
    color: primary ? t.descBg : t.value,
    cursor: ready ? "pointer" : "default",
    opacity: ready ? 1 : 0.5,
    fontFamily: "inherit",
    fontSize: 12.5,
    fontWeight: primary ? 600 : 400,
  });

  return (
    <div onKeyDown={onKeyDown}>
      <OverlayModal
        onClose={onClose}
        theme={t}
        maxWidth={480}
        placement={isWide ? "center" : "bottom"}
        ariaLabel={msg("viewer.export.title")}
      >
        <div style={{ padding: isWide ? "18px 22px 12px" : "16px 16px 10px" }} aria-busy={status === "loading"}>
          <h2 style={{ color: t.title, fontSize: 15, lineHeight: 1.3, margin: 0 }}>{msg("viewer.export.title")}</h2>
          <p style={{ ...small, marginTop: 2 }}>{L.source.name}</p>

          {diagramPicture ? (
            <fieldset style={groupStyle}>
              <legend style={legend}>{msg("viewer.export.picture")}</legend>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
                {(["svg", "png"] as const).map((kind) => (
                  <button
                    key={kind}
                    type="button"
                    onClick={() => void savePicture(kind)}
                    style={{ ...button(false), cursor: "pointer", opacity: 1 }}
                  >
                    {msg("viewer.export.download", { extension: `.${kind}` })}
                  </button>
                ))}
              </div>
              <p style={{ ...small, marginTop: 6 }}>{msg("viewer.export.pictureHelp")}</p>
            </fieldset>
          ) : null}

          <fieldset style={{ ...groupStyle, opacity: table ? 0.5 : 1 }} disabled={!ready || table}>
            <legend style={legend}>{msg("viewer.export.position")}</legend>
            {positions.length === 0 ? null : positions.length === 1 ? (
              <p style={{ ...small, color: t.value, fontSize: 12.5 }}>
                {msg("viewer.export.onlyPosition", { position: exportPositionLabel(positions[0], L.isZoom) })}
              </p>
            ) : (
              <>
                <div style={{ ...row(!allPositions, table), flexWrap: "wrap", rowGap: 4 }}>
                  <label
                    style={{ display: "flex", alignItems: "center", gap: 10, flex: "1 1 auto", cursor: "inherit" }}
                  >
                    <input
                      type="radio"
                      name={`${group}-position`}
                      checked={!allPositions}
                      onChange={() => setAllPositions(false)}
                      style={radio}
                    />
                    {msg("viewer.export.onePosition")}
                  </label>
                  <select
                    aria-label={msg("viewer.export.choosePosition")}
                    value={positionIndex}
                    onChange={(event) => {
                      setPositionIndex(Number(event.target.value));
                      setAllPositions(false);
                    }}
                    style={{
                      background: t.selectorBg,
                      color: t.selectorText,
                      border: `1px solid ${t.selectorBorder}`,
                      borderRadius: 4,
                      fontFamily: "inherit",
                      /* iOS zooms the page into a control with smaller text. */
                      fontSize: isWide ? 12.5 : 16,
                      padding: "3px 6px",
                      marginLeft: "auto",
                      maxWidth: "100%",
                    }}
                  >
                    {positions.map((position, index) => (
                      <option key={position.name} value={index}>
                        {exportPositionLabel(position, L.isZoom)}
                      </option>
                    ))}
                  </select>
                </div>
                <label style={row(allPositions, table)}>
                  <input
                    type="radio"
                    name={`${group}-position`}
                    checked={allPositions}
                    onChange={() => setAllPositions(true)}
                    style={radio}
                  />
                  <span style={{ flex: "1 1 auto" }}>
                    {msg("viewer.export.allPositions", { count: positions.length })}
                  </span>
                  <span style={{ color: t.muted, fontSize: 11 }}>.zip</span>
                </label>
              </>
            )}
            <p style={small}>{msg("viewer.export.positionHelp")}</p>
          </fieldset>

          <fieldset style={groupStyle} disabled={!ready}>
            <legend style={legend}>{msg("viewer.export.format")}</legend>
            {EXPORT_CHOICES.map((option) => {
              const { name, extension, description, unchecked } = EXPORT_FORMATS[option];
              const refusal = exportProblemText(problems[option]);
              return (
                <Fragment key={option}>
                  <label style={row(choice === option, refusal !== null)}>
                    <input
                      type="radio"
                      name={`${group}-format`}
                      checked={choice === option}
                      disabled={refusal !== null}
                      onChange={() => {
                        setChoice(option);
                        setMessage(null);
                      }}
                      style={radio}
                    />
                    <span style={{ minWidth: 0 }}>
                      <span style={{ opacity: refusal ? 0.55 : 1 }}>
                        <span>{name}</span> <span style={{ color: t.muted }}>{extension}</span>
                      </span>
                      <span style={{ ...small, display: "block" }}>
                        {refusal ?? [description, unchecked].filter(Boolean).join(" · ")}
                      </span>
                    </span>
                  </label>
                  {option === "zemax" && !refusal ? (
                    <label
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        minHeight: isWide ? undefined : 44,
                        margin: "0 0 8px 24px",
                        color: t.value,
                        cursor: "pointer",
                        fontSize: 12.5,
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={glassCatalog}
                        onChange={(event) => {
                          setGlassCatalog(event.target.checked);
                          if (event.target.checked) setChoice("zemax");
                          setMessage(null);
                        }}
                        style={radio}
                      />
                      <span style={{ minWidth: 0 }}>
                        <span>{msg("viewer.export.glassCatalog")}</span>
                        <span style={{ ...small, display: "block" }}>{msg("viewer.export.glassCatalogHelp")}</span>
                      </span>
                    </label>
                  ) : null}
                </Fragment>
              );
            })}
          </fieldset>

          <div style={{ marginTop: 10, display: "grid", gap: 6 }}>
            {sensorGlassLeftOut ? (
              <p style={{ ...small, color: t.body }}>{msg("viewer.export.noteSensorGlass")}</p>
            ) : null}
            {notes.map((note) => (
              <p key={note} style={{ ...small, color: t.body }}>
                {exportNoteText(note)}
              </p>
            ))}
            {source ? (
              <p style={small}>
                {msg("viewer.export.source")} <span lang={ENGLISH_CONTENT_LANG}>{source}</span>
              </p>
            ) : null}
            <p style={small}>{msg("viewer.export.model")}</p>
            <p style={small}>
              {licenseBefore ? <span>{licenseBefore}</span> : null}
              <a
                href={LICENSE_URL}
                target="_blank"
                rel="noopener noreferrer license"
                style={{ color: t.descLinkColor }}
              >
                CC BY-NC 4.0
              </a>
              {licenseAfter ? <span>{licenseAfter}</span> : null}
            </p>
          </div>
        </div>

        {/* Always in reach, however much text a short screen has to scroll. */}
        <div
          style={{
            position: "sticky",
            bottom: 0,
            padding: isWide ? "10px 22px 14px" : "10px 16px calc(10px + env(safe-area-inset-bottom, 0px))",
            background: t.descBg,
            borderTop: `1px solid ${t.descBorder}`,
          }}
        >
          <p role="status" style={{ ...small, marginBottom: statusText ? 8 : 0 }}>
            {statusText}
          </p>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
            {files.length > 1 ? null : (
              <button type="button" disabled={!ready} onClick={() => void copy()} style={button(false)}>
                {msg("viewer.export.copy")}
              </button>
            )}
            <button type="button" disabled={!ready} onClick={save} style={button(true)}>
              {msg("viewer.export.download", {
                extension: downloadExtension(files) || EXPORT_FORMATS[choice].extension,
              })}
            </button>
          </div>
        </div>
      </OverlayModal>
    </div>
  );
}
