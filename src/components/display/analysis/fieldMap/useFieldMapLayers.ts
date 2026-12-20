/**
 * useFieldMapLayers — the profiles behind the field map's selected measures.
 *
 * Each measure is requested through the hook or job its own tab uses, with the tab's request, and only while a
 * selected measure needs it. Nothing is computed here beyond placing those results' samples on the image plane.
 */

import { useMemo } from "react";
import {
  analysisSectionAvailability,
  createAnalysisRequest,
  type AnalysisComputationContext,
  type RadialProfile,
} from "../../../../optics/analysis.js";
import { assessMtfDataLimitations } from "../../../../optics/mtf.js";
import { isFiniteOnlyFocus } from "../../../../optics/optics.js";
import type { PreparedOpticalState } from "../../../../optics/types.js";
import type { MtfDataLimitation } from "../../../../types/mtf.js";
import type { RuntimeLens } from "../../../../types/optics.js";
import { resolveMtfPreferences } from "../../../../utils/state/mtfPreferences.js";
import { useSharedMtfPreferences } from "../../../../utils/state/useSharedMtfPreferences.js";
import { useAnalysisJob, useTabAnalysisRequest } from "../../../hooks/useAnalysisJob.js";
import { useMtfComputation } from "../../../hooks/useMtfComputation.js";
import { useMtfDataWarning } from "../../../hooks/useMtfDataWarning.js";
import type { AnalysisDrawerInputs } from "../../../layout/lensDiagram/analysisTabRenderers.js";
import { useMtfChartRequest } from "../mtf/useMtfTabModel.js";
import {
  distortionFieldMapProfile,
  fieldCurvatureFieldMapProfile,
  fieldMapMetric,
  lateralColorFieldMapProfile,
  mtfFieldMapProfile,
  vignettingFieldMapProfile,
  type FieldMapFamily,
  type FieldMapMetric,
  type FieldMapMetricId,
} from "./fieldMapMetrics.js";

export interface FieldMapLayerInput {
  L: RuntimeLens;
  preparedState: PreparedOpticalState;
  analysisContext?: AnalysisComputationContext;
  inputs: AnalysisDrawerInputs;
}

/** One selected measure, ready to draw or with the reason it cannot be. */
export interface FieldMapLayer {
  metric: FieldMapMetric;
  /** Display label, with the MTF frequency where it applies. */
  label: string;
  /** The measure across the image plane; null while pending or unavailable. */
  profile: RadialProfile | null;
  pending: boolean;
  /** The profile belongs to an earlier slider state while its replacement computes. */
  stale: boolean;
  /** Why there is nothing to draw, in the words of the measure's own tab where it has them. */
  note: string | null;
}

const NO_USABLE_SAMPLES = "Not enough usable field samples to map at this lens state.";
const MOVEMENT_NOTE = "The field map is not available while tilt or shift is active yet.";

/** The MTF tab's data warning for the mapped result; the map stays covered until the reader dismisses it. */
export interface FieldMapMtfWarning {
  limitations: readonly MtfDataLimitation[];
  acknowledged: boolean;
  acknowledge: () => void;
}

/**
 * @param input - the tab renderer's lens, prepared state and controls
 * @param metricIds - selected measures in layer order; null for an empty layer
 * @param mtfFrequency - spatial frequency the MTF measures are read at, in lp/mm
 * @returns one layer per selected measure, in the same order, and the MTF data warning while an MTF layer is drawn
 */
export default function useFieldMapLayers(
  { L, preparedState, analysisContext, inputs }: FieldMapLayerInput,
  metricIds: readonly (FieldMapMetricId | null)[],
  mtfFrequency: number,
): { layers: (FieldMapLayer | null)[]; mtfWarning: FieldMapMtfWarning | null } {
  const sharedRequest = useTabAnalysisRequest(analysisContext);
  const request = useMemo(
    () =>
      sharedRequest ??
      createAnalysisRequest({
        preparedState,
        dynamicEFL: inputs.dynamicEFL,
        currentEPSD: inputs.currentEPSD,
        currentPhysStopSD: inputs.currentPhysStopSD,
        fieldGeometry: inputs.fieldGeometry,
      }),
    [
      sharedRequest,
      preparedState,
      inputs.dynamicEFL,
      inputs.currentEPSD,
      inputs.currentPhysStopSD,
      inputs.fieldGeometry,
    ],
  );
  const metrics = metricIds.map((id) => (id ? fieldMapMetric(id) : null));
  const moved = request.pose?.active ?? false;
  const reasonFor = (metric: FieldMapMetric): string | null =>
    moved ? MOVEMENT_NOTE : analysisSectionAvailability(metric.section, request.perspectiveTraceContext, L).reason;
  const wanted = (family: FieldMapFamily) =>
    metrics.some((metric) => metric?.family === family && reasonFor(metric) === null);
  // A job is requested only while a selected, available measure reads it; undefined leaves it idle.
  const jobRequest = (needed: boolean) => (needed ? request : undefined);

  const vignetting = useAnalysisJob("computeVignettingCurve", jobRequest(wanted("vignetting")));
  // The vignetting curve has no image heights of its own; the distortion curve's chief rays place its fields.
  const distortion = useAnalysisJob("computeDistortionCurve", jobRequest(wanted("distortion") || wanted("vignetting")));
  const fieldCurvature = useAnalysisJob("computeFieldCurvatureBundle", jobRequest(wanted("fieldCurvature")));
  const chromatic = useAnalysisJob("computeChromaticAnalysis", jobRequest(wanted("chromatic")));

  const [storedPreferences] = useSharedMtfPreferences();
  const preferences = resolveMtfPreferences(storedPreferences, L.isZoom && !isFiniteOnlyFocus(L));
  const { spectrum, options, support } = useMtfChartRequest(preparedState, request, preferences);
  const mtf = useMtfComputation(L, wanted("mtf") && support.available ? request : null, options);
  const mtfResult = support.available ? mtf.result : null;
  const mtfLimitations = useMemo(
    () =>
      assessMtfDataLimitations(preparedState, {
        preferredSpectrum: preferences.spectrum,
        wavelengthNm: preferences.wavelengthNm,
        spectrum: spectrum.spectrum,
        referenceWavelengthNm: support.referenceWavelengthNm,
        result: mtfResult,
        fieldFractions: options.fieldFractions,
      }),
    [
      preparedState,
      preferences.spectrum,
      preferences.wavelengthNm,
      spectrum.spectrum,
      support.referenceWavelengthNm,
      mtfResult,
      options.fieldFractions,
    ],
  );
  const [acknowledged, acknowledge] = useMtfDataWarning(L.source.key, mtfLimitations);

  const layers = metrics.map((metric): FieldMapLayer | null => {
    if (!metric) return null;
    const base = { metric, label: metric.label, pending: false, stale: false };
    const unavailable = (note: string): FieldMapLayer => ({ ...base, profile: null, note });
    const drawn = (profile: RadialProfile | undefined, pending: boolean, stale = false): FieldMapLayer => {
      if (!profile) return { ...base, profile: null, pending: true, note: null };
      const usable = profile.nodes.filter((node) => node.value !== null).length >= 2;
      return { ...base, profile: usable ? profile : null, pending, stale, note: usable ? null : NO_USABLE_SAMPLES };
    };
    const reason = reasonFor(metric);
    if (reason) return unavailable(reason);

    switch (metric.id) {
      case "mtfSagittal":
      case "mtfTangential": {
        const label = `${metric.label} ${mtfFrequency} lp/mm`;
        if (!support.available) return { ...unavailable(support.message), label };
        if (mtf.error) return { ...unavailable(mtf.error), label };
        const axis = metric.id === "mtfSagittal" ? "sagittal" : "tangential";
        const layer = drawn(
          mtfResult ? mtfFieldMapProfile(mtfResult, mtfFrequency, axis) : undefined,
          mtf.running,
          mtf.stale,
        );
        // While fields are still arriving, too few samples is a state in progress, not a result.
        return { ...layer, label, ...(mtf.running && !layer.profile ? { pending: true, note: null } : {}) };
      }
      case "astigmatism":
      case "tangentialFocus":
      case "sagittalFocus": {
        const result = fieldCurvature.data?.fieldCurvature;
        if (fieldCurvature.data && !result) return unavailable(NO_USABLE_SAMPLES);
        return drawn(result ? fieldCurvatureFieldMapProfile(result, metric.id) : undefined, fieldCurvature.pending);
      }
      case "illumination":
      case "unvignetted": {
        const curve = vignetting.data;
        if (curve && !curve.available) return unavailable(NO_USABLE_SAMPLES);
        const measure = metric.id === "illumination" ? "relativeIllumination" : "unvignettedFraction";
        return drawn(
          curve && distortion.data ? vignettingFieldMapProfile(curve, distortion.data, measure) : undefined,
          vignetting.pending || distortion.pending,
        );
      }
      case "distortion":
        return drawn(distortion.data ? distortionFieldMapProfile(distortion.data) : undefined, distortion.pending);
      case "lateralColor": {
        const lateral = chromatic.data?.lateralColor;
        if (chromatic.data && !lateral) return unavailable(NO_USABLE_SAMPLES);
        return drawn(lateral ? lateralColorFieldMapProfile(lateral) : undefined, chromatic.pending);
      }
      default:
        return unavailable(NO_USABLE_SAMPLES);
    }
  });
  const mtfDrawn = layers.some((layer) => layer?.metric.family === "mtf" && layer.profile);
  return {
    layers,
    mtfWarning: mtfDrawn && mtfLimitations.length ? { limitations: mtfLimitations, acknowledged, acknowledge } : null,
  };
}
