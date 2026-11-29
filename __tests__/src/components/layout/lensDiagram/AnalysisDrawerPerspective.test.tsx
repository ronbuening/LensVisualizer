// @vitest-environment jsdom

import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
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
import { analysisJobState, type AnalysisMethod } from "../../../../../src/components/hooks/analysisWorkerClient.js";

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
    const compute = vi.fn((_method: AnalysisMethod) => () => {});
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
    if (moved) {
      const field = compute({ method: "computePerspectiveFieldAberrations", state });
      expect(structuredClone(field)).toEqual(context.computePerspectiveFieldAberrations());
      expect(() => compute({ method: "computeDistortionCurve", state })).toThrow(
        "suppressed while tilt or shift is active",
      );
    }
  });
});
