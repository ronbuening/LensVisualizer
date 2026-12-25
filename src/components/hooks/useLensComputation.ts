/**
 * useLensComputation — Custom hook consolidating all memoized optical
 * calculations: lens building, layout, coordinate transforms, element
 * shapes, and aperture metrics.
 *
 * Extracted from LensDiagramPanel to isolate the computation pipeline
 * from rendering concerns.
 *
 * In patent-positions mode the hook resolves the requested sliders to the nearest source-published station before
 * anything is computed, and returns the resolved values. Resolving here, in the same render that builds `L`, means
 * a URL, a history entry, or a configuration switch that leaves the sliders off-station never produces an
 * off-station frame, and no effect has to chase the state back onto a station.
 */

import { useMemo, useRef } from "react";
import { resolveCameraSystem } from "../../utils/catalog/teleconverterCatalog.js";
import { stopSemiDiameterForFNumber, wideOpenStopAtZoom } from "../../optics/optics.js";
import { fNumberAtStopdown } from "../../optics/optics.js";
import { buildLens, withImageSurfaceSection } from "../../optics/buildLens.js";
import type { CardinalElements } from "../../optics/analysis.js";
import { computeCardinalElements, computeFocusEFL, createAnalysisRequest } from "../../optics/analysis.js";
import { computeElementShapes, createCoordinateTransforms } from "../../optics/diagramGeometry.js";
import { clampLensMovement, createLensMovementTransform } from "../../optics/perspective.js";
import { prepareRuntimeState } from "../../optics/optics.js";
import { resolvePatentStation } from "../controls/patentStations.js";
import { computePerspectiveMovementViewportExtent, createPerspectiveTraceContext } from "../../optics/perspective.js";
import type { PerspectiveTraceContext } from "../../optics/perspective.js";
import type { ParaxialWorkingFNumberResult } from "../../optics/optics.js";
import {
  anchorLayoutToCamera,
  doLayoutForRuntimeLens as doLayout,
  fopenAtZoomClamped as fopenAtZoom,
  isFixedFocus,
  paraxialWorkingFNumberForRuntimeLens,
  thickOrZero as thick,
} from "../../optics/optics.js";
import { computeFieldGeometryAtState, entrancePupilAtState } from "../../optics/fieldGeometry.js";
import type { RuntimeLens, ElementShape, CoordinateTransforms, ImageSurfaceSection } from "../../types/optics.js";
import type { LensMovementTransform, ResolvedLensMovement } from "../../optics/perspective.js";
import { msg } from "../../i18n/viewerMsg.js";

interface UseLensComputationParams {
  lensKey: string;
  /** Converter composed onto the catalog lens before building; ignored when `runtimeLens` is supplied. */
  teleconverterKey?: string | null;
  /** Sensor-stack selection; null shows the source prescription. */
  sensorStack?: string | null;
  runtimeLens?: RuntimeLens;
  focusT: number;
  zoomT: number;
  aberrationT?: number;
  stopdownT: number;
  shiftMm?: number;
  tiltDeg?: number;
  scaleRatio: number | null;
  panelId: string;
  showCardinalElements?: boolean;
  showWorkingFNumber?: boolean;
  /** Patent-positions mode: land on the nearest published station, wide open, aberration control neutral. */
  snapToPublishedStations?: boolean;
  /** Frame direction a cylindrical image surface is drawn and analysed along; ignored with `runtimeLens`. */
  imageSection?: ImageSurfaceSection;
  /** The diagram is not drawn (comparison analysis workspace): skip the element outlines, keep the optics state. */
  skipDiagramGeometry?: boolean;
}

interface VarReadout {
  label: string;
  val: string;
}

interface UseLensComputationResult {
  L: RuntimeLens | undefined;
  buildError: unknown;
  /** Slider values the computation used: the requested ones, or the published station they resolved to. */
  focusT: number;
  zoomT: number;
  aberrationT: number;
  stopdownT: number;
  IMG_MM: number;
  zPos: number[];
  sx: (z: number) => number;
  sy: (y: number) => number;
  clampedRayEnd: (lastZ: number, lastY: number, u: number, targetZ: number) => [number, number];
  CX: number;
  IX: number;
  effectiveSC: number;
  movement: ResolvedLensMovement;
  movementTransform: LensMovementTransform;
  perspectiveTraceContext: PerspectiveTraceContext | null;
  lensAxis: [[number, number], [number, number]] | null;
  shapes: ElementShape[];
  shapeError: unknown;
  stopZ: number;
  currentFOPEN: number;
  fNumber: number;
  currentPhysStopSD: number;
  baseEPSD: number;
  currentEPSD: number;
  cardinalElements: CardinalElements | null;
  varReadouts: VarReadout[];
  aberrationReadouts: VarReadout[];
  dynamicEFL: number;
  /** Paraxial working f-number at the current object distance, or why the state has none. */
  paraxialWorkingFNum: ParaxialWorkingFNumberResult;
  filterId: string;
}

export default function useLensComputation({
  lensKey,
  teleconverterKey = null,
  sensorStack = null,
  runtimeLens,
  focusT: requestedFocusT,
  zoomT: requestedZoomT,
  aberrationT: requestedAberrationT = 0,
  stopdownT: requestedStopdownT,
  shiftMm = 0,
  tiltDeg = 0,
  scaleRatio,
  panelId,
  showCardinalElements = false,
  showWorkingFNumber = true,
  snapToPublishedStations = false,
  imageSection = "long",
  skipDiagramGeometry = false,
}: UseLensComputationParams): UseLensComputationResult {
  /* ── Build lens from catalog ── */
  const buildResult = useMemo((): { L: RuntimeLens; error?: undefined } | { L?: undefined; error: unknown } => {
    if (runtimeLens) return { L: runtimeLens };
    try {
      const system = resolveCameraSystem(lensKey, teleconverterKey, sensorStack).lens;
      return { L: buildLens(withImageSurfaceSection(system, imageSection)) };
    } catch (e) {
      return { error: e };
    }
  }, [lensKey, teleconverterKey, sensorStack, runtimeLens, imageSection]);

  const L = buildResult.L;
  const buildError = buildResult.error;
  const focusControlT = L && isFixedFocus(L) ? 0 : requestedFocusT;

  /* ── Patent-positions resolution ── */
  const station = useMemo(
    () => (snapToPublishedStations && L ? resolvePatentStation(L, requestedZoomT, focusControlT) : null),
    [snapToPublishedStations, L, requestedZoomT, focusControlT],
  );
  const focusT = station ? station.focusT : focusControlT;
  const zoomT = station ? station.zoomT : requestedZoomT;
  const aberrationT = station ? 0 : requestedAberrationT;
  const stopdownT = station ? 0 : requestedStopdownT;

  /* ── Layout ──
   * Compute surface z-positions with a fixed reference: the far focus endpoint at the
   * wide-end zoom position (focusT=0, zoomT=0). The difference `dz` shifts
   * the current layout so the image plane stays at a fixed SVG position
   * regardless of focus or zoom changes. */
  const ref = useMemo(() => (L ? doLayout(0, 0, L) : null), [L]);
  const cur = useMemo(() => (L ? doLayout(focusT, zoomT, L, aberrationT) : null), [focusT, zoomT, aberrationT, L]);
  const cameraLayout = useMemo(() => (ref && cur ? anchorLayoutToCamera(ref, cur) : null), [ref, cur]);
  const IMG_MM = cameraLayout ? cameraLayout.imgZ : 0;
  const zPosRef = useRef<number[]>([]);
  const zPos = useMemo((): number[] => {
    const next = cameraLayout?.z ?? [];
    const prev = zPosRef.current;
    if (prev.length === next.length && next.every((v, i) => Math.abs(v - prev[i]) < 1e-9)) {
      return prev;
    }
    zPosRef.current = next;
    return next;
  }, [cameraLayout]);

  const movement = useMemo(() => clampLensMovement(L, { shiftMm, tiltDeg }), [L, shiftMm, tiltDeg]);
  const movementTransform = useMemo(() => createLensMovementTransform(IMG_MM, movement), [IMG_MM, movement]);
  const preparedState = useMemo(
    () => (L ? prepareRuntimeState(L, focusT, zoomT, aberrationT) : null),
    [L, focusT, zoomT, aberrationT],
  );
  // First-order jobs read geometry; constants fill the unused aperture/EFL request fields.
  const firstOrderRequest = useMemo(
    () =>
      preparedState && L
        ? createAnalysisRequest({
            preparedState,
            dynamicEFL: L.EFL,
            currentEPSD: L.EP.epSD,
            currentPhysStopSD: L.stopPhysSD,
          })
        : null,
    [preparedState, L],
  );
  const perspectiveTraceContext = useMemo(
    () =>
      preparedState
        ? createPerspectiveTraceContext({
            preparedState,
            cameraZPos: zPos,
            movement: { shiftMm: movement.shiftMm, tiltDeg: movement.tiltDeg },
            tiltPivot: movement.config?.tiltPivot,
          })
        : null,
    [preparedState, zPos, movement],
  );
  const lensAxis = useMemo(
    () => (movement.active && L && zPos.length > 0 ? movementTransform.axis(zPos[0] - L.rayLead, IMG_MM) : null),
    [L, IMG_MM, movement.active, movementTransform, zPos],
  );

  const fieldGeometry = useMemo(
    () => (L ? computeFieldGeometryAtState(focusT, zoomT, L, aberrationT) : null),
    [L, focusT, zoomT, aberrationT],
  );

  const cardinalElements = useMemo(
    () =>
      showCardinalElements && firstOrderRequest
        ? computeCardinalElements(firstOrderRequest, { zPos, imagePlaneZ: IMG_MM })
        : null,
    [showCardinalElements, firstOrderRequest, zPos, IMG_MM],
  );

  /* Folded paths can run surfaces behind the image plane, so the viewport widens to hold them.
   * Cardinal points and spans never widen it: a telephoto's H/H′ can sit metres away, and the
   * overlay marks anything outside the viewport at the edge instead. */
  const foldedZExtent = useMemo(
    () =>
      L && L.isFoldedOptics && zPos.length > 0
        ? { min: Math.min(IMG_MM, ...zPos), max: Math.max(IMG_MM, ...zPos) }
        : null,
    [L, zPos, IMG_MM],
  );

  const movementViewportExtent = useMemo(
    () =>
      L
        ? computePerspectiveMovementViewportExtent({
            zPos,
            maxSemiDiameterMm: L.maxSD,
            imagePlaneZ: IMG_MM,
            config: L.perspectiveControl,
            movement,
          })
        : null,
    [L, zPos, IMG_MM, movement],
  );

  const coordinateZExtent = useMemo(() => {
    if (!foldedZExtent && !movementViewportExtent) return null;
    return {
      min: Math.min(0, IMG_MM, foldedZExtent?.min ?? Infinity, movementViewportExtent?.z.min ?? Infinity),
      max: Math.max(0, IMG_MM, foldedZExtent?.max ?? -Infinity, movementViewportExtent?.z.max ?? -Infinity),
    };
  }, [foldedZExtent, movementViewportExtent, IMG_MM]);

  /* ── Coordinate transforms (optical mm → SVG pixels) ── */
  const { sx, sy, clampedRayEnd, CX, IX, effectiveSC } = useMemo(
    (): CoordinateTransforms =>
      L
        ? createCoordinateTransforms({
            svgW: L.svgW,
            svgH: L.svgH,
            SC: L.SC,
            YSC: L.YSC,
            lensShiftFrac: L.lensShiftFrac,
            imgMM: IMG_MM,
            scaleRatio,
            zExtent: coordinateZExtent,
            yExtent: movementViewportExtent?.y,
            imageSurface: L.isFoldedOptics ? null : L.imageSurface,
          })
        : {
            sx: (_z: number) => 0,
            sy: (_y: number) => 0,
            clampedRayEnd: (_lastZ: number, _lastY: number, _u: number, _targetZ: number): [number, number] => [0, 0],
            yViewMax: 0,
            CX: 0,
            IX: 0,
            effectiveSC: 1,
          },
    [L, IMG_MM, scaleRatio, coordinateZExtent, movementViewportExtent],
  );

  /* ── Element shapes ── */
  const shapesResult = useMemo((): { shapes: ElementShape[]; error: unknown } => {
    if (!L || skipDiagramGeometry) return { shapes: [], error: null };
    try {
      return { shapes: computeElementShapes(L, zPos, sx, sy, movementTransform.point), error: null };
    } catch (e) {
      console.error(`[useLensComputation] Element shape computation failed for "${lensKey}":`, e);
      return { shapes: [], error: e };
    }
  }, [L, zPos, sx, sy, movementTransform, lensKey, skipDiagramGeometry]);

  const shapes = shapesResult.shapes;
  const shapeError = shapesResult.error;

  /* ── Aperture ──
   * Compute the current marked f-number and physical stop/entrance-pupil diameters
   * from the stopdown slider position. Uses a logarithmic mapping so
   * equal slider increments produce equal f-stop steps. The stop follows the
   * f-number rule (paraxial EPD = F/N at infinity focus of this zoom position). */
  const stopZ = L ? zPos[L.stopIdx] : 0;
  /* Zoom-aware wide-open f-number (varies for variable-aperture zooms) */
  const currentFOPEN = L ? fopenAtZoom(zoomT, L) : 1;
  const fNumber = L ? fNumberAtStopdown(stopdownT, zoomT, L) : 1;
  const wideOpenStopSD = L ? wideOpenStopAtZoom(zoomT, L) : 0;
  const currentPhysStopSD = L ? stopSemiDiameterForFNumber(fNumber, zoomT, L) : 0;
  /* Paraxial entrance pupils of the current focus/zoom state, for pupil-dependent analyses. */
  const baseEPSD =
    L && fieldGeometry ? entrancePupilAtState(wideOpenStopSD, focusT, zoomT, L, fieldGeometry, aberrationT).epSD : 0;
  const currentEPSD =
    L && fieldGeometry ? entrancePupilAtState(currentPhysStopSD, focusT, zoomT, L, fieldGeometry, aberrationT).epSD : 0;

  /* ── Variable gap readouts ── */
  const varReadouts: VarReadout[] = L
    ? L.varLabels.map(([idx, label]) => {
        const val = thick(idx, focusT, zoomT, L, aberrationT).toFixed(2);
        /* With modeled rear plates a lens gap can end at a plate rather than the sensor. That is the last lens
           gap for an ordinary lens, and the host's last gap when a lens-side plate sits ahead of a teleconverter. */
        const toPlate = L.S[idx + 1]?.synthetic !== undefined;
        return { label: toPlate ? msg("viewer.gapToPlate", { gap: label }) : label, val };
      })
    : [];
  const aberrationReadouts: VarReadout[] = L?.aberrationControl
    ? L.aberrationControl.varLabels.map(([idx, label]) => {
        const val = thick(idx, focusT, zoomT, L, aberrationT).toFixed(2);
        return { label, val };
      })
    : [];

  /* ── Dynamic EFL (changes with focus for internal-focusing lenses) ── */
  const dynamicEFL = useMemo(() => (firstOrderRequest ? computeFocusEFL(firstOrderRequest) : 0), [firstOrderRequest]);

  /* ── Paraxial working f-number at the current object distance ── */
  const paraxialWorkingFNum = useMemo<ParaxialWorkingFNumberResult>(
    () =>
      showWorkingFNumber && L
        ? paraxialWorkingFNumberForRuntimeLens(currentPhysStopSD, focusT, zoomT, L, aberrationT)
        : { status: "unavailable", reason: "no-stop" },
    [showWorkingFNumber, L, currentPhysStopSD, focusT, zoomT, aberrationT],
  );

  const filterId = `gl-${panelId}`;

  return {
    L,
    buildError,
    focusT,
    zoomT,
    aberrationT,
    stopdownT,
    IMG_MM,
    zPos,
    sx,
    sy,
    clampedRayEnd,
    CX,
    IX,
    effectiveSC,
    movement,
    movementTransform,
    perspectiveTraceContext,
    lensAxis,
    shapes,
    shapeError,
    stopZ,
    currentFOPEN,
    fNumber,
    currentPhysStopSD,
    baseEPSD,
    currentEPSD,
    cardinalElements,
    varReadouts,
    aberrationReadouts,
    dynamicEFL,
    paraxialWorkingFNum,
    filterId,
  };
}
