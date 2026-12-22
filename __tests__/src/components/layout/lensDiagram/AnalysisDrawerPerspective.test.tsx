// @vitest-environment jsdom

import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { render, renderHook } from "@testing-library/react";
import AnalysisDrawerContent from "../../../../../src/components/layout/lensDiagram/AnalysisDrawerContent.js";
import { ANALYSIS_TABS } from "../../../../../src/components/layout/lensDiagram/analysisTabs.js";
import { buildFixtureLens as buildLens } from "../../../optics/constructionFixtures.js";
import { prepareRuntimeState } from "../../../../../src/optics/state/runtimeAdapters.js";
import { anchorLayoutToCamera } from "../../../../../src/optics/state/cameraLayout.js";
import { doLayoutForRuntimeLens as doLayout } from "../../../../../src/optics/state/runtimeAdapters.js";
import { eflAtFocus } from "../../../../../src/optics/first-order/focusBreathing.js";
import { createPerspectiveTraceContext } from "../../../../../src/optics/perspective/trace.js";
import type { AnalysisTabId } from "../../../../../src/types/state.js";
import { LENS_CATALOG } from "../../../../../src/utils/catalog/lensCatalog.js";
import themes from "../../../../../src/utils/theme/themes.js";
import { apertureAt, sharedSonnar50f15, sharedNikkorZ70200 } from "../../../optics/testLensFixtures.js";

import { buildCanonicalLens, canonicalLensFromRuntime } from "../../../../../src/optics/buildLens.js";
import { createAnalysisComputationContext } from "../../../../../src/optics/analysis.js";
import { computeAnalysisFieldGeometryAtState } from "../../../../../src/optics/fieldGeometry.js";
import { createAnalysisJobHandler } from "../../../../../src/components/hooks/analysis.worker.js";
import { useAnalysisJob } from "../../../../../src/components/hooks/useAnalysisJob.js";
import {
  analysisJobState,
  type AnalysisInvocation,
  type AnalysisMethod,
  type AnalysisWorkerMethod,
  type AnalysisResult,
} from "../../../../../src/components/hooks/analysisWorkerClient.js";

// Compare against the optical objects with only the audited fields removed.
type Omissions = Record<string, string>;
function withoutFields(value: unknown, omissions: Omissions, path = ""): unknown {
  if (Array.isArray(value)) return value.map((item: unknown) => withoutFields(item, omissions, path));
  if (value === null || typeof value !== "object") return value;
  const skip = omissions[path]?.split(" ") ?? [];
  return Object.fromEntries(
    Object.entries(value)
      .filter(([key]) => !skip.includes(key))
      .map(([key, child]) => [key, withoutFields(child, omissions, path ? `${path}.${key}` : key)]),
  );
}

const EXPECTED_TAB_CONTENT = {
  summary: ["Current Perspective Pose", "First Order — Intrinsic / Lens-local"],
  aberrations: ["Intrinsic Lens-Axis Spherical Aberration (Classical)", "Fixed-Sensor Field Focus &amp; Astigmatism"],
  chromatic: ["Intrinsic Lens-Axis LoCA (Classical)", "Fixed-Sensor Chromatic Focus, TCA &amp; Ray Fans"],
  coma: ["Fixed-Sensor Coma Footprints &amp; Ray Fans"],
  mtf: ["not available while tilt or shift is active"],
  bokeh: ["Fixed-Sensor Bokeh &amp; Blur Footprints"],
  distortion: ["Perspective distortion — fixed sensor"],
  breathing: ["Focus breathing — intrinsic / lens-local"],
  vignetting: ["Perspective vignetting — absolute fixed-sensor flux"],
  pupils: ["Perspective pupil analysis — lens and camera frames"],
  fieldMap: ["Field map", "not available with tilt yet"],
} as const satisfies Record<AnalysisTabId, readonly string[]>;

const EXPECTED_COMPACT_CHART_LABELS = {
  distortion: [
    "Perspective distortion residual, signed fixed-sensor field from top through center to bottom",
    "Zero-pose ideal, pose-ideal, and actual distortion grids clipped to the fixed sensor",
  ],
  vignetting: [
    "Perspective vignetting and relative illumination, signed fixed-sensor field from top through center to bottom",
  ],
  pupils: [
    "Apparent pupil displacement in the fixed camera frame, signed fixed-sensor field from top through center to bottom",
  ],
} as const;

describe("AnalysisDrawerContent with a moved perspective-control lens", () => {
  it("renders every analysis tab from the physical pose or labels it as intrinsic", () => {
    const L = buildLens(LENS_CATALOG["nikon-pc-nikkor-19mm-f4e-ed"]);
    const focusT = 0.3;
    const zoomT = 0;
    const referenceLayout = doLayout(0, zoomT, L);
    const currentLayout = doLayout(focusT, zoomT, L);
    const cameraLayout = anchorLayoutToCamera(referenceLayout, currentLayout);
    const preparedState = prepareRuntimeState(L, focusT, zoomT);
    const perspectiveTraceContext = createPerspectiveTraceContext({
      preparedState,
      cameraZPos: cameraLayout.z,
      movement: { shiftMm: 4, tiltDeg: 3 },
      tiltPivot: L.perspectiveControl?.tiltPivot,
    });
    const dynamicEFL = eflAtFocus(focusT, zoomT, L);
    const { currentEPSD, currentPhysStopSD } = apertureAt(L, zoomT, 0.35);
    const sharedProps = {
      L,
      t: themes.dark,
      zPos: [...cameraLayout.z],
      focusT,
      zoomT,
      dynamicEFL,
      currentEPSD,
      currentPhysStopSD,
      perspectiveTraceContext,
      sliderInteracting: true,
      aberrationsExpanded: true,
      onAberrationsExpandedChange: () => undefined,
    };

    expect(Object.keys(EXPECTED_TAB_CONTENT).sort()).toEqual(ANALYSIS_TABS.map((tab) => tab.id).sort());
    expect(perspectiveTraceContext.pose.active).toBe(true);

    for (const tab of ANALYSIS_TABS) {
      const html = renderToStaticMarkup(<AnalysisDrawerContent {...sharedProps} activeTab={tab.id} />);

      if (tab.id !== "mtf") {
        expect(html, `${tab.id} should not fall back to the obsolete centered-analysis warning`).not.toContain(
          "centered-lens computation is suppressed",
        );
      }
      for (const expected of EXPECTED_TAB_CONTENT[tab.id]) {
        expect(html, `${tab.id} should render ${expected}`).toContain(expected);
      }

      if (tab.id in EXPECTED_COMPACT_CHART_LABELS) {
        const document = new DOMParser().parseFromString(html, "text/html");
        for (const ariaLabel of EXPECTED_COMPACT_CHART_LABELS[tab.id as keyof typeof EXPECTED_COMPACT_CHART_LABELS]) {
          const chart = document.querySelector<SVGSVGElement>(`svg[aria-label="${ariaLabel}"]`);
          expect(chart, `${tab.id} should render the ${ariaLabel} chart`).not.toBeNull();
          expect(chart?.viewBox.baseVal.width, `${ariaLabel} should use the regular analysis chart width`).toBe(320);
          expect(chart?.style.maxWidth, `${ariaLabel} should not grow wider than regular analysis charts`).toBe(
            "320px",
          );
        }
      }
    }
  });
});

describe("analysis worker request reconstruction", () => {
  it("submits every visible aberration section immediately and switches field methods with the pose", () => {
    const L = buildLens(LENS_CATALOG["nikon-pc-nikkor-19mm-f4e-ed"]);
    const preparedState = prepareRuntimeState(L, 0, 0);
    const compute = vi.fn((_method: AnalysisWorkerMethod) => () => {});
    const props = {
      L,
      activeTab: "aberrations" as const,
      t: themes.dark,
      zPos: [...preparedState.z],
      focusT: 0,
      zoomT: 0,
      dynamicEFL: L.EFL,
      ...apertureAt(L, 0),
      sliderInteracting: true,
      aberrationsExpanded: true,
      onAberrationsExpandedChange: () => {},
      workerClient: { compute, getStatus: () => "pending" as const, subscribe: () => () => {} },
    };
    const spherical = ["computeSphericalAberration", "computeSAProfile", "computeSphericalAberrationBlurCharacter"];
    const { rerender, unmount } = render(<AnalysisDrawerContent {...props} />);
    expect(compute.mock.calls.map(([method]) => method).sort()).toEqual(
      [...spherical, "computeFieldCurvatureBundle"].sort(),
    );
    compute.mockClear();
    const moved = createPerspectiveTraceContext({
      preparedState,
      movement: { shiftMm: 4, tiltDeg: 3 },
      tiltPivot: L.perspectiveControl?.tiltPivot,
    });
    rerender(<AnalysisDrawerContent {...props} perspectiveTraceContext={moved} />);
    expect(compute.mock.calls.map(([method]) => method).sort()).toEqual(
      [...spherical, "computePerspectiveFieldAberrations"].sort(),
    );
    unmount();
  });

  it.each([
    { label: "prime", lens: sharedSonnar50f15, focusT: 0, zoomT: 0, moved: false },
    { label: "zoom at finite focus", lens: sharedNikkorZ70200, focusT: 0.37, zoomT: 0.61, moved: false },
    {
      label: "shifted and tilted lens",
      lens: () => buildLens(LENS_CATALOG["nikon-pc-nikkor-19mm-f4e-ed"]),
      focusT: 0.3,
      zoomT: 0,
      moved: true,
    },
  ])("returns identical structured-cloned results for a $label", ({ lens, focusT, zoomT, moved }) => {
    const L = lens();
    const preparedState = prepareRuntimeState(L, focusT, zoomT);
    const cameraLayout = anchorLayoutToCamera(doLayout(0, zoomT, L), doLayout(focusT, zoomT, L));
    const perspectiveTraceContext = createPerspectiveTraceContext({
      preparedState,
      cameraZPos: cameraLayout.z,
      movement: moved ? { shiftMm: 4, tiltDeg: 3 } : { shiftMm: 0, tiltDeg: 0 },
      tiltPivot: L.perspectiveControl?.tiltPivot,
    });
    const inputs = {
      focusT,
      zoomT,
      aberrationT: 0,
      dynamicEFL: eflAtFocus(focusT, zoomT, L),
      ...apertureAt(L, zoomT, 0.35),
    };
    const context = createAnalysisComputationContext({
      ...inputs,
      preparedState,
      perspectiveTraceContext,
      fieldGeometry: computeAnalysisFieldGeometryAtState(focusT, zoomT, L),
    });
    const compute = createAnalysisJobHandler(buildCanonicalLens(structuredClone(canonicalLensFromRuntime(L))));
    const state = structuredClone(analysisJobState(inputs, perspectiveTraceContext));
    const summary = compute({ method: "computeOpticalSummary", state });
    expect(structuredClone(summary)).toEqual(context.computeOpticalSummary());
    expect(compute({ method: "computeOpticalSummary", state })).toBe(summary);
    function checkReply<M extends AnalysisMethod>(
      method: M,
      omissions: Omissions,
      unread: (data: AnalysisResult<M>) => unknown,
    ) {
      const expected = withoutFields(context[method](), omissions);
      // TypeScript stops matching a generic `method` against the per-method invocation union past 25 methods.
      const reply = structuredClone(compute({ method, state } as AnalysisInvocation));
      expect(reply).toEqual(expected);
      const fallback = renderHook(() => useAnalysisJob(method, context));
      expect(fallback.result.current).toStrictEqual({ data: expected, pending: false });
      expect(unread(fallback.result.current.data!)).toBeUndefined();
      fallback.unmount();
    }
    if (zoomT > 0) {
      const gridTotals = "label usableFieldCount";
      const blurDiagnostics =
        "totalRays passedRays blockedRays points centroidSagittal centroidTangential rmsRadiusMm maxRadiusMm";
      const pupilGeometry = "transmission spanSagittal spanTangential catEyeAspect";
      const polarCoordinates = "pupilRadius pupilAzimuth";
      const profileAverages = "centerDensity rimDensity";
      const binMetrics = "radiusFraction energyFraction";
      const fanMetrics =
        "clippedSampleCount unaimedSampleCount blockedSampleCount centerIntercept minIntercept maxIntercept spanMm signedOuterDeltaMm lowerIntercept upperIntercept lowerRelativeIntercept upperRelativeIntercept";
      checkReply(
        "computeBokehPreviewPair",
        {
          infinity: gridTotals,
          "infinity.fields": blurDiagnostics,
          "infinity.fields.pupilFootprint": pupilGeometry,
          "infinity.fields.pupilFootprint.samples": polarCoordinates,
          "infinity.fields.radialProfile": profileAverages,
          "infinity.fields.radialProfile.bins": binMetrics,
          nearFocus: gridTotals,
          "nearFocus.fields": blurDiagnostics,
          "nearFocus.fields.pupilFootprint": pupilGeometry,
          "nearFocus.fields.pupilFootprint.samples": polarCoordinates,
          "nearFocus.fields.radialProfile": profileAverages,
          "nearFocus.fields.radialProfile.bins": binMetrics,
        },
        // @ts-expect-error The drawer cannot access this optical diagnostic.
        (data) => data.infinity!.fields[0].points,
      );
      checkReply(
        "computeComaAnalysis",
        {
          meridionalComa: fanMetrics,
          "meridionalComa.samples": "launchHeight unaimedReason",
          sagittalComa: fanMetrics,
          "sagittalComa.samples": "launchX unaimedReason",
          pointCloudPreview: "fieldFractions sharedTangentialHalfRangeMm sharedSagittalHalfRangeMm",
          "pointCloudPreview.fields":
            "sampleCount validSampleCount clippedSampleCount unaimedSampleCount blockedSampleCount chiefIntercept tangentialSpanMm sagittalSpanMm centroidOffsetMm centroidOffsetUm",
          "pointCloudPreview.fields.points": "sourceSampleIndex",
        },
        // @ts-expect-error The drawer cannot access this optical diagnostic.
        (data) => data.pointCloudPreview!.fields[0].points[0].sourceSampleIndex,
      );
    }
    if (moved) {
      const offVertical = "uMm normalMm magnitudeMm";
      const summaryField =
        "requestedSensorUv status sceneDirectionCamera zeroPoseIdeal poseIdeal actual compositionDisplacement totalDisplacement fieldSample";
      const directionalFan = "axis sampleCount usableSampleCount rays";
      const focusMetrics = "usedRayCount usedWeight centroidUMm centroidVMm rmsMm maxRadiusMm";
      const pupilFit =
        "centerLens axialPlaneZMm semiDiameterMm rmsRadiusMm usedRayCount usedWeight centerCamera axialShiftFromIntrinsicMm displacementFromSensorCenter";
      checkReply(
        "computePerspectiveChromaticAnalysis",
        {
          "": "contextCacheKey stopSemiDiameterMm pupilSemiDiameterMm pupilFractions",
          samples:
            "sensorPoint sceneDirectionCamera referenceChannel referenceSensorPoint validChannelCount transverseUSpanMm transverseVSpanMm referenceLock",
          "samples.channels": "fieldSample",
          "samples.channels.rayFan": "sagittalSpanMm tangentialSpanMm",
          "samples.channels.rayFan.samples":
            "sensorPoint sensorUMm sensorVMm sagittalOffsetMm mechanicalWeight photometricWeight transmission trace",
          "samples.channels.transverseToReference": "normalMm magnitudeMm",
          "samples.channels.sensorRelativeFocus":
            "normalOffsetMm usedRayCount usedWeight centroidUMm centroidVMm rmsMm maxRadiusMm",
        },
        // @ts-expect-error The drawer cannot access this optical diagnostic.
        (data) => data.samples[0].channels[0].fieldSample,
      );
      checkReply(
        "computePerspectiveDistortionAnalysis",
        {
          "": "contextCacheKey",
          vertical: "sceneDirectionCamera zeroPoseIdeal poseIdeal actual totalDisplacement fieldSample",
          "vertical.requestedSensorUv": "u",
          "vertical.compositionDisplacement": offVertical,
          "vertical.opticalResidual": offVertical,
          grid: "vCoordinates",
          "grid.rows": "sceneDirectionCamera compositionDisplacement opticalResidual totalDisplacement fieldSample",
          summary: "composition total",
          "summary.top": summaryField,
          "summary.top.opticalResidual": offVertical,
          "summary.bottom": summaryField,
          "summary.bottom.opticalResidual": offVertical,
          "summary.opticalResidual": "usableCount",
        },
        // @ts-expect-error The drawer cannot access this optical diagnostic.
        (data) => data.grid.rows[0][0].fieldSample,
      );
      checkReply(
        "computePerspectiveFieldAberrations",
        {
          "": "contextCacheKey pupilSemiDiameterMm",
          fieldCurvature: "contextCacheKey",
          "fieldCurvature.samples": "sensorPoint fieldAngleDeg fieldSample",
          "fieldCurvature.samples.tangential": directionalFan,
          "fieldCurvature.samples.tangential.bestFocus": focusMetrics,
          "fieldCurvature.samples.sagittal": directionalFan,
          "fieldCurvature.samples.sagittal.bestFocus": focusMetrics,
          coma: "contextCacheKey",
          "coma.samples": "sensorPoint chiefSensorPoint fieldSample",
          "coma.samples.rays": "sensorPoint transmission",
        },
        // @ts-expect-error The drawer cannot access this optical diagnostic.
        (data) => data.fieldCurvature.samples[0].tangential.rays,
      );
      checkReply(
        "computePerspectiveFocusAnalysis",
        {
          "": "contextCacheKey stopSemiDiameterMm pupilSemiDiameterMm pupilPoints",
          samples: "sensorPoint rays fieldSample",
          "samples.sensorBlur":
            "normalOffsetMm usedRayCount usedWeight centroidUMm centroidVMm maxRadiusMm spanUMm spanVMm",
          "samples.bestFocus": focusMetrics,
          "samples.bokeh":
            "totalRays passedRays rmsRadiusMm maxRadiusMm transmittedWeight pupilFootprint radialProfile centerToRimRatio",
          "samples.bokeh.points": "pupilRadius pupilAzimuth",
        },
        // @ts-expect-error The drawer cannot access this optical diagnostic.
        (data) => data.samples[0].rays,
      );
      checkReply(
        "computePerspectivePupilAnalysis",
        {
          "": "contextCacheKey",
          intrinsic: "stopSemiDiameterMm yRatio b",
          "intrinsic.entrance": "centerLens posedCenterCamera",
          "intrinsic.exit": "centerLens posedCenterCamera",
          samples: "fieldSample",
          "samples.entrance": pupilFit,
          "samples.entrance.displacementFromPosedIntrinsic": offVertical,
          "samples.exit": pupilFit,
          "samples.exit.displacementFromPosedIntrinsic": offVertical,
        },
        // @ts-expect-error The drawer cannot access this optical diagnostic.
        (data) => data.samples[0].fieldSample,
      );
      checkReply(
        "computePerspectiveVignettingAnalysis",
        {
          "": "contextCacheKey stopSemiDiameterMm pupilSemiDiameterMm pupilPoints",
          zeroMovementCenterReference: "cacheKey status",
          "zeroMovementCenterReference.throughput":
            "sampleCount usableCount unaimedCount totalWeight usableWeight absoluteGeometricTransmission absoluteGeometricFactor absoluteTransmittedGeometricFactor",
          samples: "geometricFactorNormalizedToZeroCenter fieldSample",
          "samples.throughput":
            "sampleCount usableCount unaimedCount totalWeight usableWeight absoluteGeometricFactor absoluteTransmittedGeometricFactor",
          "samples.activeToZeroRatio": "geometricTransmission transmittedFlux geometricFactor",
        },
        // @ts-expect-error The drawer cannot access this optical diagnostic.
        (data) => data.samples[0].fieldSample,
      );
      expect(() => compute({ method: "computeDistortionCurve", state })).toThrow(
        "suppressed while tilt or shift is active",
      );
    }
  });
});
