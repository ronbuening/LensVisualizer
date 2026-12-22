/**
 * DiagramOverlayLayer — non-element overlays for DiagramSVG.
 *
 * Groups the aperture stop, image plane, annotations, inset widgets, pupil
 * markers, badge overlays, and flash effect into one compositional layer.
 */

import { wideOpenStopAtZoom } from "../../optics/optics.js";

import { memo, useMemo } from "react";
import usePrefersReducedMotion from "../../utils/usePrefersReducedMotion.js";
import {
  epAtZoomClamped as epAtZoom,
  epZRelStopAtZoom,
  stopInnerBlockedSemiDiameter,
  xpAtZoom,
  xpZRelLastSurfAtZoom,
} from "../../optics/optics.js";
import { stopSideRimLands } from "../../optics/diagramGeometry.js";
import { annularExitPupilAtState } from "../../optics/fieldGeometry.js";
import ApertureStop from "./ApertureStop.js";
import CardinalElementsOverlay from "./CardinalElementsOverlay.js";
import ElementAnnotations from "./ElementAnnotations.js";
import ImagePlaneOverlay from "./ImagePlaneOverlay.js";
import LocaInsetWidget from "./LocaInsetWidget.js";
import PetzvalSumBadge from "./PetzvalSumBadge.js";
import ImageSectionBadge from "./ImageSectionBadge.js";
import type { RuntimeLens, ElementShape, ChromaticRayFanSpread } from "../../types/optics.js";
import type { Theme } from "../../types/theme.js";
import type { ImageSectionControl } from "./ImageSectionBadge.js";
import type { DispersionQuality } from "../../optics/chromatic.js";
import type { CardinalElements } from "../../optics/analysis.js";

interface DiagramOverlayLayerProps {
  lens: RuntimeLens;
  /** ViewBox height: the lens drawing plus any cardinal dimension band below it. */
  viewHeight?: number;
  theme: Theme;
  dark: boolean;
  sx: (z: number) => number;
  sy: (y: number) => number;
  IX: number;
  effectiveSC: number;
  lensPointTransform?: (z: number, y: number) => [number, number];
  zPos: number[];
  IMG_MM: number;
  shapes: ElementShape[];
  stopZ: number;
  currentPhysStopSD: number;
  chromaticSpreadStale?: boolean;
  chromaticRayFanSpread: ChromaticRayFanSpread | null;
  dispersionQuality?: DispersionQuality;
  showChromatic: boolean;
  showPupils: boolean;
  showCardinals?: boolean;
  showCardinalFocal?: boolean;
  showCardinalPrincipal?: boolean;
  showCardinalNodal?: boolean;
  showCardinalDimensions?: boolean;
  showCardinalEfl?: boolean;
  showCardinalBfd?: boolean;
  showCardinalFfd?: boolean;
  showCardinalHiatus?: boolean;
  showCardinalTotalTrack?: boolean;
  cardinalElements?: CardinalElements | null;
  foldedHitOrderLabels?: string[];
  focusT?: number;
  zoomT: number;
  aberrationT?: number;
  act: number | null;
  flashVisible: boolean;
  flashKey: number;
  flashFading: boolean;
  onLocaInsetClick?: () => void;
  onPetzvalBadgeClick?: () => void;
  /** Viewed section of a cylindrical image surface; the chip shows only when this is given. */
  imageSection?: ImageSectionControl;
}

const DiagramOverlayLayer = memo(function DiagramOverlayLayer({
  lens: L,
  viewHeight = L.svgH,
  theme: t,
  dark,
  sx,
  sy,
  IX,
  effectiveSC,
  lensPointTransform,
  zPos,
  IMG_MM,
  shapes,
  stopZ,
  currentPhysStopSD,
  chromaticSpreadStale,
  chromaticRayFanSpread,
  dispersionQuality,
  showChromatic,
  showPupils,
  showCardinals = false,
  showCardinalFocal = true,
  showCardinalPrincipal = true,
  showCardinalNodal = true,
  showCardinalDimensions = false,
  showCardinalEfl = true,
  showCardinalBfd = true,
  showCardinalFfd = true,
  showCardinalHiatus = true,
  showCardinalTotalTrack = true,
  cardinalElements,
  foldedHitOrderLabels = [],
  focusT = 0,
  zoomT,
  aberrationT = 0,
  act,
  flashVisible,
  flashKey,
  flashFading,
  onLocaInsetClick,
  onPetzvalBadgeClick,
  imageSection,
}: DiagramOverlayLayerProps) {
  const reducedMotion = usePrefersReducedMotion();
  const stopInnerBlockedSD = stopInnerBlockedSemiDiameter(L);
  const annularExitPupil = useMemo(
    () =>
      showPupils && L.isFoldedOptics && stopInnerBlockedSD > 0
        ? annularExitPupilAtState(focusT, zoomT, L, aberrationT)
        : null,
    [showPupils, L, stopInnerBlockedSD, focusT, zoomT, aberrationT],
  );
  const stopSideLands = useMemo(() => stopSideRimLands(L, zPos), [L, zPos]);
  const movedScreenPoint = (z: number, y: number): [number, number] => {
    const [zz, yy] = lensPointTransform ? lensPointTransform(z, y) : [z, y];
    return [sx(zz), sy(yy)];
  };

  return (
    <>
      <ApertureStop
        sx={sx}
        sy={sy}
        stopZ={stopZ}
        stopPhysSD={wideOpenStopAtZoom(zoomT, L)}
        stopHousingSD={Math.max(L.stopHousingSD, ...(L.zoomStopSDs ?? []))}
        currentPhysStopSD={currentPhysStopSD}
        innerBlockedSD={stopInnerBlockedSD}
        sideLands={stopSideLands}
        bladeStubFrac={L.bladeStubFrac}
        lyStoPad={L.lyStoPad}
        pointTransform={lensPointTransform}
        t={t}
      />

      <ImagePlaneOverlay lens={L} theme={t} sx={sx} sy={sy} IMG_MM={IMG_MM} />

      {showChromatic && chromaticRayFanSpread && Object.keys(chromaticRayFanSpread.axialIntercepts).length >= 2 && (
        <LocaInsetWidget
          chromaticSpreadStale={chromaticSpreadStale}
          chromaticRayFanSpread={chromaticRayFanSpread}
          effectiveSC={effectiveSC}
          IMG_MM={IMG_MM}
          IX={IX}
          svgW={L.svgW}
          sy={sy}
          t={t}
          onClick={onLocaInsetClick}
          dispersionQuality={dispersionQuality}
        />
      )}

      <ElementAnnotations
        L={L}
        t={t}
        shapes={shapes}
        sx={sx}
        sy={sy}
        zPos={zPos}
        pointTransform={lensPointTransform}
        act={act}
        showChromatic={showChromatic}
      />

      {foldedHitOrderLabels.length > 0 &&
        (() => {
          const placed: Array<{ x: number; y: number; halfWidth: number }> = [];
          return foldedHitOrderLabels.map((label, index) => {
            const surfaceIdx = L.labelIdx[label];
            if (surfaceIdx === undefined) return null;
            const surface = L.S[surfaceIdx];
            const text = `${index + 1} ${label}`;
            const halfWidth = (text.length * 8.5 * 0.62) / 2;
            const [x, initialY] = movedScreenPoint(zPos[surfaceIdx], -(surface.sd + 8));
            let y = initialY;
            // Pack in screen pixels: optical-mm offsets collide at wide diagram scales.
            while (
              placed.some(
                (other) => Math.abs(x - other.x) < halfWidth + other.halfWidth + 3 && Math.abs(y - other.y) < 12,
              )
            )
              y -= 12;
            placed.push({ x, y, halfWidth });
            return (
              <text
                key={`folded-hit-${index}-${label}`}
                x={x}
                y={y}
                textAnchor="middle"
                fill={t.groupLabel}
                fontSize={8.5}
                fontFamily="inherit"
                fontWeight={600}
                opacity={0.92}
                style={{ pointerEvents: "none", letterSpacing: "0.06em" }}
              >
                {index + 1} {label}
              </text>
            );
          });
        })()}

      {showPupils && (
        <>
          {(() => {
            const epSD = epAtZoom(zoomT, L);
            const epZRel = epZRelStopAtZoom(zoomT, L);
            const xpSD = annularExitPupil?.radiusMm ?? xpAtZoom(zoomT, L);
            // The prepared state starts at z=0. The diagram can translate the stack to anchor the sensor.
            const xpZ = annularExitPupil
              ? zPos[0] + annularExitPupil.zMm
              : zPos[L.N - 1] + xpZRelLastSurfAtZoom(zoomT, L);
            const epCenter = isFinite(epZRel)
              ? movedScreenPoint(zPos[L.stopIdx] + epZRel, 0)
              : ([NaN, NaN] as [number, number]);
            const xpCenter = isFinite(xpZ) ? movedScreenPoint(xpZ, 0) : ([NaN, NaN] as [number, number]);
            const epX = epCenter[0];
            const xpX = xpCenter[0];
            const epTop = isFinite(epZRel) ? movedScreenPoint(zPos[L.stopIdx] + epZRel, -epSD) : epCenter;
            const epBottom = isFinite(epZRel) ? movedScreenPoint(zPos[L.stopIdx] + epZRel, epSD) : epCenter;
            const xpTop = isFinite(xpZ) ? movedScreenPoint(xpZ, -xpSD) : xpCenter;
            const xpBottom = isFinite(xpZ) ? movedScreenPoint(xpZ, xpSD) : xpCenter;
            const midY = isFinite(epCenter[1]) ? epCenter[1] : sy(0);
            const tickLen = 4;
            const epColor = t.pupilEntrance;
            const xpColor = t.pupilExit;
            const labelStyle = {
              pointerEvents: "none" as const,
              letterSpacing: "0.1em",
            };
            const fontSize = 9.5;
            /* Margin allows ticks that extend slightly beyond the SVG edge */
            const MARGIN = tickLen + 2;
            const epInView = isFinite(epX) && epX >= -MARGIN && epX <= L.svgW + MARGIN;
            const xpInView = isFinite(xpX) && xpX >= -MARGIN && xpX <= L.svgW + MARGIN;
            /* Edge indicators for off-screen pupils (only for finite but distant XP/EP) */
            const xpOffRight = !xpInView && isFinite(xpX) && xpX > L.svgW;
            const xpOffLeft = !xpInView && isFinite(xpX) && xpX < 0;
            const epOffLeft = !epInView && isFinite(epX) && epX < 0;
            const epOffRight = !epInView && isFinite(epX) && epX > L.svgW;
            return (
              <>
                {epInView && (
                  <>
                    <line
                      x1={epTop[0]}
                      y1={epTop[1]}
                      x2={epBottom[0]}
                      y2={epBottom[1]}
                      stroke={epColor}
                      strokeWidth={1.2}
                      strokeDasharray="3,2"
                      style={{ pointerEvents: "none" }}
                    />
                    <line
                      x1={epTop[0] - tickLen}
                      y1={epTop[1]}
                      x2={epTop[0] + tickLen}
                      y2={epTop[1]}
                      stroke={epColor}
                      strokeWidth={1.2}
                      style={{ pointerEvents: "none" }}
                    />
                    <line
                      x1={epBottom[0] - tickLen}
                      y1={epBottom[1]}
                      x2={epBottom[0] + tickLen}
                      y2={epBottom[1]}
                      stroke={epColor}
                      strokeWidth={1.2}
                      style={{ pointerEvents: "none" }}
                    />
                    <text
                      x={epX}
                      y={epTop[1] - L.lyStoPad}
                      textAnchor="middle"
                      fontSize={fontSize}
                      fill={epColor}
                      style={labelStyle}
                    >
                      EP
                    </text>
                    <circle cx={epCenter[0]} cy={epCenter[1]} r={2} fill={epColor} style={{ pointerEvents: "none" }} />
                  </>
                )}
                {epOffLeft && (
                  <text
                    x={6}
                    y={midY + fontSize / 2}
                    textAnchor="start"
                    fontSize={fontSize}
                    fill={epColor}
                    style={labelStyle}
                  >
                    ← EP
                  </text>
                )}
                {epOffRight && (
                  <text
                    x={L.svgW - 6}
                    y={midY + fontSize / 2}
                    textAnchor="end"
                    fontSize={fontSize}
                    fill={epColor}
                    style={labelStyle}
                  >
                    EP →
                  </text>
                )}
                {xpInView && (
                  <>
                    <line
                      x1={xpTop[0]}
                      y1={xpTop[1]}
                      x2={xpBottom[0]}
                      y2={xpBottom[1]}
                      stroke={xpColor}
                      strokeWidth={1.2}
                      strokeDasharray="3,2"
                      style={{ pointerEvents: "none" }}
                    />
                    <line
                      x1={xpTop[0] - tickLen}
                      y1={xpTop[1]}
                      x2={xpTop[0] + tickLen}
                      y2={xpTop[1]}
                      stroke={xpColor}
                      strokeWidth={1.2}
                      style={{ pointerEvents: "none" }}
                    />
                    <line
                      x1={xpBottom[0] - tickLen}
                      y1={xpBottom[1]}
                      x2={xpBottom[0] + tickLen}
                      y2={xpBottom[1]}
                      stroke={xpColor}
                      strokeWidth={1.2}
                      style={{ pointerEvents: "none" }}
                    />
                    <text
                      x={xpX}
                      y={xpTop[1] - L.lyStoPad}
                      textAnchor="middle"
                      fontSize={fontSize}
                      fill={xpColor}
                      style={labelStyle}
                    >
                      XP
                    </text>
                    <circle cx={xpCenter[0]} cy={xpCenter[1]} r={2} fill={xpColor} style={{ pointerEvents: "none" }} />
                  </>
                )}
                {xpOffRight && (
                  <text
                    x={L.svgW - 6}
                    y={midY + fontSize / 2}
                    textAnchor="end"
                    fontSize={fontSize}
                    fill={xpColor}
                    style={labelStyle}
                  >
                    XP →
                  </text>
                )}
                {xpOffLeft && (
                  <text
                    x={6}
                    y={midY + fontSize / 2}
                    textAnchor="start"
                    fontSize={fontSize}
                    fill={xpColor}
                    style={labelStyle}
                  >
                    ← XP
                  </text>
                )}
              </>
            );
          })()}
        </>
      )}

      {cardinalElements && (showCardinals || showCardinalDimensions) ? (
        <CardinalElementsOverlay
          lens={L}
          theme={t}
          cardinals={cardinalElements}
          sx={sx}
          sy={sy}
          pointTransform={lensPointTransform}
          showCardinals={showCardinals}
          showCardinalFocal={showCardinalFocal}
          showCardinalPrincipal={showCardinalPrincipal}
          showCardinalNodal={showCardinalNodal}
          showCardinalDimensions={showCardinalDimensions}
          showCardinalEfl={showCardinalEfl}
          showCardinalBfd={showCardinalBfd}
          showCardinalFfd={showCardinalFfd}
          showCardinalHiatus={showCardinalHiatus}
          showCardinalTotalTrack={showCardinalTotalTrack}
        />
      ) : null}

      <PetzvalSumBadge L={L} t={t} onClick={onPetzvalBadgeClick} />
      {imageSection && L.imageSurface?.kind === "cylindrical" ? (
        <ImageSectionBadge t={t} section={imageSection.section} onSelect={imageSection.select} />
      ) : null}

      {flashVisible && (
        <rect
          key={flashKey}
          x="0"
          y="0"
          width={L.svgW}
          height={viewHeight}
          fill={dark ? "#ffffff" : "#000000"}
          opacity={flashFading ? 0 : 0.22}
          style={{
            transition: flashFading && !reducedMotion ? "opacity 0.45s ease-out" : "none",
            pointerEvents: "none",
          }}
        />
      )}
    </>
  );
});

export default DiagramOverlayLayer;
