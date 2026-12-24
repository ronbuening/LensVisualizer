/**
 * useComparisonMode — Comparison-mode lens building, slider mapping, and header alignment.
 *
 * Consolidates the pure-computation side of comparison mode:
 *   • Building both lenses (with error handling)
 *   • Computing per-lens focus/aperture/zoom from shared slider positions
 *   • Normalized scale ratios for visual comparison
 *   • Header height alignment across panels
 *
 * The toggle/entry-effect logic stays in LensViewer because it depends on
 * useStickySliders outputs (circular dependency).
 */

import { useMemo, useState, useCallback } from "react";
import { buildLens } from "../optics/buildLens.js";
import { lensSystemKey, resolveCameraSystem } from "../utils/catalog/teleconverterCatalog.js";
import { computeFocusPair, computeAperturePair, computeZoomPair, computeMovementPair } from "./comparisonSliders.js";
import type { FocusPairResult, AperturePairResult, ZoomPairResult, MovementPairResult } from "./comparisonSliders.js";
import type { RuntimeLens } from "../types/optics.js";

/* ── Comparison result types ── */

export interface ComparisonLensesOk {
  LA: RuntimeLens;
  LB: RuntimeLens;
  error?: undefined;
  failedKeys?: undefined;
}

interface ComparisonLensesErr {
  error: unknown;
  failedKeys: string;
  LA?: undefined;
  LB?: undefined;
}

export type ComparisonLensesResult = ComparisonLensesOk | ComparisonLensesErr | null;

export function isComparisonOk(cl: ComparisonLensesResult): cl is ComparisonLensesOk {
  return cl !== null && !cl.error;
}

/* ── Hook interface ── */

interface UseComparisonModeParams {
  comparing: boolean;
  lensKeyA: string;
  lensKeyB: string;
  /** Converter mounted on each pane's lens; null = bare lens. */
  teleconverterKeyA?: string | null;
  teleconverterKeyB?: string | null;
  /** Each pane's sensor-stack selection; null is its source prescription. */
  sensorStackA?: string | null;
  sensorStackB?: string | null;
  scaleMode: string;
  sharedFocusT: number;
  sharedStopdownT: number;
  sharedZoomT: number;
  sharedShiftMm: number;
  sharedTiltDeg: number;
}

interface UseComparisonModeResult {
  comparisonLenses: ComparisonLensesResult;
  scaleRatios: { a: number; b: number } | null;
  focusPair: FocusPairResult | null;
  aperturePair: AperturePairResult | null;
  zoomPair: ZoomPairResult | null;
  movementPair: MovementPairResult | null;
  handleHeaderHeight: (panelId: string, height: number) => void;
  maxHeaderHeight: number;
}

/* ── Hook implementation ── */

export default function useComparisonMode({
  comparing,
  lensKeyA,
  lensKeyB,
  teleconverterKeyA = null,
  teleconverterKeyB = null,
  sensorStackA = null,
  sensorStackB = null,
  scaleMode,
  sharedFocusT,
  sharedStopdownT,
  sharedZoomT,
  sharedShiftMm,
  sharedTiltDeg,
}: UseComparisonModeParams): UseComparisonModeResult {
  /* ── Build both lenses when comparison mode is active ── */
  const comparisonLenses: ComparisonLensesResult = useMemo(() => {
    if (!comparing) return null;
    try {
      return {
        LA: buildLens(resolveCameraSystem(lensKeyA, teleconverterKeyA, sensorStackA).lens),
        LB: buildLens(resolveCameraSystem(lensKeyB, teleconverterKeyB, sensorStackB).lens),
      } as ComparisonLensesOk;
    } catch (e) {
      return {
        error: e,
        failedKeys: `${lensSystemKey(lensKeyA, teleconverterKeyA, sensorStackA)} vs ${lensSystemKey(lensKeyB, teleconverterKeyB, sensorStackB)}`,
      } as ComparisonLensesErr;
    }
  }, [comparing, lensKeyA, lensKeyB, teleconverterKeyA, teleconverterKeyB, sensorStackA, sensorStackB]);

  /* ── Normalized scale ratios ── */
  const scaleRatios = useMemo(() => {
    if (!isComparisonOk(comparisonLenses) || scaleMode !== "normalized") return null;
    const { LA, LB } = comparisonLenses;
    const minSC = Math.min(LA.SC, LB.SC);
    return { a: minSC / LA.SC, b: minSC / LB.SC };
  }, [comparisonLenses, scaleMode]);

  /* ── Per-lens slider values from shared positions ── */
  const zoomPair = useMemo(() => {
    if (!isComparisonOk(comparisonLenses)) return null;
    return computeZoomPair(sharedZoomT, comparisonLenses.LA, comparisonLenses.LB);
  }, [sharedZoomT, comparisonLenses]);

  const focusPair = useMemo(() => {
    if (!isComparisonOk(comparisonLenses)) return null;
    return computeFocusPair(sharedFocusT, comparisonLenses.LA, comparisonLenses.LB, zoomPair?.zoomA, zoomPair?.zoomB);
  }, [sharedFocusT, comparisonLenses, zoomPair]);

  const aperturePair = useMemo(() => {
    if (!isComparisonOk(comparisonLenses)) return null;
    return computeAperturePair(
      sharedStopdownT,
      comparisonLenses.LA,
      comparisonLenses.LB,
      zoomPair?.zoomA,
      zoomPair?.zoomB,
    );
  }, [sharedStopdownT, comparisonLenses, zoomPair]);

  const movementPair = useMemo(() => {
    if (!isComparisonOk(comparisonLenses)) return null;
    return computeMovementPair(sharedShiftMm, sharedTiltDeg, comparisonLenses.LA, comparisonLenses.LB);
  }, [sharedShiftMm, sharedTiltDeg, comparisonLenses]);

  /* ── Header height alignment for comparison panels ── */
  const [headerHeights, setHeaderHeights] = useState<Record<string, number>>({ a: 0, b: 0 });

  const handleHeaderHeight = useCallback((panelId: string, height: number) => {
    setHeaderHeights((prev) => (prev[panelId] === height ? prev : { ...prev, [panelId]: height }));
  }, []);

  const maxHeaderHeight = Math.max(headerHeights.a, headerHeights.b);

  return {
    comparisonLenses,
    scaleRatios,
    focusPair,
    aperturePair,
    zoomPair,
    movementPair,
    handleHeaderHeight,
    maxHeaderHeight,
  };
}
