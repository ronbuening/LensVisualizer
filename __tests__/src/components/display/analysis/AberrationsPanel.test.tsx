// @vitest-environment jsdom

import minoltaRf250 from "../../../../../src/lens-data/minolta/Minolta250mmf56RF.data.js";
import { CATALOG_CONSTRUCTION_FIXTURES } from "../../../optics/constructionFixtures.js";
import { build, buildSimplePositiveElementLens, registerRuntimeFixture } from "../../../optics/testLensFixtures.js";

import { associateRuntimeView, runtimeView } from "../../../../../src/optics/prescription/runtimeView.js";

import { afterEach, describe, it, expect, beforeEach, onTestFinished, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { createAnalysisRequest, type AnalysisRequest } from "../../../../../src/optics/analysis/request.js";
import * as movementSupport from "../../../../../src/optics/analysis/analysisMovementSupport.js";
import { createAnalysisComputationContext } from "../../../../../src/optics/analysis/analysisContext.js";
import AberrationsPanel from "../../../../../src/components/display/analysis/AberrationsPanel.js";
import ChromaticTab from "../../../../../src/components/display/analysis/ChromaticTab.js";
import ComaTab from "../../../../../src/components/display/analysis/ComaTab.js";
import { createTemplate, validateDraft } from "../../../../../src/lensBuilder/draft.js";
import { analysisJobs } from "../../../../../src/optics/analysis.js";
import { computeFieldGeometryAtState, entrancePupilAtState } from "../../../../../src/optics/fieldGeometry.js";
import { prepareRuntimeState, stopSemiDiameterForFNumber } from "../../../../../src/optics/optics.js";
import { createPerspectiveTraceContext } from "../../../../../src/optics/perspective.js";
import type { CompiledLens, PreparedOpticalState } from "../../../../../src/optics/types.js";
import type { RuntimeLens } from "../../../../../src/types/optics.js";
import type { Theme } from "../../../../../src/types/theme.js";

vi.mock("../../../../../src/utils/featureFlags.js", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../../../../../src/utils/featureFlags.js")>();
  return { ...actual, ENABLE_REAL_RAY_LSA_DIAGNOSTIC: false };
});

const {
  mockComputeSphericalAberration,
  mockComputeSphericalAberrationBlurCharacter,
  mockComputeSAProfile,
  mockComputeComaAnalysis,
  mockComputeMeridionalComa,
  mockComputeSagittalComa,
  mockComputeComaPreview,
  mockComputeFieldCurvature,
  mockComputeFieldCurvatureBundle,
} = vi.hoisted(() => ({
  mockComputeSphericalAberration: vi.fn(),
  mockComputeSphericalAberrationBlurCharacter: vi.fn(),
  mockComputeSAProfile: vi.fn(),
  mockComputeComaAnalysis: vi.fn(),
  mockComputeMeridionalComa: vi.fn(),
  mockComputeSagittalComa: vi.fn(),
  mockComputeComaPreview: vi.fn(),
  mockComputeFieldCurvature: vi.fn(),
  mockComputeFieldCurvatureBundle: vi.fn(),
}));

vi.mock("../../../../../src/optics/analysis/aberration/coma.js", () => ({
  computeComaAnalysis: mockComputeComaAnalysis,
  computeMeridionalComa: mockComputeMeridionalComa,
  computeSagittalComa: mockComputeSagittalComa,
  computeComaPointCloudPreview: mockComputeComaPreview,
}));

vi.mock("../../../../../src/optics/analysis/aberration/spherical.js", () => ({
  computeAnnularSphericalAnalysis: (request: AnalysisRequest) => ({
    result: mockComputeSphericalAberration(request),
    profile: mockComputeSAProfile(request),
  }),
  computeSphericalAberration: mockComputeSphericalAberration,
  computeSphericalAberrationBlurCharacter: mockComputeSphericalAberrationBlurCharacter,
  computeSAProfile: mockComputeSAProfile,
}));

vi.mock("../../../../../src/optics/analysis/aberration/fieldCurvature.js", async (importOriginal) => {
  const actual =
    await importOriginal<typeof import("../../../../../src/optics/analysis/aberration/fieldCurvature.js")>();
  return {
    ...actual,
    computeFieldCurvature: mockComputeFieldCurvature,
    computeFieldCurvatureBundle: mockComputeFieldCurvatureBundle,
  };
});

const theme = {
  panelBg: "#111",
  panelBorder: "#222",
  panelDivider: "#333",
  desc: "#aaa",
  muted: "#999",
  axis: "#666",
  value: "#0f0",
  label: "#eee",
  toggleBg: "#000",
  toggleBorder: "#333",
  toggleText: "#fff",
  toggleIcon: "#fff",
  toggleActiveBg: "#222",
  toggleActiveBorder: "#555",
  toggleActiveText: "#fff",
  toggleInactiveText: "#bbb",
} as unknown as Theme;

const baseProps = {
  L: buildSimplePositiveElementLens("sa-panel-request"),
  t: theme,
  zPos: [0, 5],
  focusT: 0,
  zoomT: 0,
  currentEPSD: 10,
  currentPhysStopSD: 5,
  expanded: true,
};

async function renderFoldedFieldPanel(key: string, fNumber?: number) {
  const { computeFieldCurvatureBundle } = await vi.importActual<
    typeof import("../../../../../src/optics/analysis/aberration/fieldCurvature.js")
  >("../../../../../src/optics/analysis/aberration/fieldCurvature.js");
  mockComputeFieldCurvatureBundle.mockImplementation(computeFieldCurvatureBundle);
  const L = build(CATALOG_CONSTRUCTION_FIXTURES[key]);
  const preparedState = prepareRuntimeState(L, 0, 0);
  const currentPhysStopSD = stopSemiDiameterForFNumber(fNumber ?? L.FOPEN, 0, L);
  const fieldGeometry = computeFieldGeometryAtState(0, 0, L);
  const currentEPSD = entrancePupilAtState(currentPhysStopSD, 0, 0, L, fieldGeometry).epSD;
  return render(<AberrationsPanel {...baseProps} L={L} {...{ preparedState, currentEPSD, currentPhysStopSD }} />);
}

function makePreparedState(overrides: Partial<PreparedOpticalState> = {}): PreparedOpticalState {
  const lens = { key: "prepared-runtime" } as CompiledLens;
  associateRuntimeView(lens, { N: 2, key: "prepared-runtime" } as unknown as RuntimeLens);
  return {
    lens,
    z: [0, 7],
    focusT: 0.23,
    zoomT: 0.11,
    aberrationT: 0.58,
    ...overrides,
  } as PreparedOpticalState;
}

function withCurveFields<T extends { fieldFractions: readonly number[]; fields: Array<Record<string, unknown>> }>(
  result: T,
) {
  return {
    ...result,
    curveFieldFractions: [...result.fieldFractions],
    curveFields: result.fields.map((field) => ({ ...field })),
  };
}

describe("AberrationsPanel", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  beforeEach(() => {
    baseProps.L = buildSimplePositiveElementLens("sa-panel-request");
    mockComputeSphericalAberration.mockReset();
    mockComputeSphericalAberrationBlurCharacter.mockReset();
    mockComputeSAProfile.mockReset();
    mockComputeComaAnalysis.mockReset();
    mockComputeMeridionalComa.mockReset();
    mockComputeSagittalComa.mockReset();
    mockComputeComaPreview.mockReset();
    mockComputeFieldCurvature.mockReset();
    mockComputeFieldCurvatureBundle.mockReset();
    mockComputeSphericalAberrationBlurCharacter.mockReturnValue({
      defocusOffsetMm: 0.006,
      frontDefocus: {
        radialProfile: { bins: [], centerDensity: 0.8, rimDensity: 1 },
        brightnessCharacter: "edge-bright",
        centerToRimRatio: 0.8,
      },
      rearDefocus: {
        radialProfile: { bins: [], centerDensity: 1.25, rimDensity: 1 },
        brightnessCharacter: "center-bright",
        centerToRimRatio: 1.25,
      },
    });
    mockComputeSAProfile.mockReturnValue([
      { fraction: 0, transverseSaMm: -0.01 },
      { fraction: 1, transverseSaMm: 0.01 },
    ]);
    const comaPreviewResult = {
      fieldFractions: [0, 0.25, 0.5, 0.75],
      usableFieldCount: 4,
      sharedTangentialHalfRangeMm: 0.06,
      sharedSagittalHalfRangeMm: 0.03,
      sharedSpotHalfRangeMm: 0.06,
      fields: [
        {
          fieldFraction: 0,
          label: "Center",
          fieldAngleDeg: 0,
          sampleCount: 61,
          validSampleCount: 61,
          clippedSampleCount: 0,
          chiefIntercept: 0,
          minRelativeTangentialImageHeight: -0.01,
          maxRelativeTangentialImageHeight: 0.01,
          minRelativeSagittalImageHeight: -0.01,
          maxRelativeSagittalImageHeight: 0.01,
          centroidTangentialImageHeight: 0,
          centroidSagittalImageHeight: 0,
          rmsRadiusMm: 0.005,
          rmsRadiusUm: 5,
          tangentialSpanMm: 0.02,
          tangentialSpanUm: 20,
          sagittalSpanMm: 0.02,
          sagittalSpanUm: 20,
          centroidOffsetMm: 0,
          centroidOffsetUm: 0,
          tailDirection: "balanced",
          tailSkewRatio: 1,
          sagittalToTangentialRatio: 1,
          usable: true,
          points: [
            { index: 0, sourceSampleIndex: 1, tangentialImageHeight: -0.01, sagittalImageHeight: -0.01, weight: 0.1 },
            { index: 1, sourceSampleIndex: 0, tangentialImageHeight: 0, sagittalImageHeight: 0, weight: 0.2 },
            { index: 2, sourceSampleIndex: 2, tangentialImageHeight: 0.01, sagittalImageHeight: 0.01, weight: 0.1 },
          ],
        },
        {
          fieldFraction: 0.25,
          label: "25%",
          fieldAngleDeg: 5,
          sampleCount: 61,
          validSampleCount: 57,
          clippedSampleCount: 4,
          chiefIntercept: -0.02,
          minRelativeTangentialImageHeight: -0.03,
          maxRelativeTangentialImageHeight: 0.04,
          minRelativeSagittalImageHeight: -0.015,
          maxRelativeSagittalImageHeight: 0.015,
          centroidTangentialImageHeight: 0.01,
          centroidSagittalImageHeight: 0.002,
          rmsRadiusMm: 0.012,
          rmsRadiusUm: 12,
          tangentialSpanMm: 0.07,
          tangentialSpanUm: 70,
          sagittalSpanMm: 0.03,
          sagittalSpanUm: 30,
          centroidOffsetMm: 0.0102,
          centroidOffsetUm: 10.2,
          tailDirection: "toward-center",
          tailSkewRatio: 1.35,
          sagittalToTangentialRatio: 0.43,
          usable: true,
          points: [
            { index: 0, sourceSampleIndex: 6, tangentialImageHeight: 0.04, sagittalImageHeight: 0, weight: 0.2 },
          ],
        },
        {
          fieldFraction: 0.5,
          label: "50%",
          fieldAngleDeg: 10,
          sampleCount: 61,
          validSampleCount: 53,
          clippedSampleCount: 8,
          chiefIntercept: -0.05,
          minRelativeTangentialImageHeight: -0.05,
          maxRelativeTangentialImageHeight: 0.06,
          minRelativeSagittalImageHeight: -0.02,
          maxRelativeSagittalImageHeight: 0.02,
          centroidTangentialImageHeight: 0.018,
          centroidSagittalImageHeight: 0.003,
          rmsRadiusMm: 0.018,
          rmsRadiusUm: 18,
          tangentialSpanMm: 0.11,
          tangentialSpanUm: 110,
          sagittalSpanMm: 0.04,
          sagittalSpanUm: 40,
          centroidOffsetMm: 0.0182,
          centroidOffsetUm: 18.2,
          tailDirection: "toward-center",
          tailSkewRatio: 1.42,
          sagittalToTangentialRatio: 0.36,
          usable: true,
          points: [
            { index: 0, sourceSampleIndex: 10, tangentialImageHeight: 0.06, sagittalImageHeight: 0, weight: 0.2 },
          ],
        },
        {
          fieldFraction: 0.75,
          label: "75%",
          fieldAngleDeg: 15,
          sampleCount: 61,
          validSampleCount: 49,
          clippedSampleCount: 12,
          chiefIntercept: -0.09,
          minRelativeTangentialImageHeight: -0.06,
          maxRelativeTangentialImageHeight: 0.05,
          minRelativeSagittalImageHeight: -0.03,
          maxRelativeSagittalImageHeight: 0.03,
          centroidTangentialImageHeight: -0.012,
          centroidSagittalImageHeight: 0.004,
          rmsRadiusMm: 0.02,
          rmsRadiusUm: 20,
          tangentialSpanMm: 0.11,
          tangentialSpanUm: 110,
          sagittalSpanMm: 0.06,
          sagittalSpanUm: 60,
          centroidOffsetMm: 0.0126,
          centroidOffsetUm: 12.6,
          tailDirection: "toward-edge",
          tailSkewRatio: 1.28,
          sagittalToTangentialRatio: 0.55,
          usable: true,
          points: [
            { index: 0, sourceSampleIndex: 14, tangentialImageHeight: 0.05, sagittalImageHeight: 0, weight: 0.2 },
          ],
        },
      ],
    };
    const meridionalComaResult = {
      fieldFraction: 0.6,
      fieldAngleDeg: 12.5,
      sampleCount: 51,
      validSampleCount: 47,
      clippedSampleCount: 4,
      centerIntercept: -0.02,
      minIntercept: -0.12,
      maxIntercept: 0.18,
      minRelativeIntercept: -0.1,
      maxRelativeIntercept: 0.2,
      spanMm: 0.3,
      spanUm: 300,
      signedOuterDeltaMm: 0.3,
      signedOuterDeltaUm: 300,
      lowerIntercept: -0.12,
      upperIntercept: 0.18,
      lowerRelativeIntercept: -0.1,
      upperRelativeIntercept: 0.2,
      samples: [
        { index: 0, pupilFraction: -1, launchHeight: -10, imageHeight: null, relativeImageHeight: null, clipped: true },
        { index: 25, pupilFraction: 0, launchHeight: 0, imageHeight: -0.02, relativeImageHeight: 0, clipped: false },
        { index: 50, pupilFraction: 1, launchHeight: 10, imageHeight: null, relativeImageHeight: null, clipped: true },
      ],
    };
    const sagittalComaResult = {
      fieldFraction: 0.6,
      fieldAngleDeg: 12.5,
      sampleCount: 51,
      validSampleCount: 43,
      clippedSampleCount: 8,
      centerIntercept: 0.002,
      minIntercept: -0.06,
      maxIntercept: 0.07,
      minRelativeIntercept: -0.062,
      maxRelativeIntercept: 0.068,
      spanMm: 0.13,
      spanUm: 130,
      signedOuterDeltaMm: 0.13,
      signedOuterDeltaUm: 130,
      lowerIntercept: -0.06,
      upperIntercept: 0.07,
      lowerRelativeIntercept: -0.062,
      upperRelativeIntercept: 0.068,
      samples: [
        { index: 0, pupilFraction: -1, launchX: -10, imageX: null, relativeImageX: null, clipped: true },
        { index: 25, pupilFraction: 0, launchX: 0, imageX: 0.002, relativeImageX: 0, clipped: false },
        { index: 50, pupilFraction: 1, launchX: 10, imageX: null, relativeImageX: null, clipped: true },
      ],
    };
    mockComputeMeridionalComa.mockReturnValue(meridionalComaResult);
    mockComputeSagittalComa.mockReturnValue(sagittalComaResult);
    mockComputeComaPreview.mockReturnValue(comaPreviewResult);
    mockComputeComaAnalysis.mockReturnValue({
      meridionalComa: meridionalComaResult,
      sagittalComa: sagittalComaResult,
      pointCloudPreview: comaPreviewResult,
    });
    const fieldCurvatureResult = withCurveFields({
      fieldFractions: [0, 0.25, 0.5, 0.75, 1],
      usableFieldCount: 5,
      imagePlaneZ: 105,
      sharedFocusShiftHalfRangeMm: 0.8,
      maxAstigmaticDifferenceMm: 0.24,
      maxAstigmaticDifferenceUm: 240,
      edgeTangentialShiftMm: -0.45,
      edgeSagittalShiftMm: -0.21,
      chromaticFocusSpreadMm: null,
      fields: [
        {
          fieldFraction: 0,
          label: "Center",
          fieldAngleDeg: 0,
          sampleCount: 51,
          validSampleCount: 51,
          clippedSampleCount: 0,
          chiefImageHeight: 0,
          tangentialBestFocusZ: 105,
          sagittalBestFocusZ: 105,
          petzvalBestFocusZ: 105,
          tangentialShiftMm: 0,
          sagittalShiftMm: 0,
          petzvalShiftMm: 0,
          astigmaticDifferenceMm: 0,
          astigmaticDifferenceUm: 0,
          chromaticFieldShifts: null,
          usable: true,
        },
        {
          fieldFraction: 0.25,
          label: "25%",
          fieldAngleDeg: 5,
          sampleCount: 51,
          validSampleCount: 49,
          clippedSampleCount: 2,
          chiefImageHeight: 5,
          tangentialBestFocusZ: 104.9,
          sagittalBestFocusZ: 104.95,
          petzvalBestFocusZ: 104.925,
          tangentialShiftMm: -0.1,
          sagittalShiftMm: -0.05,
          petzvalShiftMm: -0.075,
          astigmaticDifferenceMm: 0.05,
          astigmaticDifferenceUm: 50,
          chromaticFieldShifts: null,
          usable: true,
        },
        {
          fieldFraction: 0.5,
          label: "50%",
          fieldAngleDeg: 10,
          sampleCount: 51,
          validSampleCount: 47,
          clippedSampleCount: 4,
          chiefImageHeight: 10,
          tangentialBestFocusZ: 104.8,
          sagittalBestFocusZ: 104.9,
          petzvalBestFocusZ: 104.85,
          tangentialShiftMm: -0.2,
          sagittalShiftMm: -0.1,
          petzvalShiftMm: -0.15,
          astigmaticDifferenceMm: 0.1,
          astigmaticDifferenceUm: 100,
          chromaticFieldShifts: null,
          usable: true,
        },
        {
          fieldFraction: 0.75,
          label: "75%",
          fieldAngleDeg: 15,
          sampleCount: 51,
          validSampleCount: 45,
          clippedSampleCount: 6,
          chiefImageHeight: 15,
          tangentialBestFocusZ: 104.65,
          sagittalBestFocusZ: 104.77,
          petzvalBestFocusZ: 104.71,
          tangentialShiftMm: -0.35,
          sagittalShiftMm: -0.23,
          petzvalShiftMm: -0.29,
          astigmaticDifferenceMm: 0.12,
          astigmaticDifferenceUm: 120,
          chromaticFieldShifts: null,
          usable: true,
        },
        {
          fieldFraction: 1,
          label: "100%",
          fieldAngleDeg: 20,
          sampleCount: 51,
          validSampleCount: 43,
          clippedSampleCount: 8,
          chiefImageHeight: 20,
          tangentialBestFocusZ: 104.55,
          sagittalBestFocusZ: 104.79,
          petzvalBestFocusZ: 104.67,
          tangentialShiftMm: -0.45,
          sagittalShiftMm: -0.21,
          petzvalShiftMm: -0.33,
          astigmaticDifferenceMm: 0.24,
          astigmaticDifferenceUm: 240,
          chromaticFieldShifts: null,
          usable: true,
        },
      ],
    });
    mockComputeFieldCurvature.mockReturnValue(fieldCurvatureResult);
    mockComputeFieldCurvatureBundle.mockReturnValue({
      fieldCurvature: fieldCurvatureResult,
      chromaticFieldCurvature: fieldCurvatureResult,
    });
  });

  function makeSaResult(longitudinalSaMm: number) {
    return {
      nearAxisFraction: 0.1,
      marginalFraction: 0.95,
      longitudinalSaMm,
      longitudinalSaUm: longitudinalSaMm * 1000,
      currentPlaneRmsMm: 0.008,
      currentPlaneRmsUm: 8,
      currentPlanePeakMm: 0.012,
      currentPlanePeakUm: 12,
      bestFocusRmsMm: 0.003,
      bestFocusRmsUm: 3,
      bestFocusPeakMm: 0.005,
      bestFocusPeakUm: 5,
      nearAxisRealIntercept: 100,
      marginalRealIntercept: 100 + longitudinalSaMm,
      nearAxisImageHeight: 0,
      imagePlaneZ: 105,
      bestFocusZ: 104.2,
      bestFocusShiftMm: -0.8,
      validSampleCount: 10,
    };
  }

  it("shows undercorrected for negative SA", () => {
    mockComputeSphericalAberration.mockReturnValue(makeSaResult(-0.012));

    const { container } = render(<AberrationsPanel {...baseProps} />);
    expect(screen.getByText("(undercorrected)")).toBeTruthy();
    expect(screen.queryByText("LSA")).toBeNull();
    const metric = container.querySelector('[title*="Best-focus spread"]');
    expect(metric?.getAttribute("title")).toContain("best-fit image plane");
  });

  it("shows overcorrected for positive SA", () => {
    mockComputeSphericalAberration.mockReturnValue(makeSaResult(0.012));

    render(<AberrationsPanel {...baseProps} />);
    expect(screen.getByText("(overcorrected)")).toBeTruthy();
    expect(screen.queryByText("LSA")).toBeNull();
  });

  it("renders the spherical aberration chart when a profile is available", () => {
    mockComputeSphericalAberration.mockReturnValue(makeSaResult(-0.012));

    render(<AberrationsPanel {...baseProps} />);

    expect(screen.getByText(/One-sided real-ray transverse SA at best focus/i)).toBeTruthy();
  });

  it("labels the annular headline and plots longitudinal focus relative to the annulus datum", () => {
    mockComputeSphericalAberration.mockReturnValue({
      ...makeSaResult(-0.012),
      reference: "annulus-zone",
      innerStopHeightMm: 6,
      outerStopHeightMm: 30,
      datumStopHeightMm: 62 / 3,
    });
    mockComputeSAProfile.mockReturnValue(
      [0.25, 0.5, 0.75].map((fraction) => ({
        reference: "annulus-zone",
        fraction,
        longitudinalSaMm: 0.01 - fraction * 0.02,
      })),
    );

    render(<AberrationsPanel {...baseProps} />);
    expect(screen.getByText("Zonal SA across the annulus")).toBeTruthy();
    expect(screen.getByText("-12 µm")).toBeTruthy();
    expect(screen.getByText(/6\.00–30\.00 mm/)).toBeTruthy();
    expect(screen.getByText(/20\.67 mm/)).toBeTruthy();
    const chart = screen.getByText("Longitudinal SA from annulus datum (µm)").closest("svg")!;
    expect(chart.querySelector("polyline")?.getAttribute("points")).toBe("245.7,128.0 154.0,92.0 62.3,56.0");
    expect(screen.queryByText("(undercorrected)")).toBeNull();
  });

  it("keeps annular chart help and explains missing headline and blur independently", () => {
    mockComputeSphericalAberration.mockReturnValue(null);
    mockComputeSAProfile.mockReturnValue(
      [0.988, 0.99, 0.995].map((fraction) => ({
        reference: "annulus-zone",
        fraction,
        longitudinalSaMm: fraction - 0.99,
      })),
    );
    mockComputeSphericalAberrationBlurCharacter.mockReturnValue({
      unavailableReason: "No marginal candidate lies in the transmitted annulus.",
    });
    render(<AberrationsPanel {...baseProps} />);
    expect(screen.getByText(/Zonal SA across the annulus/)).toBeTruthy();
    expect(screen.getByText(/Front \/ rear blur unavailable/i).textContent).toMatch(/marginal candidate/);
    fireEvent.click(screen.getByRole("button", { name: "Spherical aberration help" }));
    expect(screen.getByText(/Zonal SA is the marginal focus/)).toBeTruthy();
  });

  it("shows the reason for unavailable blur alongside a valid zonal result", () => {
    mockComputeSphericalAberration.mockReturnValue({
      ...makeSaResult(0.00017),
      reference: "annulus-zone",
      innerStopHeightMm: 22,
      outerStopHeightMm: 37,
      datumStopHeightMm: 29,
    });
    mockComputeSphericalAberrationBlurCharacter.mockReturnValue({ unavailableReason: "The offset is too small." });
    render(<AberrationsPanel {...baseProps} />);
    expect(screen.getByText(/Front \/ rear blur unavailable/i).textContent).toContain("too small");
    expect(screen.getByText("Zonal SA across the annulus")).toBeTruthy();
  });

  it("renders the traced front/rear blur summary when available", () => {
    mockComputeSphericalAberration.mockReturnValue(makeSaResult(-0.012));

    render(<AberrationsPanel {...baseProps} />);

    expect(screen.getByText("FRONT / REAR BLUR")).toBeTruthy();
    expect(screen.getByText("Front edge-bright")).toBeTruthy();
    expect(screen.getByText("Rear center-bright")).toBeTruthy();
    expect(screen.getByText("(±0.006 mm, C/R 0.80 / 1.25)")).toBeTruthy();
  });

  it("renders spherical aberration and field curvature content", () => {
    mockComputeSphericalAberration.mockReturnValue(makeSaResult(-0.012));

    render(<AberrationsPanel {...baseProps} />);
    expect(screen.getAllByText("BEST-FOCUS SPREAD").length).toBeGreaterThan(0);
    expect(screen.getAllByText("3 µm").length).toBeGreaterThan(0);
    expect(screen.getAllByText("(peak 5 µm, shift -0.80 mm)").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Field Curves").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Astigmatism").length).toBeGreaterThan(0);
    expect(screen.getByText(/The first chart shows parabasal tangential and sagittal field curves/i)).toBeTruthy();
    expect(screen.getByText(/These charts plot the tangential-sagittal best-focus difference/i)).toBeTruthy();
    expect(screen.getByText(/Parabasal tangential and sagittal field curves with Petzval reference/i)).toBeTruthy();
    expect(screen.getByText(/Real-ray tangential and sagittal field curves from dense bundle solves/i)).toBeTruthy();
    expect(screen.getAllByText("PARA MAX SPLIT").length).toBeGreaterThan(0);
    expect(screen.getAllByText("OUTER SPLIT").length).toBeGreaterThan(0);
    expect(screen.getAllByText("240 µm").length).toBeGreaterThan(0);
    expect(screen.getAllByText("EDGE T / S").length).toBeGreaterThan(0);
    expect(screen.getByText("T -0.45 mm / S -0.21 mm")).toBeTruthy();
    expect(screen.getAllByText("5/5").length).toBeGreaterThan(0);
  });

  it("plots annulus-zone focus and split through the last whole Minolta RF 250 reference pair", async () => {
    const { computeFieldCurvatureBundle } = await vi.importActual<
      typeof import("../../../../../src/optics/analysis/aberration/fieldCurvature.js")
    >("../../../../../src/optics/analysis/aberration/fieldCurvature.js");
    mockComputeFieldCurvatureBundle.mockImplementation(computeFieldCurvatureBundle);
    const L = build(minoltaRf250);
    const state = prepareRuntimeState(L, 0, 0);
    const { container } = render(
      <AberrationsPanel
        {...baseProps}
        L={L}
        preparedState={state}
        currentEPSD={L.EP!.epSD}
        currentPhysStopSD={L.stopPhysSD}
      />,
    );

    expect(screen.getByText("Field Curves · Annulus-zone focus")).toBeTruthy();
    expect(screen.getByText("Astigmatism · Annulus-zone focus")).toBeTruthy();
    expect(
      screen.getAllByText(/Last plotted sample at 68.75%.*reference pair is incomplete at the next sample/i),
    ).toHaveLength(2);
    const titles = [...container.querySelectorAll("svg title")];
    expect(titles.some((title) => title.textContent.startsWith("Annulus-zone field curves"))).toBe(true);
    const split = titles.find((title) => title.textContent.startsWith("Annulus-zone astigmatism"));
    expect(split?.parentElement?.querySelector("polyline")?.getAttribute("points")?.trim().split(/\s+/)).toHaveLength(
      12,
    );
    expect(titles.some((title) => /parabasal|real-ray field curves/i.test(title.textContent))).toBe(false);
    expect(container.textContent).toContain("Annulus-zone chromatic field curvature");
    expect(mockComputeFieldCurvatureBundle).toHaveBeenCalled();
    const bundle = mockComputeFieldCurvatureBundle.mock.results.find(
      ({ type, value }) => type === "return" && value.fieldCurvature?.reference === "annulus-zone",
    )?.value;
    for (const result of [bundle?.fieldCurvature, bundle?.chromaticFieldCurvature]) {
      expect(result?.edgeTangentialShiftMm).toBeNull();
      expect(result?.edgeSagittalShiftMm).toBeNull();
    }
    expect(screen.getByTitle(/widest separation between any two channels/i)).toBeTruthy();

    // The dedicated Chromatic tab opens in a later stage. Exercise its field-focus reader with that guard lifted.
    const availability = vi
      .spyOn(movementSupport, "analysisSectionAvailability")
      .mockImplementation((section, pose, lens) =>
        movementSupport.analysisSectionAvailabilityWithPathRefusals(section, pose, lens, {
          "folded-annular": ["distortion", "vignetting"],
        }),
      );
    onTestFinished(() => availability.mockRestore());
    render(
      <ChromaticTab
        {...baseProps}
        L={L}
        preparedState={state}
        currentEPSD={L.EP!.epSD}
        currentPhysStopSD={L.stopPhysSD}
      />,
    );
    expect(screen.getByText("Chromatic Annulus-zone Field Focus (T/S)")).toBeTruthy();
    expect(screen.getByText(/common axial datum for every wavelength/i)).toBeTruthy();
    const edge = screen.getByText("EDGE FOCUS").parentElement;
    expect(edge?.textContent).toContain("n/a");
  });

  it("renders both field sections after the clear folded path is enabled", () => {
    vi.spyOn(movementSupport, "analysisSectionAvailability").mockImplementation((section, pose, lens) =>
      movementSupport.analysisSectionAvailabilityWithPathRefusals(section, pose, lens, {
        "folded-clear": ["chromatic", "coma", "distortion", "vignetting"],
      }),
    );
    render(<AberrationsPanel {...baseProps} L={registerRuntimeFixture({ ...baseProps.L, isFoldedOptics: true })} />);
    expect(screen.getByText("Field Curves")).toBeTruthy();
    expect(screen.getByText("Astigmatism")).toBeTruthy();
    expect(mockComputeFieldCurvatureBundle).toHaveBeenCalled();
  });

  it("labels the concentric mirror field curves and edge shifts relative to the curved image surface", async () => {
    const { container } = await renderFoldedFieldPanel("reference-concentric-mirror-curved-focus");
    const titles = Array.from(container.querySelectorAll("svg title"), (title) => title.textContent);
    expect(titles.find((title) => title.startsWith("Parabasal field-curvature plot"))).toContain(
      "relative to the image surface",
    );
    expect(titles.find((title) => title.startsWith("Real-ray field curves"))).toContain(
      "relative to the image surface",
    );
    expect(
      screen.getByTitle("Edge-field parabasal tangential and sagittal shifts relative to the image surface."),
    ).toBeTruthy();
  });

  it.each([
    ["reference-cassegrain-back-focus", 8],
    ["reference-gregorian-secondary", 5.6],
  ])("shows unavailable field and astigmatism diagnostics for %s at f/%s", async (key, fNumber) => {
    await renderFoldedFieldPanel(key, fNumber);
    expect(screen.getByText(/Unable to compute usable field-curve diagnostics/i)).toBeTruthy();
    expect(screen.getByText(/Unable to compute usable in-circle astigmatism diagnostics/i)).toBeTruthy();
    expect(screen.queryByText(/The first chart shows parabasal|These charts plot/i)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Field curves help" }));
    expect(screen.getByRole("tooltip").textContent).toContain("Annulus-zone field focus is unavailable");
    fireEvent.click(screen.getByRole("button", { name: "Field curves help" }));
    fireEvent.click(screen.getByRole("button", { name: "Astigmatism help" }));
    expect(screen.getByRole("tooltip").textContent).toContain("Annulus-zone astigmatism is unavailable");
  });

  it.each(["reference-newtonian-side-focus", "reference-folded-diffractive-plate"])(
    "displays the axial-plane refusal for %s",
    (key) => {
      render(<AberrationsPanel {...baseProps} L={build(CATALOG_CONSTRUCTION_FIXTURES[key])} />);
      expect(
        screen.getByText("Field curvature and astigmatism require an axial image plane on a folded optical path."),
      ).toBeTruthy();
      expect(mockComputeFieldCurvatureBundle).not.toHaveBeenCalled();
    },
  );

  it.each([false, true])("handles 1 mm of builder shift with a blocking surface present: %s", (blocked) => {
    const draft = createTemplate();
    draft.perspectiveControl = { shiftRangeMm: [-5, 5], tiltRangeDeg: [0, 0] };
    if (blocked) {
      draft.surfaces = draft.surfaces.map((surface) => (surface.label === "STO" ? { ...surface, sd: 5 } : surface));
      draft.surfaces.unshift({ label: "MASK", R: "flat", d: 1, sd: 1, interaction: { type: "block" } });
    }
    expect(draft.opticalPath).toBeUndefined();
    const validated = validateDraft(draft);
    if (!validated.ok) throw new Error(validated.issues.join("\n"));
    const L = validated.lens;
    expect(L.isFoldedOptics).toBe(blocked);
    const preparedState = prepareRuntimeState(L, 0, 0);
    const perspectiveTraceContext = createPerspectiveTraceContext({
      preparedState,
      movement: { shiftMm: 1, tiltDeg: 0 },
    });
    expect(perspectiveTraceContext.pose.active).toBe(true);
    const analysisContext = createAnalysisComputationContext(
      createAnalysisRequest({ ...baseProps, preparedState, perspectiveTraceContext, dynamicEFL: L.EFL }),
    );

    render(<AberrationsPanel {...baseProps} L={L} preparedState={preparedState} analysisContext={analysisContext} />);

    expect(screen.getByText("Intrinsic Lens-Axis Spherical Aberration (Classical)")).toBeTruthy();
    expect(Boolean(screen.queryByText(/field result below is recomputed/i))).toBe(!blocked);
    expect(Boolean(screen.queryByText("Fixed-Sensor Field Focus & Astigmatism"))).toBe(!blocked);
    expect(Boolean(screen.queryByText(/Field curvature and astigmatism require an axial image plane/i))).toBe(blocked);
    expect(mockComputeFieldCurvatureBundle).not.toHaveBeenCalled();
  });

  it("forwards aberration-control state into spherical and field-curvature calculations", () => {
    mockComputeSphericalAberration.mockReturnValue(makeSaResult(-0.012));

    render(<AberrationsPanel {...baseProps} aberrationT={0.42} />);

    expect(mockComputeSphericalAberration).toHaveBeenCalledWith(
      expect.objectContaining({
        preparedGeometry: expect.objectContaining({
          focusT: baseProps.focusT,
          zoomT: baseProps.zoomT,
          aberrationT: 0.42,
          z: baseProps.zPos,
        }),
        aperture: {
          entrancePupilSemiDiameterMm: baseProps.currentEPSD,
          stopSemiDiameterMm: baseProps.currentPhysStopSD,
        },
      }),
    );
    expect(mockComputeSAProfile).toHaveBeenCalledWith(
      expect.objectContaining({
        preparedGeometry: expect.objectContaining({
          focusT: baseProps.focusT,
          zoomT: baseProps.zoomT,
          aberrationT: 0.42,
          z: baseProps.zPos,
        }),
        aperture: {
          entrancePupilSemiDiameterMm: baseProps.currentEPSD,
          stopSemiDiameterMm: baseProps.currentPhysStopSD,
        },
      }),
    );
    expect(mockComputeSphericalAberrationBlurCharacter).toHaveBeenCalledWith(
      expect.objectContaining({
        preparedGeometry: expect.objectContaining({
          focusT: baseProps.focusT,
          zoomT: baseProps.zoomT,
          aberrationT: 0.42,
          z: baseProps.zPos,
        }),
        aperture: {
          entrancePupilSemiDiameterMm: baseProps.currentEPSD,
          stopSemiDiameterMm: baseProps.currentPhysStopSD,
        },
      }),
      expect.anything(),
    );
    expect(mockComputeFieldCurvatureBundle).toHaveBeenCalledTimes(1);
    expect(mockComputeFieldCurvatureBundle).toHaveBeenCalledWith(
      expect.objectContaining({
        preparedGeometry: expect.objectContaining({
          focusT: baseProps.focusT,
          zoomT: baseProps.zoomT,
          aberrationT: 0.42,
          z: baseProps.zPos,
        }),
        aperture: {
          entrancePupilSemiDiameterMm: baseProps.currentEPSD,
          stopSemiDiameterMm: baseProps.currentPhysStopSD,
        },
        fieldGeometry: null,
      }),
    );
    expect(mockComputeFieldCurvature).not.toHaveBeenCalled();
  });

  it("uses the prepared analysis state when supplied to aberration sections", () => {
    mockComputeSphericalAberration.mockReturnValue(makeSaResult(-0.012));
    const preparedState = makePreparedState();

    render(<AberrationsPanel {...baseProps} aberrationT={0.42} preparedState={preparedState} />);

    expect(mockComputeSphericalAberration).toHaveBeenCalledWith(
      expect.objectContaining({
        preparedGeometry: expect.objectContaining({
          focusT: preparedState.focusT,
          zoomT: preparedState.zoomT,
          aberrationT: preparedState.aberrationT,
          z: preparedState.z,
        }),
        aperture: {
          entrancePupilSemiDiameterMm: baseProps.currentEPSD,
          stopSemiDiameterMm: baseProps.currentPhysStopSD,
        },
      }),
    );
    expect(mockComputeSAProfile).toHaveBeenCalledWith(
      expect.objectContaining({
        preparedGeometry: expect.objectContaining({
          focusT: preparedState.focusT,
          zoomT: preparedState.zoomT,
          aberrationT: preparedState.aberrationT,
          z: preparedState.z,
        }),
        aperture: {
          entrancePupilSemiDiameterMm: baseProps.currentEPSD,
          stopSemiDiameterMm: baseProps.currentPhysStopSD,
        },
      }),
    );
    expect(mockComputeFieldCurvatureBundle).toHaveBeenCalledWith(
      expect.objectContaining({
        preparedGeometry: preparedState,
        aperture: {
          entrancePupilSemiDiameterMm: baseProps.currentEPSD,
          stopSemiDiameterMm: baseProps.currentPhysStopSD,
        },
      }),
    );
  });

  it("refreshes spherical and field requests for every control and reuses unchanged renders", () => {
    mockComputeSphericalAberration.mockReturnValue(makeSaResult(-0.012));
    const { rerender } = render(<AberrationsPanel {...baseProps} />);
    const first = mockComputeSphericalAberration.mock.calls[0][0];
    const firstField = mockComputeFieldCurvatureBundle.mock.calls[0][0];
    rerender(<AberrationsPanel {...baseProps} />);
    expect(mockComputeSphericalAberration).toHaveBeenCalledTimes(1);
    expect(mockComputeFieldCurvatureBundle).toHaveBeenCalledTimes(1);

    let props = { ...baseProps, aberrationT: 0 };
    for (const change of [
      { focusT: 0.2 },
      { zoomT: 0.3 },
      { aberrationT: 0.4 },
      { currentEPSD: 8 },
      { currentPhysStopSD: 4 },
      { zPos: [1, 6] },
      { L: buildSimplePositiveElementLens("sa-panel-replacement") },
    ]) {
      const count = mockComputeSphericalAberration.mock.calls.length;
      props = { ...props, ...change };
      rerender(<AberrationsPanel {...props} />);
      expect(mockComputeSphericalAberration).toHaveBeenCalledTimes(count + 1);
      expect(mockComputeFieldCurvatureBundle).toHaveBeenCalledTimes(count + 1);
      const fieldRequest = mockComputeFieldCurvatureBundle.mock.lastCall![0];
      expect(fieldRequest).not.toBe(firstField);
      const request = mockComputeSphericalAberration.mock.lastCall![0];
      expect(fieldRequest).toBe(request);
      expect(request).not.toBe(first);
      expect(request.preparedGeometry).toMatchObject({
        focusT: props.focusT,
        zoomT: props.zoomT,
        aberrationT: props.aberrationT,
        z: props.zPos,
      });
      expect(request.aperture).toEqual({
        entrancePupilSemiDiameterMm: props.currentEPSD,
        stopSemiDiameterMm: props.currentPhysStopSD,
      });
      rerender(<AberrationsPanel {...props} />);
      expect(mockComputeSphericalAberration).toHaveBeenCalledTimes(count + 1);
      expect(mockComputeFieldCurvatureBundle).toHaveBeenCalledTimes(count + 1);
    }
    const count = mockComputeFieldCurvatureBundle.mock.calls.length;
    const fieldGeometry = { halfFieldDeg: 12, yRatio: 0.8, b: 4, epRatio: 5 };
    rerender(<AberrationsPanel {...props} fieldGeometry={fieldGeometry} />);
    expect(mockComputeFieldCurvatureBundle).toHaveBeenCalledTimes(count + 1);
    expect(mockComputeFieldCurvatureBundle.mock.lastCall![0].fieldGeometry).toEqual(fieldGeometry);
    rerender(<AberrationsPanel {...props} fieldGeometry={{ ...fieldGeometry }} />);
    expect(mockComputeFieldCurvatureBundle).toHaveBeenCalledTimes(count + 1);
  });

  it("forwards aberration-control state into coma calculations", () => {
    render(
      <ComaTab
        L={baseProps.L}
        t={baseProps.t}
        zPos={baseProps.zPos}
        focusT={baseProps.focusT}
        zoomT={baseProps.zoomT}
        aberrationT={0.42}
        currentEPSD={baseProps.currentEPSD}
        currentPhysStopSD={baseProps.currentPhysStopSD}
      />,
    );

    expect(mockComputeComaAnalysis).toHaveBeenCalledWith(
      expect.objectContaining({
        preparedGeometry: expect.objectContaining({
          z: baseProps.zPos,
          focusT: baseProps.focusT,
          zoomT: baseProps.zoomT,
          aberrationT: 0.42,
        }),
        aperture: {
          entrancePupilSemiDiameterMm: baseProps.currentEPSD,
          stopSemiDiameterMm: baseProps.currentPhysStopSD,
        },
        fieldGeometry: null,
        sampling: {},
      }),
    );
  });

  it("uses the prepared analysis state when supplied to coma sections", () => {
    const preparedState = makePreparedState();

    render(
      <ComaTab
        L={baseProps.L}
        t={baseProps.t}
        zPos={baseProps.zPos}
        focusT={baseProps.focusT}
        zoomT={baseProps.zoomT}
        aberrationT={0.42}
        currentEPSD={baseProps.currentEPSD}
        currentPhysStopSD={baseProps.currentPhysStopSD}
        preparedState={preparedState}
      />,
    );

    expect(mockComputeComaAnalysis).toHaveBeenCalledWith(
      expect.objectContaining({
        preparedGeometry: preparedState,
        aperture: {
          entrancePupilSemiDiameterMm: baseProps.currentEPSD,
          stopSemiDiameterMm: baseProps.currentPhysStopSD,
        },
        fieldGeometry: null,
        sampling: {},
      }),
    );
  });

  it("forwards precomputed field geometry into coma and field-curvature calculations", () => {
    const fieldGeometry = { halfFieldDeg: 12, yRatio: 0.8, b: 4, epRatio: 5 };

    mockComputeSphericalAberration.mockReturnValue(makeSaResult(-0.012));
    render(<AberrationsPanel {...baseProps} fieldGeometry={fieldGeometry} />);
    expect(mockComputeFieldCurvatureBundle).toHaveBeenCalledWith(
      expect.objectContaining({
        preparedGeometry: expect.objectContaining({
          focusT: baseProps.focusT,
          zoomT: baseProps.zoomT,
          aberrationT: 0,
          z: baseProps.zPos,
        }),
        aperture: {
          entrancePupilSemiDiameterMm: baseProps.currentEPSD,
          stopSemiDiameterMm: baseProps.currentPhysStopSD,
        },
        fieldGeometry,
      }),
    );

    cleanup();
    mockComputeComaAnalysis.mockClear();
    render(
      <ComaTab
        L={baseProps.L}
        t={baseProps.t}
        zPos={baseProps.zPos}
        focusT={baseProps.focusT}
        zoomT={baseProps.zoomT}
        currentEPSD={baseProps.currentEPSD}
        currentPhysStopSD={baseProps.currentPhysStopSD}
        fieldGeometry={fieldGeometry}
      />,
    );

    expect(mockComputeComaAnalysis).toHaveBeenCalledWith(
      expect.objectContaining({
        preparedGeometry: expect.objectContaining({
          z: baseProps.zPos,
          focusT: baseProps.focusT,
          zoomT: baseProps.zoomT,
          aberrationT: 0,
        }),
        aperture: {
          entrancePupilSemiDiameterMm: baseProps.currentEPSD,
          stopSemiDiameterMm: baseProps.currentPhysStopSD,
        },
        fieldGeometry,
        sampling: {},
      }),
    );
  });

  it("passes the selected detailed coma field fraction into calculations", () => {
    render(
      <ComaTab
        L={baseProps.L}
        t={baseProps.t}
        zPos={baseProps.zPos}
        focusT={baseProps.focusT}
        zoomT={baseProps.zoomT}
        currentEPSD={baseProps.currentEPSD}
        currentPhysStopSD={baseProps.currentPhysStopSD}
      />,
    );

    mockComputeComaAnalysis.mockClear();
    fireEvent.click(screen.getByRole("button", { name: "100%" }));

    expect(mockComputeComaAnalysis).toHaveBeenLastCalledWith(
      expect.objectContaining({
        preparedGeometry: expect.objectContaining({
          z: baseProps.zPos,
          focusT: baseProps.focusT,
          zoomT: baseProps.zoomT,
          aberrationT: 0,
        }),
        aperture: {
          entrancePupilSemiDiameterMm: baseProps.currentEPSD,
          stopSemiDiameterMm: baseProps.currentPhysStopSD,
        },
        fieldGeometry: null,
        sampling: { comaDetailFieldFraction: 1 },
      }),
    );
  });

  it("keeps detail fields separate from the supplied cached coma and reuses the default on return", () => {
    const preparedState = makePreparedState();
    const request = createAnalysisRequest({
      preparedState,
      dynamicEFL: 50,
      currentEPSD: 8,
      currentPhysStopSD: 4,
      fieldGeometry: { halfFieldDeg: 10, yRatio: 1, b: 2, epRatio: 3 },
      sampling: { comaFanSampleCount: 9 },
    });
    const context = createAnalysisComputationContext(request);
    const props = { ...baseProps, analysisContext: context };
    const { rerender } = render(<ComaTab {...props} />);
    expect(mockComputeComaAnalysis).toHaveBeenLastCalledWith(request);
    const defaultResult = context.computeComaAnalysis();
    expect(mockComputeComaAnalysis).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: "100%" }));
    const detailRequest = mockComputeComaAnalysis.mock.lastCall![0];
    expect(detailRequest).not.toBe(request);
    expect(detailRequest.preparedGeometry).toBe(preparedState);
    expect(detailRequest.aperture).toEqual({ entrancePupilSemiDiameterMm: 10, stopSemiDiameterMm: 5 });
    expect(detailRequest.fieldGeometry).toBeNull();
    expect(detailRequest.sampling).toEqual({ comaDetailFieldFraction: 1 });

    fireEvent.click(screen.getByRole("button", { name: "25%" }));
    expect(mockComputeComaAnalysis).toHaveBeenCalledTimes(3);
    expect(mockComputeComaAnalysis.mock.lastCall![0].sampling).toEqual({ comaDetailFieldFraction: 0.25 });
    rerender(<ComaTab {...props} />);
    expect(mockComputeComaAnalysis).toHaveBeenCalledTimes(3);

    const fieldGeometry = { halfFieldDeg: 12, yRatio: 0.8, b: 4, epRatio: 5 };
    rerender(<ComaTab {...props} currentEPSD={6} currentPhysStopSD={3} fieldGeometry={fieldGeometry} />);
    expect(mockComputeComaAnalysis).toHaveBeenCalledTimes(4);
    expect(mockComputeComaAnalysis.mock.lastCall![0]).toMatchObject({
      aperture: { entrancePupilSemiDiameterMm: 6, stopSemiDiameterMm: 3 },
      fieldGeometry,
      sampling: { comaDetailFieldFraction: 0.25 },
    });
    fireEvent.click(screen.getByRole("button", { name: /^Default/ }));
    expect(mockComputeComaAnalysis).toHaveBeenCalledTimes(4);
    expect(context.computeComaAnalysis()).toBe(defaultResult);
  });

  it("labels field curve direction correctly: positive shift toward sensor, negative toward lens", () => {
    mockComputeSphericalAberration.mockReturnValue(makeSaResult(-0.012));
    render(<AberrationsPanel {...baseProps} />);

    // In the SVG plots: positive shift (aft) is at the top, labeled "Toward sensor"
    // Negative shift (fore) is at the bottom, labeled "Toward lens"
    expect(screen.getAllByText("Toward sensor").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Toward lens").length).toBeGreaterThan(0);
  });

  it("keeps field curves uncapped while omitting out-of-circle astigmatism", () => {
    mockComputeSphericalAberration.mockReturnValue(makeSaResult(-0.012));
    const wideFieldCurvature = withCurveFields({
      fieldFractions: [0, 0.25, 0.5, 0.75, 1],
      usableFieldCount: 5,
      imagePlaneZ: 105,
      sharedFocusShiftHalfRangeMm: 40,
      maxAstigmaticDifferenceMm: 30,
      maxAstigmaticDifferenceUm: 30000,
      edgeTangentialShiftMm: -25,
      edgeSagittalShiftMm: 5,
      chromaticFocusSpreadMm: null,
      fields: [
        {
          fieldFraction: 0,
          label: "Center",
          fieldAngleDeg: 0,
          sampleCount: 51,
          validSampleCount: 51,
          clippedSampleCount: 0,
          chiefImageHeight: 0,
          tangentialBestFocusZ: 105,
          sagittalBestFocusZ: 105,
          petzvalBestFocusZ: 105,
          tangentialShiftMm: 0,
          sagittalShiftMm: 0,
          petzvalShiftMm: 0,
          astigmaticDifferenceMm: 0,
          astigmaticDifferenceUm: 0,
          chromaticFieldShifts: null,
          usable: true,
        },
        {
          fieldFraction: 0.25,
          label: "25%",
          fieldAngleDeg: 5,
          sampleCount: 51,
          validSampleCount: 49,
          clippedSampleCount: 2,
          chiefImageHeight: 5,
          tangentialBestFocusZ: 95,
          sagittalBestFocusZ: 101,
          petzvalBestFocusZ: 92,
          tangentialShiftMm: -10,
          sagittalShiftMm: -4,
          petzvalShiftMm: -13,
          astigmaticDifferenceMm: 6,
          astigmaticDifferenceUm: 6000,
          chromaticFieldShifts: null,
          usable: true,
        },
        {
          fieldFraction: 0.5,
          label: "50%",
          fieldAngleDeg: 10,
          sampleCount: 51,
          validSampleCount: 47,
          clippedSampleCount: 4,
          chiefImageHeight: 10,
          tangentialBestFocusZ: 90,
          sagittalBestFocusZ: 102,
          petzvalBestFocusZ: 86,
          tangentialShiftMm: -15,
          sagittalShiftMm: -3,
          petzvalShiftMm: -19,
          astigmaticDifferenceMm: 12,
          astigmaticDifferenceUm: 12000,
          chromaticFieldShifts: null,
          usable: true,
        },
        {
          fieldFraction: 0.75,
          label: "75%",
          fieldAngleDeg: 15,
          sampleCount: 51,
          validSampleCount: 45,
          clippedSampleCount: 6,
          chiefImageHeight: 15,
          tangentialBestFocusZ: 85,
          sagittalBestFocusZ: 103,
          petzvalBestFocusZ: 81,
          tangentialShiftMm: -20,
          sagittalShiftMm: -2,
          petzvalShiftMm: -24,
          astigmaticDifferenceMm: 18,
          astigmaticDifferenceUm: 18000,
          chromaticFieldShifts: null,
          usable: true,
        },
        {
          fieldFraction: 1,
          label: "100%",
          fieldAngleDeg: 20,
          sampleCount: 51,
          validSampleCount: 43,
          clippedSampleCount: 8,
          chiefImageHeight: 20,
          tangentialBestFocusZ: 80,
          sagittalBestFocusZ: 110,
          petzvalBestFocusZ: 75,
          tangentialShiftMm: -25,
          sagittalShiftMm: 5,
          petzvalShiftMm: -30,
          astigmaticDifferenceMm: 30,
          astigmaticDifferenceUm: 30000,
          chromaticFieldShifts: null,
          usable: true,
        },
      ],
    });
    mockComputeFieldCurvatureBundle.mockReturnValue({
      fieldCurvature: wideFieldCurvature,
      chromaticFieldCurvature: wideFieldCurvature,
    });

    render(<AberrationsPanel {...baseProps} />);
    expect(screen.queryByText(/Scale capped to image circle/i)).toBeNull();
    expect(screen.getAllByText("5/5").length).toBeGreaterThan(0);
    expect(screen.getAllByText("30000 µm").length).toBeGreaterThan(0);
  });

  it("shows fallback copy when field-curvature computation fails", () => {
    mockComputeSphericalAberration.mockReturnValue(makeSaResult(-0.012));
    mockComputeFieldCurvatureBundle.mockReturnValue({
      fieldCurvature: null,
      chromaticFieldCurvature: null,
    });

    render(<AberrationsPanel {...baseProps} />);
    expect(screen.getByText(/Unable to compute usable field-curve diagnostics/i)).toBeTruthy();
    expect(screen.getByText(/Unable to compute usable in-circle astigmatism diagnostics/i)).toBeTruthy();
  });

  it("toggles the spherical aberration section and reports the new expanded state", () => {
    mockComputeSphericalAberration.mockReturnValue(makeSaResult(-0.012));
    mockComputeSAProfile.mockReturnValue([
      { fraction: 0, transverseSaMm: -0.01 },
      { fraction: 1, transverseSaMm: 0.01 },
    ]);
    const onExpandedChange = vi.fn();

    render(<AberrationsPanel {...baseProps} onExpandedChange={onExpandedChange} />);

    fireEvent.click(screen.getAllByText("LESS")[0].closest("button")!);

    expect(onExpandedChange).toHaveBeenCalledWith(false);
    expect(screen.getAllByText("MORE").length).toBeGreaterThan(0);
  });

  it("toggles the field-curvature section body independently", () => {
    mockComputeSphericalAberration.mockReturnValue(makeSaResult(-0.012));

    render(<AberrationsPanel {...baseProps} />);
    fireEvent.click(screen.getAllByText("LESS")[1].closest("button")!);

    expect(screen.queryByText(/The first chart shows parabasal tangential and sagittal field curves/i)).toBeNull();
    expect(screen.getByText(/These charts plot the tangential-sagittal best-focus difference/i)).toBeTruthy();
    expect(screen.getAllByText("MORE").length).toBeGreaterThan(0);
  });

  it("toggles the astigmatism section body independently", () => {
    mockComputeSphericalAberration.mockReturnValue(makeSaResult(-0.012));

    render(<AberrationsPanel {...baseProps} />);
    fireEvent.click(screen.getAllByText("LESS")[2].closest("button")!);

    expect(screen.queryByText(/These charts plot the tangential-sagittal best-focus difference/i)).toBeNull();
    expect(screen.getByText(/The first chart shows parabasal tangential and sagittal field curves/i)).toBeTruthy();
    expect(screen.getAllByText("MORE").length).toBeGreaterThan(0);
  });

  it("syncs the spherical aberration section with the expanded prop", () => {
    mockComputeSphericalAberration.mockReturnValue(makeSaResult(-0.012));
    mockComputeSAProfile.mockReturnValue([
      { fraction: 0, transverseSaMm: -0.01 },
      { fraction: 1, transverseSaMm: 0.01 },
    ]);

    const { rerender } = render(<AberrationsPanel {...baseProps} expanded={true} />);
    expect(screen.getAllByText("LESS").length).toBe(3);
    expect(screen.getByText(/Real-ray transverse SA at best focus/i)).toBeTruthy();
    expect(screen.getByText(/The first chart shows parabasal tangential and sagittal field curves/i)).toBeTruthy();
    expect(screen.getByText(/These charts plot the tangential-sagittal best-focus difference/i)).toBeTruthy();

    rerender(<AberrationsPanel {...baseProps} expanded={false} />);
    expect(screen.getAllByText("MORE").length).toBe(1);
    expect(screen.queryByText(/Real-ray transverse SA at best focus/i)).toBeNull();
    expect(screen.getByText(/The first chart shows parabasal tangential and sagittal field curves/i)).toBeTruthy();
    expect(screen.getByText(/These charts plot the tangential-sagittal best-focus difference/i)).toBeTruthy();
  });
});

it("renders the available chromatic diagnostics while field curvature is refused", () => {
  const override = vi.spyOn(movementSupport, "analysisSectionAvailability").mockImplementation((section, pose, lens) =>
    movementSupport.analysisSectionAvailabilityWithPathRefusals(section, pose, lens, {
      "sequential-annular": ["field-curvature"],
    }),
  );
  const fieldCurvature = vi.spyOn(analysisJobs, "computeFieldCurvatureBundle");
  onTestFinished(() => {
    cleanup();
    override.mockRestore();
    fieldCurvature.mockRestore();
  });
  const draft = createTemplate();
  draft.surfaces = draft.surfaces.map((surface) => (surface.label === "STO" ? { ...surface, innerSd: 1 } : surface));
  const validated = validateDraft(draft);
  if (!validated.ok) throw new Error(validated.issues.join("\n"));

  render(<ChromaticTab {...baseProps} L={validated.lens} />);

  expect(screen.getByText("Chromatic Analysis")).toBeTruthy();
  expect(screen.getByText("Axial Color (LoCA)")).toBeTruthy();
  expect(screen.getByText("Lateral Color (TCA)")).toBeTruthy();
  expect(screen.getByText("Chromatic Field Focus (T/S)")).toBeTruthy();
  expect(screen.getByText(/Chromatic field focus is unavailable.*centrally obstructed stop/)).toBeTruthy();
  expect(screen.queryByText(/^field-focus spread$/i)).toBeNull();
  expect(screen.queryByText("Calculating…")).toBeNull();
  expect(fieldCurvature).not.toHaveBeenCalled();
});
