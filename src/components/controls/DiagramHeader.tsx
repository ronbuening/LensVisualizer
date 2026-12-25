/**
 * DiagramHeader — Header section for the lens diagram panel.
 *
 * Displays the lens title, subtitle, specs, per-panel compact readouts,
 * theme controls (HC/dark toggles), and ray toggles (on-axis, off-axis,
 * ray mode, chromatic + R/G/B channels).
 *
 * Extracted from LensDiagramPanel to reduce component size.
 * Uses React.forwardRef so the parent can attach headerRef for
 * height measurement and alignment in comparison mode.
 */

import { forwardRef, memo } from "react";
import InventorLinks from "../content/InventorLinks.js";
import LiteratureCitation from "../content/LiteratureCitation.js";
import PatentExampleSuffix from "../content/PatentExampleSuffix.js";
import PatentNumberLink from "../content/PatentNumberLink.js";
import {
  eflAtFocus,
  eflAtZoomClamped as eflAtZoom,
  formatDist,
  formatFNumber,
  isFiniteOnlyFocus,
} from "../../optics/optics.js";
import { fisheyeProjectionFocalLengthAtZoom, isFisheyeProjection } from "../../optics/projection.js";
import { toggleGroup, toggleBtn, headerStrip } from "../../utils/style/styles.js";
import CollapseButton from "./CollapseButton.js";
import LensTaxonomyBadges from "./LensTaxonomyBadges.js";
import CardinalControls from "./CardinalControls.js";
import RayToggles from "./RayToggles.js";
import ChromaticControls from "./ChromaticControls.js";
import { lensChromaticReference } from "../../optics/chromatic.js";
import { ENABLE_CARDINAL_ELEMENTS } from "../../utils/featureFlags.js";
import {
  lensDisplaySubtitle,
  lensLiteratureSource,
  lensPatentAttribution,
} from "../../utils/catalog/lensPatentMetadata.js";
import type { RuntimeLens } from "../../types/optics.js";
import type { Theme } from "../../types/theme.js";
import type { OffAxisMode, RayDensity } from "../../types/state.js";
import { msg } from "../../i18n/viewerMsg.js";
import { specTerm } from "../../i18n/lensTerms.js";
import { ENGLISH_CONTENT_LANG } from "../../i18n/pageLocale.js";

interface CompactReadoutsProps {
  L: RuntimeLens;
  t: Theme;
  focusT: number;
  zoomT: number;
  aberrationT?: number;
  dynamicEFL?: number;
  fNumber: number;
}

interface DiagramHeaderProps {
  L: RuntimeLens;
  t: Theme;
  compact: boolean;
  isWide: boolean;
  compactReadouts?: Pick<CompactReadoutsProps, "focusT" | "zoomT" | "aberrationT" | "fNumber">;
  showOnAxis: boolean;
  onShowOnAxisChange?: (value: boolean) => void;
  showOffAxis: OffAxisMode;
  onShowOffAxisChange?: (value: OffAxisMode) => void;
  rayDensity: RayDensity;
  onRayDensityChange?: (value: RayDensity) => void;
  rayTracksF: boolean;
  onRayTracksFChange?: (value: boolean) => void;
  showChromatic: boolean;
  onShowChromaticChange?: (value: boolean) => void;
  chromR: boolean;
  chromG: boolean;
  chromB: boolean;
  chromV: boolean;
  onChromRChange?: (value: boolean) => void;
  onChromGChange?: (value: boolean) => void;
  onChromBChange?: (value: boolean) => void;
  onChromVChange?: (value: boolean) => void;
  showPupils: boolean;
  onShowPupilsChange?: (value: boolean) => void;
  showCardinals: boolean;
  onShowCardinalsChange?: (value: boolean) => void;
  showCardinalFocal: boolean;
  onShowCardinalFocalChange?: (value: boolean) => void;
  showCardinalPrincipal: boolean;
  onShowCardinalPrincipalChange?: (value: boolean) => void;
  showCardinalNodal: boolean;
  onShowCardinalNodalChange?: (value: boolean) => void;
  showCardinalDimensions: boolean;
  onShowCardinalDimensionsChange?: (value: boolean) => void;
  showCardinalEfl: boolean;
  onShowCardinalEflChange?: (value: boolean) => void;
  showCardinalBfd: boolean;
  onShowCardinalBfdChange?: (value: boolean) => void;
  showCardinalFfd: boolean;
  onShowCardinalFfdChange?: (value: boolean) => void;
  showCardinalHiatus: boolean;
  onShowCardinalHiatusChange?: (value: boolean) => void;
  showCardinalTotalTrack: boolean;
  onShowCardinalTotalTrackChange?: (value: boolean) => void;
  headerInfoExpanded: boolean;
  onHeaderInfoExpandedChange?: (value: boolean) => void;
  minHeaderHeight?: number;
  /** Independent desktop comparison disclosure; mobile keeps its existing preference. */
  comparisonDetails?: { expanded: boolean; onChange: (expanded: boolean) => void };
  /** The lens builder's drafts have no production lens to photograph, so it hides the Flickr search link. */
  showPhotoSearch?: boolean;
  /** Opens the prescription export. Left out, there is no export link; pass a stable function, since this is memoized. */
  onOpenExport?: () => void;
}

const DiagramHeader = memo(
  forwardRef<HTMLDivElement, DiagramHeaderProps>(function DiagramHeader(
    {
      L,
      t,
      compact,
      isWide,
      compactReadouts,
      showOnAxis,
      onShowOnAxisChange,
      showOffAxis,
      onShowOffAxisChange,
      rayDensity,
      onRayDensityChange,
      rayTracksF,
      onRayTracksFChange,
      showChromatic,
      onShowChromaticChange,
      chromR,
      chromG,
      chromB,
      chromV,
      onChromRChange,
      onChromGChange,
      onChromBChange,
      onChromVChange,
      showPupils,
      onShowPupilsChange,
      showCardinals,
      onShowCardinalsChange,
      showCardinalFocal,
      onShowCardinalFocalChange,
      showCardinalPrincipal,
      onShowCardinalPrincipalChange,
      showCardinalNodal,
      onShowCardinalNodalChange,
      showCardinalDimensions,
      onShowCardinalDimensionsChange,
      showCardinalEfl,
      onShowCardinalEflChange,
      showCardinalBfd,
      onShowCardinalBfdChange,
      showCardinalFfd,
      onShowCardinalFfdChange,
      showCardinalHiatus,
      onShowCardinalHiatusChange,
      showCardinalTotalTrack,
      onShowCardinalTotalTrackChange,
      headerInfoExpanded,
      onHeaderInfoExpandedChange,
      minHeaderHeight,
      comparisonDetails,
      showPhotoSearch = true,
      onOpenExport,
    },
    ref,
  ) {
    const displaySubtitle = lensDisplaySubtitle(L.source);
    const patentAttribution = lensPatentAttribution(L.source);
    const literature = lensLiteratureSource(L.source);
    /* With a converter attached the title names the whole system; photo searches and the second patent line
       still need the two parts separately. A converter covered by the lens's own patent example is not repeated. */
    const teleconverter = L.attachedTeleconverter;
    const photoSearchName = teleconverter?.hostName ?? L.sensorStackSimulation?.sourceName ?? L.source.name;
    const hostExample = L.source.source.example;
    const teleconverterPatent =
      teleconverter?.patentNumber &&
      (teleconverter.patentNumber !== L.source.source.patentNumber ||
        (teleconverter.patentExample && hostExample && teleconverter.patentExample.label !== hostExample.label))
        ? lensPatentAttribution({
            source: {
              patentNumber: teleconverter.patentNumber,
              example: teleconverter.patentExample,
              authors: teleconverter.patentAuthors ?? [],
            },
          })
        : null;
    const detailsExpanded = comparisonDetails?.expanded ?? (isWide || headerInfoExpanded);

    return (
      <div style={{ ...headerStrip(t), minHeight: minHeaderHeight ? minHeaderHeight + 1 : undefined, flexShrink: 0 }}>
        <div
          ref={ref}
          style={{
            padding: compact ? "12px 16px 8px" : "18px 24px 10px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: compact ? 8 : 10, flexWrap: "wrap" }}>
              <h1
                style={{
                  fontSize: compact ? 14 : 17,
                  fontWeight: 700,
                  letterSpacing: "0.04em",
                  margin: 0,
                  color: t.title,
                  fontFamily: "'DM Sans','Helvetica Neue',sans-serif",
                  transition: "color 0.3s",
                }}
              >
                {L.source.name}
              </h1>
              {!compact && showPhotoSearch && (
                <a
                  href={`https://www.flickr.com/search/?text=${encodeURIComponent(photoSearchName)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={msg("viewer.photoSearch", { lens: photoSearchName })}
                  style={{
                    fontSize: 11,
                    color: t.descLinkColor,
                    letterSpacing: "0.06em",
                    textDecoration: "none",
                    borderBottom: `1px solid ${t.descLinkColor}40`,
                    whiteSpace: "nowrap",
                    transition: "color 0.3s, border-color 0.3s",
                  }}
                >
                  flickr ↗
                </a>
              )}
              {onOpenExport && (
                <button
                  type="button"
                  aria-haspopup="dialog"
                  title={msg("viewer.export.linkTitle")}
                  onClick={onOpenExport}
                  style={{
                    background: isWide ? "none" : t.toggleBg,
                    borderStyle: "solid",
                    borderWidth: isWide ? "0 0 1px" : 1,
                    borderColor: isWide ? `${t.descLinkColor}40` : t.toggleBorder,
                    borderRadius: isWide ? 0 : 5,
                    color: t.descLinkColor,
                    cursor: "pointer",
                    fontFamily: "inherit",
                    fontSize: compact ? 10 : 11,
                    letterSpacing: "0.06em",
                    lineHeight: "inherit",
                    minHeight: isWide ? undefined : 28,
                    padding: isWide ? 0 : "4px 10px",
                    transition: "color 0.3s, border-color 0.3s",
                    whiteSpace: "nowrap",
                  }}
                >
                  {msg("viewer.export.open")}
                </button>
              )}
              <LensTaxonomyBadges
                key={L.source.key}
                lensMounts={L.source.catalog.lensMounts}
                imageFormat={L.source.catalog.imageFormat}
                t={t}
                compact={compact}
              />
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: compact ? 2 : 3 }}>
              {displaySubtitle && (
                <span
                  style={{
                    fontSize: compact ? 9 : 10.5,
                    color: t.subtitle,
                    letterSpacing: "0.08em",
                    transition: "color 0.3s",
                  }}
                >
                  {patentAttribution ? (
                    <span>
                      <PatentNumberLink patentNumber={patentAttribution.patentNumber} color={t.descLinkColor} />
                      <PatentExampleSuffix example={patentAttribution.example} />
                      {patentAttribution.authors.length > 0 && (
                        <span>
                          {" — "}
                          <InventorLinks
                            names={patentAttribution.authors}
                            theme={t}
                            titleForName={(author) => msg("viewer.authorPatents", { author })}
                            linkStyle={{
                              borderBottom: `1px solid ${t.descLinkColor}60`,
                              transition: "color 0.3s, border-color 0.3s",
                            }}
                          />
                        </span>
                      )}
                    </span>
                  ) : literature ? (
                    <LiteratureCitation
                      literature={literature}
                      color={t.descLinkColor}
                      linkStyle={{ transition: "color 0.3s" }}
                    />
                  ) : (
                    <span>{displaySubtitle}</span>
                  )}
                  {teleconverterPatent && (
                    <span>
                      <span>{" · TC "}</span>
                      <PatentNumberLink patentNumber={teleconverterPatent.patentNumber} color={t.descLinkColor} />
                      <PatentExampleSuffix example={teleconverterPatent.example} />
                      {teleconverterPatent.authors.length > 0 && (
                        <span>
                          {" — "}
                          <InventorLinks
                            names={teleconverterPatent.authors}
                            theme={t}
                            titleForName={(author) => msg("viewer.authorPatents", { author })}
                            linkStyle={{
                              borderBottom: `1px solid ${t.descLinkColor}60`,
                              transition: "color 0.3s, border-color 0.3s",
                            }}
                          />
                        </span>
                      )}
                    </span>
                  )}
                </span>
              )}
              {(comparisonDetails || !isWide) && (
                <CollapseButton
                  expanded={detailsExpanded}
                  label={comparisonDetails ? msg("viewer.details") : undefined}
                  onToggle={() =>
                    comparisonDetails
                      ? comparisonDetails.onChange(!detailsExpanded)
                      : onHeaderInfoExpandedChange?.(!headerInfoExpanded)
                  }
                  theme={t}
                />
              )}
            </div>
            {detailsExpanded && (
              <div
                style={{
                  display: "flex",
                  gap: compact ? 14 : 22,
                  marginTop: compact ? 4 : 6,
                  fontSize: compact ? 9 : 10,
                  color: t.specs,
                  letterSpacing: "0.06em",
                  transition: "color 0.3s",
                  flexWrap: "wrap",
                }}
              >
                {L.source.catalog.specs?.map(specTerm).map(({ text, lang }, i) => (
                  <span key={i} lang={lang}>
                    {text}
                  </span>
                ))}
              </div>
            )}
            {L.source.source.errata?.length ? (
              <details style={{ marginTop: 6, fontSize: compact ? 9 : 10.5, color: t.subtitle }}>
                <summary style={{ cursor: "pointer" }}>
                  {msg("viewer.errata", { count: L.source.source.errata.length })}
                </summary>
                <ul lang={ENGLISH_CONTENT_LANG} style={{ margin: "6px 0", paddingLeft: 18, lineHeight: 1.5 }}>
                  {L.source.source.errata.map((entry, index) => (
                    <li key={index}>{entry.note}</li>
                  ))}
                </ul>
              </details>
            ) : null}
            {/* Comparison details include specifications and current optical readouts. */}
            {compact && detailsExpanded && compactReadouts && <CompactReadouts L={L} t={t} {...compactReadouts} />}
          </div>
          {/* Theme + ray controls in non-compact (single-lens) mode.
           Hidden on mobile (controls live in the always-visible strip instead). */}
          {isWide && !compact && (
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "flex-end",
                gap: 8,
                flexShrink: 0,
              }}
            >
              {ENABLE_CARDINAL_ELEMENTS ? (
                <div style={{ paddingTop: 0 }}>
                  <CardinalControls
                    t={t}
                    showCardinals={showCardinals}
                    onShowCardinalsChange={onShowCardinalsChange}
                    showCardinalFocal={showCardinalFocal}
                    onShowCardinalFocalChange={onShowCardinalFocalChange}
                    showCardinalPrincipal={showCardinalPrincipal}
                    onShowCardinalPrincipalChange={onShowCardinalPrincipalChange}
                    showCardinalNodal={showCardinalNodal}
                    onShowCardinalNodalChange={onShowCardinalNodalChange}
                    showCardinalDimensions={showCardinalDimensions}
                    onShowCardinalDimensionsChange={onShowCardinalDimensionsChange}
                    showCardinalEfl={showCardinalEfl}
                    onShowCardinalEflChange={onShowCardinalEflChange}
                    showCardinalBfd={showCardinalBfd}
                    onShowCardinalBfdChange={onShowCardinalBfdChange}
                    showCardinalFfd={showCardinalFfd}
                    onShowCardinalFfdChange={onShowCardinalFfdChange}
                    showCardinalHiatus={showCardinalHiatus}
                    onShowCardinalHiatusChange={onShowCardinalHiatusChange}
                    showCardinalTotalTrack={showCardinalTotalTrack}
                    onShowCardinalTotalTrackChange={onShowCardinalTotalTrackChange}
                  />
                </div>
              ) : null}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8, width: 236 }}>
                {/* Ray toggles */}
                <RayToggles
                  t={t}
                  showOnAxis={showOnAxis}
                  onShowOnAxisChange={onShowOnAxisChange}
                  showOffAxis={showOffAxis}
                  onShowOffAxisChange={onShowOffAxisChange}
                  showPupils={showPupils}
                  onShowPupilsChange={onShowPupilsChange}
                />
                {/* Ray mode */}
                <div style={toggleGroup(t, { width: "100%" })}>
                  {isFiniteOnlyFocus(L) ? (
                    <span style={{ ...toggleBtn(t, true), cursor: "default" }}>{msg("viewer.rays.fromObject")}</span>
                  ) : (
                    [
                      { label: msg("viewer.rays.fromInfinity"), val: false, icon: "\u2225" },
                      { label: msg("viewer.rays.tracksFocus"), val: true, icon: "\u27e9" },
                    ].map(({ label, val, icon }) => (
                      <button
                        key={label}
                        onClick={() => onRayTracksFChange?.(val)}
                        style={toggleBtn(t, rayTracksF === val, { hasRightBorder: !val, gap: 4 })}
                      >
                        <span
                          style={{
                            fontSize: 11,
                            fontWeight: 700,
                            lineHeight: 1,
                            opacity: rayTracksF === val ? 1 : 0.4,
                          }}
                        >
                          {icon}
                        </span>
                        <span>{label}</span>
                      </button>
                    ))
                  )}
                </div>
                {/* Ray density */}
                <div style={toggleGroup(t, { width: "100%" })}>
                  {(
                    [
                      { label: msg("viewer.rays.normal"), val: "normal" },
                      { label: msg("viewer.rays.dense"), val: "dense" },
                      { label: msg("viewer.rays.diagnostic"), val: "diagnostic" },
                    ] as const
                  ).map(({ label, val }, idx) => (
                    <button
                      key={val}
                      onClick={() => onRayDensityChange?.(val)}
                      style={toggleBtn(t, rayDensity === val, { hasRightBorder: idx < 2, gap: 4 })}
                    >
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
                {/* Chromatic */}
                <ChromaticControls
                  t={t}
                  showChromatic={showChromatic}
                  onShowChromaticChange={onShowChromaticChange}
                  chromR={chromR}
                  chromG={chromG}
                  chromB={chromB}
                  chromV={chromV}
                  onChromRChange={onChromRChange}
                  onChromGChange={onChromGChange}
                  onChromBChange={onChromBChange}
                  onChromVChange={onChromVChange}
                  channelReference={lensChromaticReference(L.elements)}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }),
);

/** The state a diagram is drawn in, as short readouts: zoom setting, focus distance, f-number and focal length. */
export function compactReadoutTexts({
  L,
  focusT,
  zoomT,
  aberrationT,
  dynamicEFL,
  fNumber,
}: Omit<CompactReadoutsProps, "t">): string[] {
  const projection = L.projection ?? { kind: "rectilinear" };
  const compactFocalReadout = isFisheyeProjection(projection)
    ? msg("viewer.projectionFocalShort", {
        value: (fisheyeProjectionFocalLengthAtZoom(projection, zoomT) ?? L.apertureReferenceFocalLength).toFixed(1),
      })
    : L.isFoldedOptics
      ? `EFL ${(dynamicEFL ?? eflAtFocus(focusT, zoomT, L, aberrationT)).toFixed(2)} mm`
      : `EFL ${L.isZoom ? eflAtZoom(zoomT, L).toFixed(1) : L.EFL.toFixed(1)}`;
  return [
    ...(L.isZoom ? [`${eflAtZoom(zoomT, L).toFixed(0)} mm`] : []),
    formatDist(focusT, L, zoomT, aberrationT),
    `f/${formatFNumber(fNumber)}`,
    compactFocalReadout,
  ];
}

export function CompactReadouts({ t, ...state }: CompactReadoutsProps) {
  return (
    <div
      style={{
        display: "flex",
        gap: 16,
        flexWrap: "wrap",
        marginTop: 6,
        fontSize: 10,
        color: t.value,
        letterSpacing: "0.04em",
        fontVariantNumeric: "tabular-nums",
      }}
    >
      {compactReadoutTexts(state).map((text, index) => (
        <span key={index}>{text}</span>
      ))}
    </div>
  );
}

export default DiagramHeader;
