/**
 * Tab overlays — what each analysis tab draws when both lenses share one chart, and the headline numbers it lists.
 *
 * Each reader turns one lens's analysis result into chart series and scorecard values. Field positions are given as
 * a share of each lens's own field, so centre, mid-field and edge line up between lenses of different coverage.
 * Nothing is computed here beyond picking values out of the results.
 */
import {
  vignettingEdgeReason,
  vignettingObjectNote,
  vignettingUnavailableNote,
} from "../../components/display/analysis/vignettingCoverage.js";
import { annulusZoneCurveNote } from "../../components/display/analysis/FieldCurvaturePlot.js";
import type { AnalysisResult } from "../../components/hooks/analysisWorkerClient.js";
import type {
  ComparisonLineAxes,
  ComparisonLineSeries,
} from "../../components/display/analysis/charts/ComparisonLineChart.js";
import type { ChartPoint } from "../../components/display/analysis/charts/chartMath.js";
import { exitPupilCoverageNote } from "../../components/display/analysis/pupilCoverageNote.js";
import {
  distortionBasis,
  distortionEdgeCoverage,
  sphericalAberrationMetric,
  vignettingBasis,
  type ScorecardFormat,
  type ScorecardMetric,
} from "./scorecard.js";
import {
  distortionCornerAvailable,
  distortionCornerUnavailableReason,
} from "../../components/display/analysis/distortionCorner.js";
import { analysisReasonText } from "../../components/display/analysis/analysisReasonText.js";
import { sentences } from "../../i18n/lists.js";
import { msg } from "../../i18n/viewerMsg.js";

export interface TabOverlayMetric {
  id: string;
  label: string;
  format: ScorecardFormat;
  digits?: number;
}

/** One lens's contribution: its curves per chart and its values per metric, or why it has none. */
export type TabOverlayReading =
  | { series: Record<string, ComparisonLineSeries[]>; metrics: Record<string, ScorecardMetric>; notice?: string }
  | { unavailable: string };

export interface TabOverlaySpec {
  charts: ReadonlyArray<ComparisonLineAxes & { id: string }>;
  metrics: readonly TabOverlayMetric[];
}

const FIELD_SHARE = msg("compare.axis.fieldShare");
const FIELD_CAPTION = msg("compare.caption.fieldShare");
const percentTick = (value: number) => `${value.toFixed(0)}%`;
const signed = (digits: number, unit: string) => (value: number) =>
  `${value > 0 ? "+" : value < 0 ? "−" : ""}${Math.abs(value).toFixed(digits)}${unit}`;
const plain = (digits: number, unit: string) => (value: number) => `${value.toFixed(digits)}${unit}`;
const value = (number: number | null | undefined, reason?: string): NonNullable<ScorecardMetric> => ({
  value: typeof number === "number" && Number.isFinite(number) ? number : null,
  reason,
});
/**
 * @param metric - a maximum over field samples
 * @param maxima - the magnitude at each field the maximum is taken over
 * @returns the metric with the farthest of those fields as its coverage; unchanged when it has no value
 */
const coveredMaximum = (
  metric: ScorecardMetric,
  maxima: ReadonlyArray<{ fraction: number; value: number }>,
): ScorecardMetric =>
  !metric || metric.value === null || !maxima.length
    ? metric
    : { ...metric, coverage: { fraction: Math.max(...maxima.map((field) => field.fraction)), maxima } };

export const DISTORTION_OVERLAY: TabOverlaySpec = {
  charts: [
    {
      id: "distortion",
      title: msg("fieldMap.measure.distortion"),
      xLabel: msg("distortion.chart.xAxis"),
      yLabel: msg("distortion.chart.yAxis"),
      xFormat: percentTick,
      yFormat: signed(2, "%"),
      yRange: "symmetric",
      yExtent: 0.5,
      caption: msg("compare.caption.distortion"),
    },
  ],
  metrics: [
    { id: "edge", label: msg("compare.metric.edgeDistortion"), format: "percent", digits: 2 },
    { id: "angle", label: msg("compare.metric.edgeAngle"), format: "deg" },
    { id: "height", label: msg("compare.metric.edgeHeight"), format: "mm" },
  ],
};

/**
 * @param curve - one lens's distortion curve
 * @returns its distortion against image height, and its edge values
 */
export function readDistortionOverlay(curve: AnalysisResult<"computeDistortionCurve">): TabOverlayReading {
  const edge = curve.samples.at(-1);
  if (!edge || curve.samples.length < 2) return { unavailable: msg("compare.reason.noDistortion") };
  const reached = distortionCornerAvailable(curve);
  const reason = distortionCornerUnavailableReason(curve);
  const basis = distortionBasis(curve);
  const coverage = distortionEdgeCoverage(curve);
  return {
    series: {
      distortion: [
        {
          key: "distortion",
          label: msg(
            curve.fieldReference?.kind === "annulus-pair"
              ? "compare.series.zoneDistortion"
              : "fieldMap.measure.distortion",
          ),
          points: curve.samples.map((sample) => ({
            x: sample.normalizedImageHeight * 100,
            y: sample.distortionPercent,
          })),
        },
      ],
    },
    metrics: {
      edge: reached ? { ...value(edge.distortionPercent), basis, coverage } : value(null, reason),
      // The edge sample's angle and height follow the same ray, but not the ideal projection.
      angle:
        reached || !curve.fieldReference
          ? { ...value(edge.fieldAngleDeg), basis: basis[0], coverage }
          : value(null, reason),
      height:
        reached || !curve.fieldReference
          ? { ...value(Math.abs(edge.imageHeight)), basis: basis[0], coverage }
          : value(null, reason),
    },
  };
}

export const VIGNETTING_OVERLAY: TabOverlaySpec = {
  charts: [
    {
      id: "illumination",
      title: msg("compare.title.vignetting"),
      xLabel: FIELD_SHARE,
      yLabel: msg("vignetting.chart.yAxis"),
      xFormat: percentTick,
      yFormat: plain(2, ""),
      yRange: "from-zero",
      yExtent: 1,
      caption: FIELD_CAPTION,
    },
  ],
  metrics: [
    { id: "unvignetted", label: msg("vignetting.edgeUnvignetted"), format: "share" },
    { id: "relative", label: msg("compare.metric.edgeIllumination"), format: "share" },
    { id: "angle", label: msg("compare.metric.edgeAngle"), format: "deg" },
  ],
};

const AXIAL_SHARE_METRIC: TabOverlayMetric = {
  id: "axialShare",
  label: msg("compare.metric.edgeAxialShare"),
  format: "share",
};

/**
 * Select comparison rows for the share denominators and obstruction figures present in the curves.
 *
 * @param curves - each lens's vignetting curve, undefined until it resolves
 * @returns the comparison chart and applicable metric rows
 */
export function vignettingOverlaySpec(
  curves: ReadonlyArray<AnalysisResult<"computeVignettingCurve"> | undefined>,
): TabOverlaySpec {
  if (!curves.some((curve) => curve?.shareRelativeToAxis)) return VIGNETTING_OVERLAY;
  const [chart] = VIGNETTING_OVERLAY.charts;
  return {
    charts: [
      {
        ...chart,
        caption: sentences([FIELD_CAPTION, msg("compare.caption.vignettingZone")]),
      },
    ],
    metrics: [
      ...VIGNETTING_OVERLAY.metrics.filter(
        (metric) =>
          metric.id !== "unvignetted" || curves.some((curve) => curve?.available && !curve.shareRelativeToAxis),
      ),
      AXIAL_SHARE_METRIC,
      ...(curves.some((curve) => curve?.obstruction)
        ? ([
            {
              id: "nominalObstruction",
              label: msg(
                curves.some((curve) => (curve?.obstruction?.nominalObstructedFraction ?? 0) > 1)
                  ? "vignetting.obstructionOver"
                  : "vignetting.obstruction",
              ),
              format: "share",
            },
            { id: "axialOpen", label: msg("vignetting.axialOpen"), format: "share" },
          ] as const)
        : []),
    ],
  };
}

/**
 * @param curve - one lens's vignetting curve
 * @returns its unvignetted share and relative illumination against field, its edge values, and a notice when its rays
 *   come from infinity at close focus
 */
export function readVignettingOverlay(curve: AnalysisResult<"computeVignettingCurve">): TabOverlayReading {
  const edge = curve.samples.at(-1);
  if (!curve.available || !edge || curve.samples.length < 2) {
    return {
      unavailable:
        curve.reason === "tilted-image-plane" ? vignettingUnavailableNote(curve) : msg("compare.reason.noVignetting"),
    };
  }
  const points = (read: (sample: (typeof curve.samples)[number]) => number | null): ChartPoint[] =>
    curve.samples.map((sample) => {
      const y = read(sample);
      return y === null ? null : { x: sample.fieldFraction * 100, y };
    });
  const share = (fraction: number | null, reason?: string) => value(fraction === null ? null : fraction * 100, reason);
  const axial = curve.shareRelativeToAxis;
  const unavailable = value(null, msg("compare.reason.otherMetric"));
  const basis = vignettingBasis(curve);
  const notice = vignettingObjectNote(curve);
  return {
    ...(notice && { notice }),
    series: {
      illumination: [
        {
          key: axial ? "axialShare" : "unvignetted",
          label: msg(axial ? "compare.series.axialShare" : "vignetting.chart.unvignetted"),
          endLabel: msg(axial ? "compare.end.share" : "compare.end.unvignetted"),
          points: points((sample) => sample.unvignettedFraction),
        },
        {
          key: "relative",
          label: msg("fieldMap.measure.illumination"),
          endLabel: msg("compare.end.relative"),
          points: points((sample) => sample.relativeIllumination),
        },
      ],
    },
    metrics: {
      unvignetted: axial ? unavailable : { ...share(edge.unvignettedFraction), basis },
      axialShare: axial ? { ...share(edge.unvignettedFraction), basis } : unavailable,
      relative: {
        ...share(
          edge.relativeIllumination,
          axial && edge.relativeIllumination === null ? vignettingEdgeReason(curve) : undefined,
        ),
        basis,
      },
      nominalObstruction: curve.obstruction ? share(curve.obstruction.nominalObstructedFraction) : unavailable,
      axialOpen: curve.obstruction ? { ...share(curve.obstruction.axialOpenFraction), basis } : unavailable,
      angle: value(edge.fieldAngleDeg),
    },
  };
}

export const PUPIL_OVERLAY: TabOverlaySpec = {
  charts: [
    {
      id: "shift",
      title: msg("compare.title.pupilShift"),
      xLabel: FIELD_SHARE,
      yLabel: msg("vignetting.pupils.yAxis"),
      xFormat: percentTick,
      yFormat: signed(3, " mm"),
      yRange: "symmetric",
      yExtent: 0.01,
      caption: FIELD_CAPTION,
    },
  ],
  metrics: [
    { id: "entrance", label: msg("compare.metric.entranceShift"), format: "mm", digits: 3 },
    { id: "exit", label: msg("compare.metric.exitShift"), format: "mm", digits: 3 },
    { id: "position", label: msg("compare.metric.entranceFromStop"), format: "mm" },
  ],
};

/**
 * @param profiles - one lens's entrance- and exit-pupil profiles
 * @returns both pupils' shift against field, and the largest shifts
 */
export function readPupilOverlay(profiles: AnalysisResult<"computeBothPupilAberrationProfiles">): TabOverlayReading {
  if (profiles.ep.samples.length < 2) return { unavailable: msg("compare.reason.collimated") };
  const { maxAbsXpShiftMm } = profiles;
  const telecentric = maxAbsXpShiftMm !== null && !Number.isFinite(profiles.xp.paraxialXpZRelLastSurf);
  let hasMissingSamples = false;
  const exitPoints = telecentric
    ? null
    : profiles.xp.samples.map((sample) => {
        if (sample.xpShiftMm === null) {
          hasMissingSamples = true;
          return null;
        }
        return { x: sample.fieldFrac * 100, y: sample.xpShiftMm };
      });
  const notice = hasMissingSamples ? exitPupilCoverageNote(profiles.xp.samples) : null;
  return {
    ...(notice ? { notice } : {}),
    series: {
      shift: [
        {
          key: "entrance",
          label: msg("summary.aperture.entrancePupil"),
          endLabel: msg("compare.end.entrance"),
          points: profiles.ep.samples.map((sample) => ({ x: sample.fieldFrac * 100, y: sample.epShiftMm })),
        },
        ...(exitPoints
          ? [
              {
                key: "exit",
                label: msg("compare.series.exitPupil"),
                endLabel: msg("compare.end.exit"),
                points: exitPoints,
              },
            ]
          : []),
      ],
    },
    metrics: {
      entrance: value(profiles.maxAbsEpShiftMm),
      exit: telecentric
        ? value(null, msg("compare.reason.telecentric"))
        : maxAbsXpShiftMm === null
          ? value(null, msg("compare.reason.noExitShift"))
          : coveredMaximum(
              {
                ...value(maxAbsXpShiftMm),
                basis: profiles.xp.reference === "annulus-pair" ? "annulus-bisector" : "chief-ray",
              },
              profiles.xp.samples.flatMap(({ fieldFrac, xpShiftMm }) =>
                xpShiftMm === null ? [] : [{ fraction: fieldFrac, value: Math.abs(xpShiftMm) }],
              ),
            ),
      position: value(profiles.ep.paraxialEpZRelStop),
    },
  };
}

export const BREATHING_OVERLAY: TabOverlaySpec = {
  charts: [
    {
      id: "breathing",
      title: msg("compare.metric.focusBreathing"),
      xLabel: msg("compare.axis.focusTravel"),
      yLabel: msg("compare.axis.focalChange"),
      xFormat: percentTick,
      yFormat: signed(2, "%"),
      yRange: "symmetric",
      yExtent: 0.5,
      caption: msg("compare.caption.breathing"),
    },
  ],
  metrics: [
    { id: "near", label: msg("compare.metric.breathingNear"), format: "percent", digits: 2 },
    { id: "farFocal", label: msg("compare.metric.focalFar"), format: "mm" },
    { id: "nearFocal", label: msg("compare.metric.focalNear"), format: "mm" },
  ],
};

/**
 * @param samples - one lens's breathing series or unavailable result; empty for a fixed-focus lens
 * @returns its focal-length change across the focus range
 */
export function readBreathingOverlay(samples: AnalysisResult<"computeFocusBreathingSeries">): TabOverlayReading {
  if ("reason" in samples) return { unavailable: analysisReasonText(samples.reason) };
  const near = samples.at(-1);
  if (!near || samples.length < 2) return { unavailable: msg("compare.reason.noFocus") };
  return {
    series: {
      breathing: [
        {
          key: "breathing",
          label: msg("charts.breathing"),
          points: samples.map((sample) => ({ x: sample.focusT * 100, y: sample.breathingPercent })),
        },
      ],
    },
    metrics: { near: value(near.breathingPercent), farFocal: value(samples[0].efl), nearFocal: value(near.efl) },
  };
}

export const ABERRATIONS_OVERLAY: TabOverlaySpec = {
  charts: [
    {
      id: "spherical",
      title: msg("compare.title.spherical"),
      xLabel: msg("compare.axis.pupilZone"),
      yLabel: msg("compare.axis.transverse"),
      xFormat: percentTick,
      yFormat: signed(1, " µm"),
      yRange: "symmetric",
      yExtent: 1,
    },
    {
      id: "zonal",
      title: msg("compare.title.zonal"),
      xLabel: msg("compare.axis.pupilZone"),
      yLabel: msg("compare.axis.longitudinal"),
      xFormat: percentTick,
      yFormat: signed(1, " µm"),
      yRange: "symmetric",
      yExtent: 1,
      caption: msg("compare.caption.zonal"),
    },
    {
      id: "fieldCurvature",
      title: msg("compare.title.fieldCurvature"),
      xLabel: FIELD_SHARE,
      yLabel: msg("compare.axis.focusShift"),
      xFormat: percentTick,
      yFormat: signed(3, " mm"),
      yRange: "symmetric",
      yExtent: 0.01,
      caption: FIELD_CAPTION,
    },
  ],
  metrics: [
    { id: "longitudinal", label: msg("compare.metric.longitudinalSa"), format: "um" },
    { id: "bestFocusRms", label: msg("compare.metric.bestFocusBlur"), format: "um" },
    { id: "astigmatism", label: msg("compare.metric.astigmatism"), format: "um" },
    { id: "edgeSagittal", label: msg("compare.metric.edgeSagittal"), format: "mm", digits: 3 },
    { id: "edgeTangential", label: msg("compare.metric.edgeTangential"), format: "mm", digits: 3 },
  ],
};

export const ANNULUS_ZONE_ABERRATIONS_OVERLAY: TabOverlaySpec = {
  charts: ABERRATIONS_OVERLAY.charts.map((chart) =>
    chart.id === "fieldCurvature"
      ? {
          ...chart,
          title: msg("compare.title.fieldCurvatureZone"),
          yLabel: msg("charts.focusFromZone"),
          caption: msg("compare.caption.fieldCurvatureZone"),
        }
      : chart,
  ),
  metrics: ABERRATIONS_OVERLAY.metrics,
};

export interface AberrationOverlayInputs {
  spherical: AnalysisResult<"computeSphericalAberration">;
  profile: AnalysisResult<"computeSAProfile">;
  sphericalReason?: string;
  /** Null for a lens whose field curvature is not computed for this state. */
  fieldCurvature: AnalysisResult<"computeFieldCurvatureBundle"> | null;
  /** Why the field-curvature rows are empty, when they are. */
  fieldCurvatureReason?: string;
}

/**
 * @param inputs - one lens's spherical aberration, its zone profile and its field curvature
 * @returns separate longitudinal and transverse series, field curvature and headline metrics
 */
export function readAberrationsOverlay({
  spherical,
  profile,
  sphericalReason,
  fieldCurvature,
  fieldCurvatureReason = msg("compare.reason.noFieldCurvature"),
}: AberrationOverlayInputs): TabOverlayReading {
  const curvature = fieldCurvature?.fieldCurvature ?? null;
  const annular = profile[0]?.reference === "annulus-zone";
  const noRay = sphericalReason ?? msg(annular ? "reasons.noOpenMarginal" : "compare.reason.noMarginal");
  const series = profile.length
    ? [
        {
          key: annular ? "longitudinal" : "transverse",
          label: msg(annular ? "compare.series.fromDatum" : "compare.series.transverse"),
          points: profile.map((zone) => ({
            x: zone.fraction * 100,
            y: (zone.reference === "annulus-zone" ? zone.longitudinalSaMm : zone.transverseSaMm) * 1000,
          })),
        },
      ]
    : [];
  const curve = curvature?.curveFields.filter((field) => field.usable);
  const usableFields = curvature?.fields.filter((field) => field.usable) ?? [];
  const lastField = curve?.at(-1);
  const edgeReason =
    curvature?.reference && curvature.edgeTangentialShiftMm === null
      ? ((curvature.reference === "annulus-zone" && lastField
          ? annulusZoneCurveNote(lastField.fieldFraction, curvature.annulusZoneEndReason)
          : null) ?? msg("compare.reason.noEdgeFocus"))
      : fieldCurvatureReason;
  // A folded edge figure exists only with a usable 100% sample. A sequential one comes from the last usable field
  // in sampling order, which can fall short of 100%.
  const edgeFraction = curvature?.reference ? 1 : usableFields.at(-1)?.fieldFraction;
  const edgeValue = (shift: number | null | undefined): ScorecardMetric => {
    const metric = value(shift, edgeReason);
    return metric.value !== null && edgeFraction !== undefined
      ? { ...metric, coverage: { fraction: edgeFraction, single: true, edge: true } }
      : metric;
  };
  return {
    series: {
      spherical: annular ? [] : series,
      zonal: annular ? series : [],
      fieldCurvature: curvature
        ? (
            [
              ["sagittal", msg("mtf.sagittal"), msg("compare.end.sagittal"), "sagittalShiftMm"],
              ["tangential", msg("compare.series.tangential"), msg("compare.end.tangential"), "tangentialShiftMm"],
            ] as const
          ).map(([key, label, endLabel, field]) => ({
            key,
            label,
            endLabel,
            points: curvature.curveFields.map((sample) =>
              sample.usable ? { x: sample.fieldFraction * 100, y: sample[field] } : null,
            ),
          }))
        : [],
    },
    metrics: {
      longitudinal: sphericalAberrationMetric(spherical, noRay),
      bestFocusRms: value(
        spherical?.bestFocusRmsUm,
        spherical?.bestFocusUnavailableReason ? analysisReasonText(spherical.bestFocusUnavailableReason) : noRay,
      ),
      astigmatism: coveredMaximum(
        value(curvature?.maxAstigmaticDifferenceUm, fieldCurvatureReason),
        (curve?.length ? curve : usableFields).map((field) => ({
          fraction: field.fieldFraction,
          value: Math.abs(field.astigmaticDifferenceUm),
        })),
      ),
      edgeSagittal: edgeValue(curvature?.edgeSagittalShiftMm),
      edgeTangential: edgeValue(curvature?.edgeTangentialShiftMm),
    },
  };
}

export const CHROMATIC_OVERLAY: TabOverlaySpec = {
  charts: [
    {
      id: "lateral",
      title: msg("compare.title.lateralColor"),
      xLabel: FIELD_SHARE,
      yLabel: msg("compare.axis.channelSpread"),
      xFormat: percentTick,
      yFormat: plain(1, " µm"),
      yRange: "from-zero",
      yExtent: 1,
      caption: FIELD_CAPTION,
    },
  ],
  metrics: [
    { id: "lateral", label: msg("chromatic.lateral.max"), format: "um" },
    { id: "longitudinal", label: msg("compare.metric.axialColor"), format: "um" },
    { id: "transverse", label: msg("compare.metric.axialColorTransverse"), format: "um" },
  ],
};

/**
 * @param analysis - one lens's chromatic analysis
 * @returns the spread between its channels' image heights against field, and its axial spreads
 */
export function readChromaticOverlay(analysis: AnalysisResult<"computeChromaticAnalysis">): TabOverlayReading {
  const { lateralColor, longitudinalFocus } = analysis;
  if (!lateralColor && !longitudinalFocus) return { unavailable: msg("compare.reason.noChromatic") };
  const zoneMean = lateralColor?.reference === "annulus-pair";
  // The fields the maximum is taken over: every channel compared there.
  const complete = (lateralColor?.fields ?? []).flatMap((field) =>
    field.usable && field.lateralSpreadUm !== null && field.omittedChannels.length === 0
      ? [{ fraction: field.fieldFraction, value: field.lateralSpreadUm }]
      : [],
  );
  // Both axial spreads are read at one marginal zone of the stop.
  const zoneValue = (spread: number | undefined): ScorecardMetric => {
    const metric = value(spread, msg("compare.reason.noCommonZone"));
    return metric.value !== null && longitudinalFocus
      ? {
          ...metric,
          coverage: { fraction: longitudinalFocus.marginalFraction, single: true, extent: "stop-radius" },
        }
      : metric;
  };
  const lateral = coveredMaximum(
    value(lateralColor?.maxLateralSpreadUm, msg(zoneMean ? "compare.reason.noZoneRays" : "compare.reason.noFullField")),
    complete,
  );
  return {
    series: {
      lateral: lateralColor
        ? [
            {
              key: zoneMean ? "zoneSpread" : "spread",
              label: msg(zoneMean ? "compare.series.zoneLateral" : "compare.title.lateralColor"),
              endLabel: msg(zoneMean ? "compare.end.zoneMean" : "compare.end.lateral"),
              points: lateralColor.fields.map((field) =>
                field.usable && field.lateralSpreadUm !== null
                  ? { x: field.fieldFraction * 100, y: field.lateralSpreadUm }
                  : null,
              ),
            },
          ]
        : [],
    },
    metrics: {
      lateral:
        lateral && lateral.value !== null ? { ...lateral, basis: zoneMean ? "zone-mean" : "chief-ray" } : lateral,
      longitudinal: zoneValue(longitudinalFocus?.longitudinalSpreadUm),
      transverse: zoneValue(longitudinalFocus?.transverseSpreadUm),
    },
  };
}
