/**
 * ElementInspector — Displays optical properties for a selected glass element.
 * Shows refractive index, Abbe number, focal length, glass type, aspheric
 * coefficients, chromatic data, and role description.
 *
 * Extracted from LensDiagramPanel for separation of concerns.
 */

import type { CSSProperties } from "react";
import type {
  RuntimeLens,
  ElementData,
  ImagePlaneNormal,
  SurfaceData,
  SurfaceInteraction,
  ChromaticChannel,
} from "../../types/optics.js";
import type { Theme } from "../../types/theme.js";
import type { DispersionQuality } from "../../optics/chromatic.js";
import {
  CHROMATIC_CHANNEL_METADATA,
  CHROMATIC_CHANNEL_ORDER,
  chromaticChannelIndexLabel,
} from "../../optics/chromatic.js";
import { getAsphericEntriesForElement } from "./asphericElementUtils.js";
import { withAlpha } from "../../utils/style/styles.js";
import { textRun } from "../../utils/text.js";
import { chromaticChannelWavelengthLabel } from "./chromaticChannelText.js";
import { describeImageSurface } from "./imageSurfaceText.js";
import { msg } from "../../i18n/viewerMsg.js";
import { ENGLISH_CONTENT_LANG } from "../../i18n/pageLocale.js";
import { elementLabelTerm, elementTypeTerm } from "../../i18n/elementTerms.js";
import { displayList } from "../../i18n/lists.js";

interface ElementInspectorProps {
  info: ElementData;
  L: RuntimeLens;
  t: Theme;
  showChromatic: boolean;
  onOpenAsphericCompare?: (eid: number) => void;
}

const INSPECTOR_GRID: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(125px,1fr))",
  gap: "3px 18px",
  fontSize: 10.5,
  lineHeight: 1.8,
};

const DISPERSION_QUALITY_LABEL: Record<DispersionQuality, string> = {
  air: msg("diagram.element.quality.air"),
  sellmeier: msg("diagram.element.quality.sellmeier"),
  lineIndices: msg("diagram.element.quality.lines"),
  abbe: msg("diagram.element.quality.abbe"),
  constant: msg("diagram.dispersion.none"),
};

const INTERACTION_LABEL: Record<SurfaceInteraction["type"], string> = {
  refract: msg("diagram.surface.refract"),
  reflect: msg("diagram.surface.reflect"),
  block: msg("diagram.surface.block"),
};
const MIRROR_LABEL: Record<NonNullable<SurfaceInteraction["mirrorKind"]>, string> = {
  "first-surface": msg("diagram.surface.firstSurface"),
  "second-surface": msg("diagram.surface.secondSurface"),
};
const ACTIVE_SIDE_LABEL: Record<NonNullable<SurfaceInteraction["incidentSide"]>, string> = {
  front: msg("diagram.surface.activeFront"),
  rear: msg("diagram.surface.activeRear"),
  both: msg("diagram.surface.activeBoth"),
};
const INACTIVE_SIDE_LABEL: Record<NonNullable<SurfaceInteraction["inactiveSide"]>, string> = {
  ignore: msg("diagram.surface.inactiveIgnore"),
  block: msg("diagram.surface.inactiveBlock"),
};

function fmtNumber(value: number): string {
  if (Math.abs(value) < 1e-9) return "0";
  return Number(value.toFixed(3)).toString();
}

function fmtMm(value: number): string {
  return `${fmtNumber(value)} mm`;
}

function fmtNormal(normal: ImagePlaneNormal): string {
  return `z=${fmtNumber(normal.z)} y=${fmtNumber(normal.y)}`;
}

function surfaceIndexesForElement(info: ElementData, L: RuntimeLens): number[] {
  if (!L.S) return [];
  const indexes = new Set<number>();
  const span = L.ES?.find(([id]) => id === info.id);
  if (span) {
    for (let idx = span[1]; idx <= span[2]; idx++) {
      if (L.S[idx]) indexes.add(idx);
    }
  }
  L.S.forEach((surface, idx) => {
    if (surface.elemId === info.id) indexes.add(idx);
  });
  return [...indexes].sort((a, b) => a - b);
}

function surfaceSummary(surface: SurfaceData): string | null {
  const interaction = surface.interaction;
  const pieces: string[] = [];
  if (interaction) {
    pieces.push(INTERACTION_LABEL[interaction.type]);
    if (interaction.mirrorKind) pieces.push(MIRROR_LABEL[interaction.mirrorKind]);
    pieces.push(ACTIVE_SIDE_LABEL[interaction.incidentSide ?? "both"]);
    if ((interaction.incidentSide ?? "both") !== "both") {
      pieces.push(INACTIVE_SIDE_LABEL[interaction.inactiveSide ?? "ignore"]);
    }
    if (interaction.normal) pieces.push(msg("diagram.element.normal", { vector: fmtNormal(interaction.normal) }));
  }
  if (surface.innerSd !== undefined)
    pieces.push(msg("diagram.surface.innerRadius", { radius: fmtMm(surface.innerSd) }));
  if (surface.diffractive) {
    const order = surface.diffractive.diffractionOrder;
    pieces.push(
      msg("diagram.surface.diffractive", {
        order: `${order > 0 ? "+" : ""}${order}`,
        wavelength: fmtNumber(surface.diffractive.referenceWavelengthNm),
      }),
    );
  }
  if (pieces.length === 0) return null;
  return displayList(pieces);
}

interface ElementDispersionRow {
  surfaceLabel: string;
  quality: DispersionQuality;
  qualityLabel: string;
  glassName: string | null;
  indices: Record<ChromaticChannel, number>;
}

function elementDispersionRows(info: ElementData, L: RuntimeLens): ElementDispersionRow[] {
  const rows: ElementDispersionRow[] = [];
  for (const idx of surfaceIndexesForElement(info, L)) {
    const entry = L.indexByIdx?.[idx];
    // At a cemented rear interface the transmitted medium belongs to the next element.
    if (!entry || entry.quality === "air" || L.S[idx]?.elemId !== info.id) continue;
    rows.push({
      surfaceLabel: L.S[idx]?.label ?? String(idx + 1),
      quality: entry.quality,
      qualityLabel:
        entry.quality === "lineIndices" && info.ng === undefined
          ? msg("diagram.element.quality.linesEstimated", {
              lines: info.indexReference === "e" ? "C′/e/F′" : `C/${info.indexReference ?? "d"}/F`,
            })
          : entry.quality === "sellmeier" && (entry.glassEntry?.polynomial || entry.glassEntry?.powerSeries)
            ? msg("diagram.element.quality.polynomial")
            : DISPERSION_QUALITY_LABEL[entry.quality],
      glassName: entry.glassEntry?.name ?? null,
      indices: {
        R: entry.fn("R"),
        G: entry.fn("G"),
        B: entry.fn("B"),
        V: entry.fn("V"),
      },
    });
  }
  return rows;
}

export default function ElementInspector({ info, L, t, showChromatic, onOpenAsphericCompare }: ElementInspectorProps) {
  const label = elementLabelTerm(info.label);
  const type = elementTypeTerm(info.type);
  const indexReference = info.indexReference ?? "d";
  const foldedSurfaceRows = surfaceIndexesForElement(info, L)
    .map((idx) => ({ surface: L.S[idx], summary: surfaceSummary(L.S[idx]) }))
    .filter((row): row is { surface: SurfaceData; summary: string } => Boolean(row.summary));
  const imagePlane = L.isFoldedOptics && L.source.opticalPath?.imagePlane ? L.imagePlane : null;
  const dispersionRows = showChromatic ? elementDispersionRows(info, L) : [];
  const cementedCount = info.cemented ? L.elements.filter((element) => element.cemented === info.cemented).length : 0;
  const cementedLabel = (group: string) =>
    cementedCount === 2
      ? msg("diagram.element.doublet", { group })
      : cementedCount === 3
        ? msg("diagram.element.triplet", { group })
        : msg("diagram.element.cemented", { group });

  return (
    <div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 6, flexWrap: "wrap" }}>
        <span
          lang={label.lang}
          style={{
            fontSize: 14,
            fontWeight: 700,
            color: t.title,
            fontFamily: "'DM Sans','Helvetica Neue',sans-serif",
            transition: "color 0.3s",
          }}
        >
          {label.text}
        </span>
        {info.name !== info.label && (
          <span style={{ fontSize: 11, color: t.muted, transition: "color 0.3s" }}>{info.name}</span>
        )}
        {info.apd && (
          <span
            style={{
              fontSize: 8,
              padding: "2px 6px",
              borderRadius: 3,
              background: info.apd === "patent" ? t.apdPatentBg : t.apdInferBg,
              color: info.apd === "patent" ? t.apdPatentText : t.apdInferText,
              letterSpacing: "0.08em",
              fontWeight: 600,
              transition: "all 0.3s",
            }}
          >
            {info.apd === "patent" ? msg("diagram.element.apdPatent") : msg("diagram.element.apdInferred")}
          </span>
        )}
        {info.cemented && (
          <span
            style={{
              fontSize: 8,
              padding: "2px 6px",
              borderRadius: 3,
              background: t.cementBg,
              color: t.cementText,
              letterSpacing: "0.08em",
              transition: "all 0.3s",
            }}
          >
            {cementedLabel(info.cemented)}
          </span>
        )}
        {(() => {
          const asphericEntries = getAsphericEntriesForElement(L, info.id);
          if (asphericEntries.length === 0) return null;
          const count = asphericEntries.length;
          return (
            <>
              <span
                style={{
                  fontSize: 8,
                  padding: "2px 6px",
                  borderRadius: 3,
                  background: withAlpha(t.asphStroke, "22"),
                  color: t.asphLabel,
                  letterSpacing: "0.08em",
                  fontWeight: 600,
                  transition: "all 0.3s",
                }}
              >
                {count === 2 ? msg("diagram.element.asphereTwice") : msg("diagram.element.asphere")}
              </span>
              {onOpenAsphericCompare && (
                <button
                  onClick={() => onOpenAsphericCompare(info.id)}
                  style={{
                    fontSize: 9,
                    padding: 0,
                    background: "transparent",
                    border: "none",
                    color: t.asphLabel,
                    textDecoration: "underline",
                    cursor: "pointer",
                    letterSpacing: "0.04em",
                    transition: "color 0.3s",
                  }}
                >
                  {msg("diagram.element.compare")}
                </button>
              )}
            </>
          );
        })()}
      </div>
      <div lang={type.lang} style={{ fontSize: 10.5, color: t.elemType, marginBottom: 5, transition: "color 0.3s" }}>
        {type.text}
      </div>
      {info.indexReferenceNote && (
        <div lang={ENGLISH_CONTENT_LANG} style={{ fontSize: 10.5, color: t.muted, marginBottom: 5 }}>
          {info.indexReferenceNote}
        </div>
      )}
      <div style={INSPECTOR_GRID}>
        <div>
          <span style={{ color: t.propLabel }}>
            {textRun(info.indexReferenceNote ? msg("diagram.element.sourceIndex") : `n${indexReference}`, " = ")}
          </span>
          <span style={{ color: t.value }}>{info.nd}</span>
        </div>
        <div>
          <span style={{ color: t.propLabel }}>
            {textRun(info.indexReferenceNote ? msg("diagram.element.sourceAbbe") : `ν${indexReference}`, " = ")}
          </span>
          <span style={{ color: t.value }}>{info.vd ?? msg("diagram.element.notSupplied")}</span>
        </div>
        <div>
          <span style={{ color: t.propLabel }}>{msg("diagram.element.focal")}</span>
          <span style={{ color: t.value }}>
            {info.fl === undefined ? "—" : `${info.fl > 0 ? "+" : ""}${Number(info.fl.toFixed(2))} mm`}
          </span>
        </div>
        <div>
          <span style={{ color: t.propLabel }}>{msg("diagram.element.glass")}</span>
          <span lang={ENGLISH_CONTENT_LANG} style={{ color: t.value }}>
            {info.glass}
          </span>
        </div>
        {info.absorptionCoefficientPerMm !== undefined && (
          <div>
            <span style={{ color: t.propLabel }}>{msg("diagram.element.absorption")}</span>
            <span style={{ color: t.value }}>
              {textRun("α = ", fmtNumber(info.absorptionCoefficientPerMm), " mm⁻¹")}
            </span>
          </div>
        )}
        {(() => {
          const entries = getAsphericEntriesForElement(L, info.id);
          if (entries.length === 0) return null;
          return entries.map(({ label, coeffs }) => (
            <div key={label} style={{ gridColumn: "1 / -1" }}>
              <span style={{ color: t.asphLabel, fontSize: 9.5 }}>
                {label === "front" ? msg("diagram.element.asphereFront") : msg("diagram.element.asphereRear")}
              </span>
              <span style={{ color: t.muted, fontSize: 9 }}>
                {`K=${coeffs.K?.toExponential(2) ?? ""}${coeffs.A4 ? ` A4=${coeffs.A4.toExponential(2)}` : ""}${coeffs.A6 ? ` A6=${coeffs.A6.toExponential(2)}` : ""}`}
              </span>
            </div>
          ));
        })()}
      </div>
      {(foldedSurfaceRows.length > 0 || imagePlane) && (
        <div style={{ ...INSPECTOR_GRID, marginTop: 6, paddingTop: 5, borderTop: `1px solid ${t.panelBorder}` }}>
          {foldedSurfaceRows.map(({ surface, summary }) => (
            <div key={surface.label} style={{ gridColumn: "1 / -1" }}>
              <span style={{ color: t.propLabel }}>{textRun(surface.label, ": ")}</span>
              <span style={{ color: t.value }}>{summary}</span>
            </div>
          ))}
          {imagePlane && (
            <div style={{ gridColumn: "1 / -1" }}>
              <span style={{ color: t.propLabel }}>
                {msg("diagram.element.imagePlane", { name: imagePlane.label })}
              </span>
              <span style={{ color: t.value }}>
                {textRun(
                  "z=",
                  fmtMm(imagePlane.z),
                  " y=",
                  fmtMm(imagePlane.y),
                  " ",
                  msg("diagram.element.normal", { vector: fmtNormal(imagePlane.normal) }),
                  L.imageSurface ? `, ${describeImageSurface(L.imageSurface)}` : null,
                )}
              </span>
            </div>
          )}
        </div>
      )}
      {showChromatic && dispersionRows.length > 0 && (
        <div style={{ ...INSPECTOR_GRID, marginTop: 4 }}>
          {dispersionRows.map((row) => (
            <div key={row.surfaceLabel} style={{ display: "contents" }}>
              <div>
                <span style={{ color: t.propLabel }}>
                  {dispersionRows.length > 1
                    ? msg("diagram.element.dispersionAt", { surface: row.surfaceLabel })
                    : msg("diagram.element.dispersion")}
                </span>
                <span style={{ color: t.value }}>
                  {`${row.qualityLabel}${row.glassName ? ` (${row.glassName})` : ""}`}
                </span>
              </div>
              {row.quality !== "constant" && (
                <>
                  <div>
                    <span style={{ color: t.propLabel }}>
                      {textRun(indexReference === "e" ? "nF′−nC′" : "nF−nC", " = ")}
                    </span>
                    <span style={{ color: t.value }}>{(row.indices.B - row.indices.R).toFixed(5)}</span>
                  </div>
                  <div style={{ gridColumn: "1 / -1" }}>
                    {CHROMATIC_CHANNEL_ORDER.map((ch, idx) => {
                      const color =
                        ch === "R" ? t.rayChromR : ch === "G" ? t.rayChromG : ch === "B" ? t.rayChromB : t.rayChromV;
                      const usesNativeELineChannels = indexReference === "e";
                      const indexLabel =
                        usesNativeELineChannels && ch === "G"
                          ? "n\u2091"
                          : chromaticChannelIndexLabel(ch, indexReference);
                      const channelWavelengthLabel = chromaticChannelWavelengthLabel(ch, indexReference);
                      const wavelengthLabel =
                        usesNativeELineChannels && ch === "G"
                          ? msg("diagram.element.mercuryLine", {
                              wavelength: CHROMATIC_CHANNEL_METADATA.G.eLine.wavelengthNm.toFixed(1),
                            })
                          : usesNativeELineChannels && (ch === "R" || ch === "B")
                            ? msg("diagram.element.cadmiumLine", { line: channelWavelengthLabel })
                            : channelWavelengthLabel;
                      return (
                        <span key={ch} style={{ marginLeft: idx === 0 ? 0 : 10, whiteSpace: "nowrap" }}>
                          <span style={{ color: t.propLabel }}>{textRun(indexLabel, " ")}</span>
                          <span style={{ color }} title={wavelengthLabel}>
                            {row.indices[ch].toFixed(5)}
                          </span>
                        </span>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          ))}
          {info.vd && (
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: info.vd >= 55 ? t.chromDispLow : info.vd >= 35 ? t.chromDispMid : t.chromDispHigh,
                  display: "inline-block",
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  color: info.vd >= 55 ? t.chromDispLow : info.vd >= 35 ? t.chromDispMid : t.chromDispHigh,
                }}
              >
                {info.vd >= 55
                  ? msg("diagram.element.lowDispersion")
                  : info.vd >= 35
                    ? msg("diagram.element.normalDispersion")
                    : msg("diagram.element.highDispersion")}
              </span>
            </div>
          )}
        </div>
      )}
      {info.apdNote && (
        <div
          lang={ENGLISH_CONTENT_LANG}
          style={{ fontSize: 9.5, color: t.apdNote, marginTop: 3, transition: "color 0.3s" }}
        >
          {info.apdNote}
        </div>
      )}
      <div
        lang={ENGLISH_CONTENT_LANG}
        style={{
          fontSize: 9.5,
          color: t.role,
          marginTop: 5,
          lineHeight: 1.5,
          transition: "color 0.3s",
        }}
      >
        {info.role}
      </div>
    </div>
  );
}
