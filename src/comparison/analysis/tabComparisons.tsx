/**
 * Comparison bodies for the tabs drawn as lines against one x value: each reads its analysis per lens and hands the
 * readings to the shared overlay layout. Coma shares its settings between the two lenses and stays side by side.
 */
import { useMemo, useState } from "react";
import {
  ComaDetailFieldControl,
  ComaSharedStateContext,
  type ComaDetailFieldSelection,
  type ComaSectionId,
} from "../../components/display/analysis/ComaTab.js";
import { annularStopZone, wideOpenStopAtZoom } from "../../optics/optics.js";
import { analysisSectionAvailability } from "../../optics/analysis.js";
import type { ComparisonTabProps } from "./comparisonTabs.js";
import FallbackComparison from "./FallbackComparison.js";
import OverlayComparison, { useOverlayJob } from "./OverlayComparison.js";
import { edgeDistortionLabel } from "./scorecard.js";
import {
  ABERRATIONS_OVERLAY,
  ANNULUS_ZONE_ABERRATIONS_OVERLAY,
  BREATHING_OVERLAY,
  CHROMATIC_OVERLAY,
  DISTORTION_OVERLAY,
  PUPIL_OVERLAY,
  vignettingOverlaySpec,
  readAberrationsOverlay,
  readBreathingOverlay,
  readChromaticOverlay,
  readDistortionOverlay,
  readPupilOverlay,
  readVignettingOverlay,
  type TabOverlayReading,
} from "./tabOverlays.js";
import { analysisReasonText } from "../../components/display/analysis/analysisReasonText.js";

export function DistortionComparison(props: ComparisonTabProps) {
  const a = useOverlayJob(props, "a", "computeDistortionCurve");
  const b = useOverlayJob(props, "b", "computeDistortionCurve");
  const readings = [a && readDistortionOverlay(a), b && readDistortionOverlay(b)] as const;
  const zoneMean = [a, b].some((curve) => curve?.fieldReference?.kind === "annulus-pair");
  const edge = readings.map((reading) => (reading && "metrics" in reading ? reading.metrics.edge : undefined));
  const spec = zoneMean
    ? {
        ...DISTORTION_OVERLAY,
        charts: DISTORTION_OVERLAY.charts.map((chart) => ({
          ...chart,
          caption: `${chart.caption} Zone-mean distortion includes coma from the two annulus rays. Clear stops use the real chief ray.`,
        })),
        metrics: DISTORTION_OVERLAY.metrics.map((metric) =>
          metric.id === "edge" ? { ...metric, label: edgeDistortionLabel(true, [edge[0], edge[1]]) } : metric,
        ),
      }
    : DISTORTION_OVERLAY;
  return <OverlayComparison {...props} spec={spec} readings={readings} />;
}

export function VignettingComparison(props: ComparisonTabProps) {
  const a = useOverlayJob(props, "a", "computeVignettingCurve");
  const b = useOverlayJob(props, "b", "computeVignettingCurve");
  return (
    <OverlayComparison
      {...props}
      spec={vignettingOverlaySpec([a, b])}
      readings={[a && readVignettingOverlay(a), b && readVignettingOverlay(b)]}
    />
  );
}

export function PupilComparison(props: ComparisonTabProps) {
  const a = useOverlayJob(props, "a", "computeBothPupilAberrationProfiles");
  const b = useOverlayJob(props, "b", "computeBothPupilAberrationProfiles");
  return (
    <OverlayComparison
      {...props}
      spec={PUPIL_OVERLAY}
      readings={[a && readPupilOverlay(a), b && readPupilOverlay(b)]}
    />
  );
}

export function BreathingComparison(props: ComparisonTabProps) {
  const a = useOverlayJob(props, "a", "computeFocusBreathingSeries");
  const b = useOverlayJob(props, "b", "computeFocusBreathingSeries");
  return (
    <OverlayComparison
      {...props}
      spec={BREATHING_OVERLAY}
      readings={[a && readBreathingOverlay(a), b && readBreathingOverlay(b)]}
    />
  );
}

export function ChromaticComparison(props: ComparisonTabProps) {
  const a = useOverlayJob(props, "a", "computeChromaticAnalysis");
  const b = useOverlayJob(props, "b", "computeChromaticAnalysis");
  const zoneMean = [a, b].some((analysis) => analysis?.lateralColor?.reference === "annulus-pair");
  const spec = zoneMean
    ? {
        ...CHROMATIC_OVERLAY,
        charts: CHROMATIC_OVERLAY.charts.map((chart) => ({
          ...chart,
          caption: `${chart.caption} Zone-mean lateral color includes the annulus pair's chromatic coma. Clear stops use the chief ray.`,
        })),
      }
    : CHROMATIC_OVERLAY;
  return (
    <OverlayComparison {...props} spec={spec} readings={[a && readChromaticOverlay(a), b && readChromaticOverlay(b)]} />
  );
}

export function AberrationsComparison(props: ComparisonTabProps) {
  const usesAnnulusZone = ({ feed: { L, zoomT } }: ComparisonTabProps["a"]) =>
    L.isFoldedOptics && annularStopZone(L, wideOpenStopAtZoom(zoomT, L)) !== null;
  const annularA = usesAnnulusZone(props.a);
  const annularB = usesAnnulusZone(props.b);
  if (props.presentation === "overlay" && annularA !== annularB) {
    return (
      <FallbackComparison
        {...props}
        controls={
          <span role="note" style={{ color: props.t.muted, fontSize: 11 }}>
            Annulus-zone and parabasal field focus use different definitions. Each lens is shown on separate scales.
          </span>
        }
      />
    );
  }
  return <AberrationsOverlay {...props} annular={annularA && annularB} />;
}

function AberrationsOverlay({ annular, ...props }: ComparisonTabProps & { annular: boolean }) {
  const a = useAberrationReading(props, "a");
  const b = useAberrationReading(props, "b");
  return (
    <OverlayComparison
      {...props}
      spec={annular ? ANNULUS_ZONE_ABERRATIONS_OVERLAY : ABERRATIONS_OVERLAY}
      readings={[a, b]}
    />
  );
}

/** Field curvature can be refused independently of spherical aberration. */
function useAberrationReading(props: ComparisonTabProps, side: "a" | "b"): TabOverlayReading | undefined {
  const lens = props[side].feed.L;
  const availability = analysisSectionAvailability("field-curvature", null, lens);
  const spherical = useOverlayJob(props, side, "computeSphericalAberration");
  const profile = useOverlayJob(props, side, "computeSAProfile");
  const needsSphericalReason = lens.isFoldedOptics && spherical === null && profile?.length === 0;
  const blur = useOverlayJob(props, side, "computeSphericalAberrationBlurCharacter", needsSphericalReason);
  const fieldCurvature = useOverlayJob(props, side, "computeFieldCurvatureBundle", availability.available);
  if (
    spherical === undefined ||
    profile === undefined ||
    (needsSphericalReason && blur === undefined) ||
    (availability.available && fieldCurvature === undefined)
  )
    return undefined;
  return readAberrationsOverlay({
    spherical,
    profile,
    sphericalReason:
      needsSphericalReason && blur && "unavailableReason" in blur
        ? analysisReasonText(blur.unavailableReason)
        : undefined,
    fieldCurvature: fieldCurvature ?? null,
    fieldCurvatureReason: availability.reason ? analysisReasonText(availability.reason) : undefined,
  });
}

/** Coma has no common axis to overlay; its field choice and open sections apply to both lenses at once. */
export function ComaComparison(props: ComparisonTabProps) {
  const [detailField, setDetailField] = useState<ComaDetailFieldSelection>("default");
  const [sections, setSections] = useState<Record<ComaSectionId, boolean>>({
    preview: true,
    meridional: true,
    sagittal: true,
  });
  const shared = useMemo(
    () => ({
      detailField,
      sections,
      setSection: (id: ComaSectionId, expanded: boolean) => setSections((open) => ({ ...open, [id]: expanded })),
    }),
    [detailField, sections],
  );
  return (
    <ComaSharedStateContext value={shared}>
      <FallbackComparison
        {...props}
        controls={
          <ComaDetailFieldControl
            value={detailField}
            onChange={setDetailField}
            defaultLabel="each lens's own"
            t={props.t}
          />
        }
      />
    </ComaSharedStateContext>
  );
}
