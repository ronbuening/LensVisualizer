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
  fieldMapShiftGeometry,
  radialProfile,
  type AnalysisComputationContext,
  type FieldMapShiftProfile,
  type RadialProfile,
} from "../../../../optics/analysis.js";
import { assessMtfDataLimitations } from "../../../../optics/mtf.js";
import { isFiniteOnlyFocus, stopInnerBlockedSemiDiameter } from "../../../../optics/optics.js";
import type { PreparedOpticalState } from "../../../../optics/types.js";
import type { MtfDataLimitation } from "../../../../types/mtf.js";
import type { RuntimeLens } from "../../../../types/optics.js";
import { resolveMtfPreferences } from "../../../../utils/state/mtfPreferences.js";
import { useSharedMtfPreferences } from "../../../../utils/state/useSharedMtfPreferences.js";
import { useAnalysisJob, useTabAnalysisRequest } from "../../../hooks/useAnalysisJob.js";
import { useMtfComputation } from "../../../hooks/useMtfComputation.js";
import { useMtfDataWarning } from "../../../hooks/useMtfDataWarning.js";
import type { AnalysisDrawerInputs } from "../../../layout/lensDiagram/analysisTabRenderers.js";
import { distortionCornerUnavailableReason } from "../distortionCorner.js";
import { annulusZoneCurveNote, fieldCurvaturePlotFields, FIELD_CURVATURE_UNAVAILABLE } from "../FieldCurvaturePlot.js";
import { formatLateralColorCoverage } from "../chromaticChartUtils.js";
import { vignettingCoverageNote, vignettingUnavailableNote } from "../vignettingCoverage.js";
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
const TILT_NOTE =
  "The field map is not available with tilt yet: a tilted lens's field is not the same in every direction around its axis.";
const SHIFT_DISTORTION_NOTE =
  "Not mapped with shift applied: the Distortion tab then measures a scene-locked residual, which has no fixed place on the frame.";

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
 * @returns one layer per selected measure, in the same order, the MTF data warning while an MTF layer is drawn, and
 *   where a shifted lens's axis lands on the frame (null when the lens is centred or tilted)
 */
export default function useFieldMapLayers(
  { L, preparedState, analysisContext, inputs }: FieldMapLayerInput,
  metricIds: readonly (FieldMapMetricId | null)[],
  mtfFrequency: number,
): {
  layers: (FieldMapLayer | null)[];
  mtfWarning: FieldMapMtfWarning | null;
  shiftAxis: { xMm: number; yMm: number } | null;
} {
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
  const obstructedStop = stopInnerBlockedSemiDiameter(L) > 0;
  const metrics = metricIds.map((id) => (id ? fieldMapMetric(id, obstructedStop) : null));
  const perspectiveContext = request.perspectiveTraceContext;
  const moved = request.pose?.active ?? false;
  // A pure shift keeps the field radial about the axis, which lands off the frame centre.
  const shiftGeometry = useMemo(
    () => (moved && perspectiveContext ? fieldMapShiftGeometry(perspectiveContext) : null),
    [moved, perspectiveContext],
  );
  const reasonFor = (metric: FieldMapMetric): string | null => {
    if (moved && !shiftGeometry) return TILT_NOTE;
    if (moved && metric.family === "distortion") return SHIFT_DISTORTION_NOTE;
    return analysisSectionAvailability(metric.section, perspectiveContext, L).reason;
  };
  const wanted = (family: FieldMapFamily) =>
    metrics.some((metric) => metric?.family === family && reasonFor(metric) === null);
  // A job is requested only while a selected, available measure reads it; undefined leaves it idle.
  const centredRequest = (needed: boolean) => (needed && !moved ? request : undefined);
  const shiftedRequest = (needed: boolean) => (needed && moved ? request : undefined);

  const vignetting = useAnalysisJob("computeVignettingCurve", centredRequest(wanted("vignetting")));
  // Place the vignetting tab's angle samples on the same height branch as the distortion tab.
  const distortion = useAnalysisJob(
    "computeDistortionCurve",
    centredRequest(wanted("distortion") || wanted("vignetting")),
  );
  const fieldCurvature = useAnalysisJob("computeFieldCurvatureBundle", centredRequest(wanted("fieldCurvature")));
  const chromatic = useAnalysisJob("computeChromaticAnalysis", centredRequest(wanted("chromatic")));
  const shiftVignetting = useAnalysisJob("computeFieldMapShiftVignetting", shiftedRequest(wanted("vignetting")));
  const shiftFieldCurvature = useAnalysisJob(
    "computeFieldMapShiftFieldCurvature",
    shiftedRequest(wanted("fieldCurvature")),
  );
  const shiftChromatic = useAnalysisJob("computeFieldMapShiftChromatic", shiftedRequest(wanted("chromatic")));

  const [storedPreferences] = useSharedMtfPreferences();
  const preferences = resolveMtfPreferences(storedPreferences, L.isZoom && !isFiniteOnlyFocus(L));
  const { spectrum, options, support, diffractionUnavailable } = useMtfChartRequest(
    preparedState,
    request,
    preferences,
  );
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

  const distortionResult = distortion.data;
  const fieldCurvatureResult = fieldCurvature.data?.fieldCurvature;
  const annularFieldEnd =
    fieldCurvatureResult?.reference === "annulus-zone"
      ? fieldCurvaturePlotFields(fieldCurvatureResult, "annulus-zone").plotFields.at(-1)
      : undefined;
  const fieldCurvatureLimit = annularFieldEnd
    ? annulusZoneCurveNote(annularFieldEnd.fieldFraction, fieldCurvatureResult?.annulusZoneEndReason)
    : null;
  const referenceLimit =
    L.isFoldedOptics && distortionResult?.fieldReference && distortionResult.corner.status !== "reached"
      ? distortionCornerUnavailableReason(distortionResult)
      : null;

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
    // With shift applied, the moved tab's fixed-sensor samples are placed by their distance from the axis.
    const shifted = <Measure extends string>(
      job: { data: FieldMapShiftProfile<Measure> | null | undefined; pending: boolean },
      measure: Measure,
    ): FieldMapLayer => {
      if (job.data === null) return unavailable(NO_USABLE_SAMPLES);
      return drawn(
        job.data &&
          radialProfile(
            job.data.nodes.map((node) => ({
              radiusMm: node.radiusMm,
              value: node.values[measure],
              fieldAngleDeg: node.fieldAngleDeg,
            })),
          ),
        job.pending,
      );
    };

    switch (metric.id) {
      case "mtfSagittal":
      case "mtfTangential": {
        const methodLabel = diffractionUnavailable ? " · Geometric" : "";
        const label = `${metric.label} ${mtfFrequency} lp/mm${methodLabel}`;
        if (!support.available) return { ...unavailable(support.message), label };
        if (mtf.error) return { ...unavailable(mtf.error), label };
        const axis = metric.id === "mtfSagittal" ? "sagittal" : "tangential";
        const layer = drawn(
          mtfResult ? mtfFieldMapProfile(mtfResult, mtfFrequency, axis) : undefined,
          mtf.running,
          mtf.stale,
        );
        // While fields are still arriving, too few samples is a state in progress, not a result.
        const coverage = L.isFoldedOptics ? mtfLimitations.find(({ kind }) => kind === "short-field")?.text : undefined;
        return { ...layer, label, note: mtf.running && !layer.profile ? null : (coverage ?? layer.note) };
      }
      case "astigmatism":
      case "tangentialFocus":
      case "sagittalFocus": {
        if (moved) return shifted(shiftFieldCurvature, metric.id);
        if (fieldCurvature.data && !fieldCurvatureResult) {
          return unavailable(L.isFoldedOptics ? FIELD_CURVATURE_UNAVAILABLE : NO_USABLE_SAMPLES);
        }
        const layer = drawn(
          fieldCurvatureResult ? fieldCurvatureFieldMapProfile(fieldCurvatureResult, metric.id) : undefined,
          fieldCurvature.pending,
        );
        return fieldCurvatureLimit ? { ...layer, note: fieldCurvatureLimit } : layer;
      }
      case "illumination":
      case "unvignetted": {
        if (moved) return shifted(shiftVignetting, metric.id);
        const curve = vignetting.data;
        if (curve && !curve.available) {
          return unavailable(L.isFoldedOptics ? vignettingUnavailableNote(curve, true) : NO_USABLE_SAMPLES);
        }
        if (L.isFoldedOptics && (vignetting.pending || distortion.pending)) {
          // The two worker replies can arrive separately, so wait for their common optical state.
          return drawn(undefined, true);
        }
        const measure = metric.id === "illumination" ? "relativeIllumination" : "unvignettedFraction";
        const layer = drawn(
          curve && distortionResult
            ? vignettingFieldMapProfile(curve, distortionResult, measure, L.isFoldedOptics)
            : undefined,
          vignetting.pending || distortion.pending,
        );
        if (!L.isFoldedOptics || !curve || !distortionResult) return layer;
        const note = vignettingCoverageNote(curve, metric.id === "illumination");
        return { ...layer, note: [referenceLimit, note].filter(Boolean).join(" ") || layer.note };
      }
      case "distortion": {
        const layer = drawn(
          distortionResult ? distortionFieldMapProfile(distortionResult) : undefined,
          distortion.pending,
        );
        return referenceLimit ? { ...layer, note: referenceLimit } : layer;
      }
      case "lateralColor": {
        if (moved) return shifted(shiftChromatic, metric.id);
        const lateral = chromatic.data?.lateralColor;
        if (chromatic.data && !lateral) return unavailable(NO_USABLE_SAMPLES);
        const layer = drawn(lateral ? lateralColorFieldMapProfile(lateral) : undefined, chromatic.pending);
        const coverage = lateral?.reference ? formatLateralColorCoverage(lateral) : [];
        return coverage.length ? { ...layer, note: `${coverage.join("; ")}.` } : layer;
      }
      default:
        return unavailable(NO_USABLE_SAMPLES);
    }
  });
  const mtfDrawn = layers.some((layer) => layer?.metric.family === "mtf" && layer.profile);
  return {
    layers,
    mtfWarning: mtfDrawn && mtfLimitations.length ? { limitations: mtfLimitations, acknowledged, acknowledge } : null,
    shiftAxis: shiftGeometry?.axis ?? null,
  };
}
