// @vitest-environment jsdom

import { mtfLimitationText } from "../../../../../../src/components/display/analysis/mtf/mtfNoteText.js";
import { cleanup, fireEvent, render, renderHook, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import FieldMapTab from "../../../../../../src/components/display/analysis/fieldMap/FieldMapTab.js";
import MtfTab from "../../../../../../src/components/display/analysis/MtfTab.js";
import {
  fieldSeries,
  sortedFields,
  fieldHeight,
} from "../../../../../../src/components/display/analysis/mtf/mtfChartSeries.js";
import { computeMtf } from "../../../../../../src/optics/mtf.js";
import type { MtfResult } from "../../../../../../src/types/mtf.js";
import FieldMapSvg, {
  type FieldMapProbe,
} from "../../../../../../src/components/display/analysis/fieldMap/FieldMapSvg.js";
import {
  annulusZoneCurveNote,
  fieldCurvaturePlotFields,
} from "../../../../../../src/components/display/analysis/FieldCurvaturePlot.js";
import {
  FIELD_MAP_METRICS,
  fieldMapMetric,
} from "../../../../../../src/components/display/analysis/fieldMap/fieldMapMetrics.js";
import useFieldMapLayers, {
  type FieldMapLayer,
} from "../../../../../../src/components/display/analysis/fieldMap/useFieldMapLayers.js";
import {
  analysisSectionAvailability,
  createAnalysisComputationContext,
  fieldMapFrame,
  radialProfile,
  radialProfileExtentMm,
  readRadialProfile,
  type AnalysisRequest,
  type AnalysisComputationContext,
} from "../../../../../../src/optics/analysis.js";
import { useMtfChartRequest } from "../../../../../../src/components/display/analysis/mtf/useMtfTabModel.js";
import { DEFAULT_MTF_PREFERENCES, resolveMtfPreferences } from "../../../../../../src/utils/state/mtfPreferences.js";
import themes from "../../../../../../src/utils/theme/themes.js";
import { syntheticMtfResult } from "../mtfFixtures.js";

import Mirotar from "../../../../../../src/lens-data/carl-zeiss-oberkochen/ZeissMirotarf45500mm.data.js";
import Nikon1000 from "../../../../../../src/lens-data/nikon/NikonReflexNikkor1000mmf11.data.js";
import Cassegrain from "../../../../../../src/lens-data/reference/ReferenceCassegrainBackFocus.data.js";
import Gregorian from "../../../../../../src/lens-data/reference/ReferenceGregorianSecondary.data.js";
import ReflexNikkorRaw from "../../../../../../src/lens-data/nikon/NikonReflexNikkor500mmf8New.data.js";
import MinoltaRfRaw from "../../../../../../src/lens-data/minolta/Minolta250mmf56RF.data.js";
import { installMatchMediaMock } from "../../../../../testUtils.js";
import { constructionFixtureData } from "../../../../optics/constructionFixtures.js";
import {
  analysisRequestAt,
  analysisRequestForLens,
  build,
  buildImageGapFocusLens,
} from "../../../../optics/testLensFixtures.js";

const mtfWorker = vi.hoisted(() => ({ result: null as MtfResult | null, compute: vi.fn() }));
vi.mock("../../../../../../src/components/hooks/useMtfComputation.js", () => ({
  useMtfComputation: (lens: unknown, request: unknown, options: unknown) => {
    if (request) mtfWorker.compute(lens, request, options);
    return { result: request ? mtfWorker.result : null, running: false, stale: false, error: null, phase: null };
  },
}));

function mapInput(L: ReturnType<typeof build>, request: AnalysisRequest, context?: AnalysisComputationContext) {
  return {
    L,
    preparedState: request.preparedGeometry,
    analysisContext: context ?? createAnalysisComputationContext(request),
    inputs: {
      focusT: request.preparedGeometry.focusT,
      zoomT: request.preparedGeometry.zoomT,
      aberrationT: request.preparedGeometry.aberrationT,
      currentEPSD: request.aperture.entrancePupilSemiDiameterMm,
      currentPhysStopSD: request.aperture.stopSemiDiameterMm,
      dynamicEFL: request.dynamicEFL,
      fNumber: L.FOPEN,
    },
  };
}

function layer(id: Parameters<typeof fieldMapMetric>[0], values: readonly (number | null)[]): FieldMapLayer {
  const metric = fieldMapMetric(id);
  return {
    metric,
    label: metric.label,
    profile: radialProfile(values.map((value, i) => ({ radiusMm: i * 10, value }))),
    pending: false,
    stale: false,
    note: null,
  };
}

/* 36 mm across 304 view units. */
const SCALE = 304 / 36;

afterEach(() => {
  cleanup();
  window.history.replaceState(null, "", "/");
  mtfWorker.result = null;
  mtfWorker.compute.mockClear();
});

describe("FieldMapSvg", () => {
  it("draws a ring where the lines measure crosses each round level, about the optical axis", () => {
    render(
      <FieldMapSvg
        frame={fieldMapFrame("135-full-frame")}
        lines={layer("illumination", [1, 0.7, 0.3])}
        fill={null}
        t={themes.dark}
        probe={null}
        onProbe={() => undefined}
        ariaLabel="Test map"
      />,
    );

    const rings = Array.from(
      screen.getByRole("img", { name: "Test map" }).querySelectorAll(`[data-layer="lines"] circle[stroke-width="1.1"]`),
    );
    // Levels 40, 60 and 80 % fall on the straight segments between the samples.
    const expectedMm = [10 + (10 * (0.7 - 0.4)) / 0.4, 10 + (10 * (0.7 - 0.6)) / 0.4, (10 * (1 - 0.8)) / 0.3];
    const radii = rings.map((ring) => Number(ring.getAttribute("r")));
    expect(radii).toHaveLength(3);
    radii.forEach((radius, i) => expect(radius).toBeCloseTo(expectedMm[i] * SCALE, 9));
    expect(new Set(rings.map((ring) => ring.getAttribute("cx")))).toEqual(new Set(["160"]));
    expect(screen.getByRole("img", { name: "Test map" }).querySelector(`[data-layer="fill"]`)).toBeNull();
  });

  it("adds unlabelled finer lines between the labelled index lines at a finer detail", () => {
    render(
      <FieldMapSvg
        frame={fieldMapFrame("135-full-frame")}
        lines={layer("illumination", [1, 0.7, 0.3])}
        fill={null}
        detail="fine"
        t={themes.dark}
        probe={null}
        onProbe={() => undefined}
        ariaLabel="Fine map"
      />,
    );

    const svg = screen.getByRole("img", { name: "Fine map" });
    // Index lines stay at 40, 60 and 80 %; a line every 5 % adds 35, 45, 50, 55, 65, 70, 75, 85, 90 and 95 %.
    expect(svg.querySelectorAll(`[data-contour="index"]`)).toHaveLength(3);
    expect(svg.querySelectorAll(`[data-contour="line"]`)).toHaveLength(10);
    expect(Array.from(svg.querySelectorAll("text"), (text) => text.textContent).sort()).toEqual(["40", "60", "80"]);
  });

  it("uses the index spacing to distinguish close contour labels", () => {
    const { container } = render(
      <FieldMapSvg
        frame={fieldMapFrame("135-full-frame")}
        lines={layer("mtfSagittal", [1, 0.996, 0.992])}
        fill={null}
        t={themes.dark}
        probe={null}
        onProbe={() => undefined}
        ariaLabel="Close contours"
      />,
    );

    expect(
      Array.from(container.querySelectorAll('[data-layer="lines"] text'), (label) => label.textContent).sort(),
    ).toEqual(["0.994", "0.996", "0.998"]);
  });

  it("draws no contours for variation below the contour grid", () => {
    const { container } = render(
      <FieldMapSvg
        frame={fieldMapFrame("135-full-frame")}
        lines={layer("distortion", [0, -1e-12, 1e-12])}
        fill={null}
        t={themes.dark}
        probe={null}
        onProbe={() => undefined}
        ariaLabel="Flat contours"
      />,
    );

    expect(container.querySelectorAll("[data-contour]")).toHaveLength(0);
  });

  it("fills only the spans its samples cover and moves the rings with a shifted axis", () => {
    render(
      <FieldMapSvg
        frame={fieldMapFrame("135-full-frame", { xMm: 0, yMm: -6 })}
        lines={layer("illumination", [1, 0.7, 0.3])}
        fill={layer("distortion", [0, -1, null, -3, -4])}
        t={themes.light}
        probe={null}
        onProbe={() => undefined}
        ariaLabel="Shifted map"
      />,
    );

    const svg = screen.getByRole("img", { name: "Shifted map" });
    const fill = svg.querySelector(`[data-layer="fill"]`)!;
    // Two annuli, 0–10 mm and 30–40 mm: three subpaths, since the inner one starts on the axis.
    expect(fill.getAttribute("d")?.match(/M/g)).toHaveLength(3);
    expect(svg.querySelectorAll("stop").length).toBeGreaterThanOrEqual(4);
    const cy = svg.querySelector(`[data-layer="lines"] circle`)?.getAttribute("cy");
    expect(Number(cy)).toBeCloseTo(8 + (12 - 6) * SCALE, 9);
  });

  it("draws banded shading as flat steps that change where the fill crosses a band edge", () => {
    render(
      <FieldMapSvg
        frame={fieldMapFrame("135-full-frame")}
        lines={null}
        fill={layer("illumination", [1, 0.7, 0.3])}
        shading="bands"
        t={themes.light}
        probe={null}
        onProbe={() => undefined}
        ariaLabel="Banded map"
      />,
    );

    const svg = screen.getByRole("img", { name: "Banded map" });
    expect(svg.querySelector(`[data-layer="fill"]`)?.getAttribute("data-shading")).toBe("bands");
    const stops = [...svg.querySelectorAll("stop")].map((stop) => ({
      mm: Number(stop.getAttribute("offset")) * Math.hypot(18, 12),
      color: stop.getAttribute("stop-color"),
    }));
    // Each interval is one colour at both ends: 100–80% out to 6.67 mm, 80–60% to 10 mm (the 70% sample), 60–40% from
    // 12.5 mm, 40–20% from 17.5 mm.
    expect(stops).toHaveLength(10);
    stops.forEach((stop, i) => i % 2 && expect(stop.color).toBe(stops[i - 1].color));
    [0, 20 / 3, 20 / 3, 10, 10, 12.5, 12.5, 17.5, 17.5, 20].forEach((mm, i) => expect(stops[i].mm).toBeCloseTo(mm, 9));
    expect(new Set(stops.map((stop) => stop.color)).size).toBe(4);
    expect(stops[3].color).toBe(stops[4].color);
  });

  it("draws the chosen palette, and spends all of it on the lens's own range when the scale is fitted", () => {
    const stops = (props: Partial<Parameters<typeof FieldMapSvg>[0]>) => {
      const { container, unmount } = render(
        <FieldMapSvg
          frame={fieldMapFrame("135-full-frame")}
          lines={null}
          fill={layer("illumination", [0.9, 0.8])}
          t={themes.light}
          probe={null}
          onProbe={() => undefined}
          ariaLabel="Palette map"
          {...props}
        />,
      );
      const colors = [...container.querySelectorAll("stop")].map((stop) => stop.getAttribute("stop-color"));
      unmount();
      return colors;
    };
    const hex = (color: string) => `rgb(${[1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16)).join(",")})`;
    const viridis = themes.light.fieldMapPalettes.viridis.ramp;

    const ends = (colors: (string | null)[]) => [colors[0], colors[colors.length - 1]];

    // At full scale 90% and 80% sit near the top of the ramp; fitted, they are its two ends.
    expect(stops({})).not.toContain(hex(themes.light.fieldMapRamp[0]));
    expect(ends(stops({ scale: "fit" }))).toEqual([
      hex(themes.light.fieldMapRamp[4]),
      hex(themes.light.fieldMapRamp[0]),
    ]);
    expect(ends(stops({ palette: "viridis", scale: "fit" }))).toEqual([hex(viridis[4]), hex(viridis[0])]);
  });

  it("steps the readout outward from the axis with the arrow keys and clears it with Escape", () => {
    const onProbe = vi.fn();
    render(
      <FieldMapSvg
        frame={fieldMapFrame("135-full-frame")}
        lines={layer("illumination", [1, 0.7, 0.3])}
        fill={null}
        t={themes.dark}
        probe={null}
        onProbe={onProbe}
        ariaLabel="Keyboard map"
      />,
    );

    const group = screen.getByRole("group", { name: /Keyboard map/ });
    // The keyboard walks toward a corner, the direction that stays inside the frame out to the full reach.
    const toCorner = { angleRad: Math.atan2(12, 18), pinned: true };
    fireEvent.keyDown(group, { key: "ArrowRight" });
    expect(onProbe).toHaveBeenLastCalledWith({ radiusMm: Math.hypot(18, 12) / 40, ...toCorner });
    fireEvent.keyDown(group, { key: "ArrowLeft" });
    expect(onProbe).toHaveBeenLastCalledWith({ radiusMm: 0, ...toCorner });
    fireEvent.keyDown(group, { key: "Escape" });
    expect(onProbe).toHaveBeenLastCalledWith(null);
  });

  it.each([-12.4, 12.4])("starts keyboard readings on the frame when the axis is at %s mm", (yMm) => {
    const onProbe = vi.fn();
    render(
      <FieldMapSvg
        frame={fieldMapFrame("135-full-frame", { xMm: 0, yMm })}
        lines={layer("illumination", [1, 0.7, 0.3])}
        fill={null}
        t={themes.dark}
        probe={null}
        onProbe={onProbe}
        ariaLabel="Shifted map"
      />,
    );
    fireEvent.keyDown(screen.getByRole("group", { name: /Shifted map/ }), { key: "ArrowLeft" });
    const { radiusMm, angleRad } = onProbe.mock.calls[0][0] as FieldMapProbe;
    expect(yMm + radiusMm * Math.sin(angleRad)).toBeCloseTo(Math.sign(yMm) * 12);
    expect(Math.abs(radiusMm * Math.cos(angleRad))).toBeLessThan(18);
  });

  it("labels the probed point with this map's values and keeps a pinned reading when the pointer leaves", () => {
    const onProbe = vi.fn();
    const map = (probe: FieldMapProbe | null) => (
      <FieldMapSvg
        frame={fieldMapFrame("135-full-frame")}
        lines={layer("illumination", [1, 0.7, 0.3])}
        fill={layer("distortion", [0, -1, -2])}
        t={themes.light}
        probe={probe}
        onProbe={onProbe}
        ariaLabel="Probed map"
      />
    );
    const { rerender, container } = render(map({ radiusMm: 5, angleRad: 0, pinned: false }));
    const label = container.querySelector(`[data-layer="probe-label"]`)!;
    expect(label.textContent).toBe("5.0 mm from axisRelative illumination: 85%Distortion: -0.50%");
    // The label is a second copy of the readout under the map, which is the one announced.
    expect(label.getAttribute("aria-hidden")).toBe("true");

    const group = screen.getByRole("group", { name: /Probed map/ });
    fireEvent.pointerLeave(group);
    expect(onProbe).toHaveBeenLastCalledWith(null);

    onProbe.mockClear();
    rerender(map({ radiusMm: 5, angleRad: 0, pinned: true }));
    fireEvent.pointerLeave(group);
    fireEvent.pointerMove(group, { pointerType: "mouse", buttons: 0 });
    expect(onProbe).not.toHaveBeenCalled();

    rerender(map(null));
    expect(container.querySelector(`[data-layer="probe-label"]`)).toBeNull();
  });
});

describe("folded Field Map layers", () => {
  it.each([
    [ReflexNikkorRaw, undefined],
    [MinoltaRfRaw, "incomplete-reference-pair"],
  ])("uses the selected sections' results and availability on $key", (data, endReason) => {
    const L = build(data);
    const request = analysisRequestForLens(L);
    const context = createAnalysisComputationContext(request);
    const props = mapInput(L, request, context);
    const { result } = renderHook(() =>
      useFieldMapLayers(
        props,
        FIELD_MAP_METRICS.filter(({ family }) => family !== "mtf").map(({ id }) => id),
        30,
      ),
    );
    for (const layer of result.current.layers) {
      if (!layer) throw new Error("Expected one layer for each selected metric");
      const { reason } = analysisSectionAvailability(layer.metric.section, null, L);
      if (reason) {
        expect(layer.pending).toBe(false);
        expect(layer.profile).toBeNull();
        expect(layer.note).toBe(reason);
      } else if (layer.metric.family === "fieldCurvature") {
        if (layer.metric.id === "astigmatism") expect(layer.label).toBe("Astigmatism (annulus-zone)");
        const curvature = context.computeFieldCurvatureBundle().fieldCurvature!;
        const last = fieldCurvaturePlotFields(curvature, "annulus-zone").plotFields.at(-1)!;
        expect(curvature.annulusZoneEndReason).toBe(endReason);
        expect(layer.pending).toBe(false);
        expect(layer.profile?.nodes.at(-1)?.radiusMm).toBe(Math.abs(last.chiefImageHeight));
        expect(layer.note).toContain(annulusZoneCurveNote(last.fieldFraction, curvature.annulusZoneEndReason));
      } else if (
        layer.metric.family === "vignetting" ||
        layer.metric.family === "distortion" ||
        layer.metric.family === "chromatic"
      ) {
        expect(layer.pending).toBe(false);
        expect(layer.profile?.nodes.length, layer.metric.id).toBeGreaterThan(1);
      }
    }
  });

  it("shows the Chromatic and Vignetting coverage reasons alongside the Minolta's distinct endpoints", () => {
    const L = build(MinoltaRfRaw);
    const props = mapInput(L, analysisRequestForLens(L));
    const { result } = renderHook(() => useFieldMapLayers(props, ["lateralColor", "illumination"], 30));
    const [lateral, illumination] = result.current.layers;
    const lateralEnd = radialProfileExtentMm(lateral!.profile!);
    const illuminationEnd = radialProfileExtentMm(illumination!.profile!);
    expect(lateralEnd).toBeCloseTo(10.621672627, 9);
    expect(illuminationEnd).toBeCloseTo(14.219871317273, 11);
    expect(readRadialProfile(lateral!.profile!, lateralEnd! + 1e-8)).toBeNull();
    expect(readRadialProfile(illumination!.profile!, 14.22)).toBeNull();

    render(<FieldMapTab {...props} t={themes.dark} />);
    fireEvent.change(screen.getByLabelText("Lines"), { target: { value: "lateralColor" } });
    fireEvent.change(screen.getByLabelText("Color"), { target: { value: "illumination" } });
    expect(screen.getByText(/75% omitted \(R\/G\/B\/V incomplete\); 100% omitted/)).toBeTruthy();
    expect(screen.getByText(/relative illumination needs both annulus reference rays to reach the image/)).toBeTruthy();
  });

  it("notes the infinity object beside a near-focused annular stop on a refractive path", () => {
    const data = constructionFixtureData(buildImageGapFocusLens([47.54, 49]));
    const L = build({
      ...data,
      surfaces: data.surfaces.map((surface) => (surface.label === "STO" ? { ...surface, sd: 5, innerSd: 1 } : surface)),
    });
    expect(L.isFoldedOptics).toBe(false);
    const notes = (focusT: number) => {
      const props = mapInput(L, analysisRequestAt(L, { focusT }));
      const { result } = renderHook(() => useFieldMapLayers(props, ["illumination", "unvignetted"], 30));
      return result.current.layers.map((layer) => {
        expect(layer?.profile).not.toBeNull();
        return layer?.note;
      });
    };
    expect(notes(0)).toEqual([null, null]);
    for (const note of notes(1)) expect(note).toContain("traced with an object at infinity");
  });

  it("reports the last measured share and the complete-pair limit separately", () => {
    const L = build(Mirotar);
    const props = mapInput(L, analysisRequestForLens(L));
    const { result } = renderHook(() => useFieldMapLayers(props, ["unvignetted"], 30));
    const layer = result.current.layers[0];
    expect(layer?.note).toContain("The last measured sample is at 2.05°.");
    expect(layer?.note).toContain("The complete annulus-pair limit is 2.459°.");
    expect(layer?.profile?.nodes.at(-1)?.fieldAngleDeg).toBeCloseTo(2.05, 8);
  });

  it("reports a single measured vignetting point even when it cannot draw a profile", () => {
    const L = build(Cassegrain);
    const props = mapInput(L, analysisRequestForLens(L));
    const { result } = renderHook(() => useFieldMapLayers(props, ["illumination", "unvignetted"], 30));
    for (const layer of result.current.layers) {
      expect(layer?.profile).toBeNull();
      expect(layer?.note).toContain("100% measured on axis.");
      expect(layer?.note).toContain("The complete annulus-pair limit is 0.339°.");
      expect(layer?.note).not.toContain("No measured sample is available");
    }
  });

  it("shows the Field Curves diagnostic explanation when the stopped-down Gregorian has no result", () => {
    const L = build(Gregorian);
    const request = analysisRequestAt(L, { currentEPSD: 0.6 * L.EP.epSD, currentPhysStopSD: 0.6 * L.stopPhysSD });
    render(<FieldMapTab {...mapInput(L, request)} t={themes.dark} />);
    fireEvent.change(screen.getByLabelText("Lines"), { target: { value: "tangentialFocus" } });
    expect(screen.getByText(/Unable to compute usable field-curve diagnostics for this lens state/)).toBeTruthy();
  });

  it.each([
    [Nikon1000, 21.65, 21.649942205],
    [MinoltaRfRaw, 15.331130591, 15.154999959],
  ])(
    "maps both MTF chart series and explains the end of coverage for $0.key",
    (data, modeledEdge, lastSample) => {
      const L = build(data);
      const request = analysisRequestForLens(L);
      const props = mapInput(L, request);
      const preferences = resolveMtfPreferences(DEFAULT_MTF_PREFERENCES, L.isZoom);
      const { result, rerender } = renderHook(() => {
        const chart = useMtfChartRequest(props.preparedState, request, preferences);
        const map = useFieldMapLayers(props, ["mtfSagittal", "mtfTangential"], 30);
        return { chart, map };
      });
      const { chart } = result.current;
      expect(preferences.method).toBe("diffraction");
      expect(chart.support.available).toBe(true);
      expect(chart.options.method).toBe("geometric");
      expect(chart.diffractionUnavailable).toBeTruthy();
      expect(mtfWorker.compute).toHaveBeenLastCalledWith(L, request, chart.options);
      const mtf = computeMtf(request, chart.options);
      mtfWorker.result = mtf;
      rerender();

      expect(mtf.geometry?.modeledEdgeHeightMm).toBeCloseTo(modeledEdge, 8);
      const fields = sortedFields(mtf);
      const [series] = fieldSeries(fields, mtf, [30], themes.dark, false, false);
      for (const [i, axis] of (["sagittal", "tangential"] as const).entries()) {
        const layer = result.current.map.layers[i]!;
        expect(layer.label).toContain("Geometric");
        const profile = layer.profile!;
        const edge = radialProfileExtentMm(profile)!;
        expect(edge).toBeCloseTo(lastSample, 8);
        for (const [j, field] of fields.entries()) {
          const radius = fieldHeight(field)!;
          expect(readRadialProfile(profile, radius)?.value ?? null).toBe(series[axis][j]);
        }
        expect(readRadialProfile(profile, edge + 1e-8)).toBeNull();
        const warning = result.current.map.mtfWarning?.limitations.find(({ kind }) => kind === "short-field");
        if (data === MinoltaRfRaw) {
          expect(fields.slice(-3).map(({ reason }) => reason)).toEqual(Array(3).fill("outside-modeled-field"));
          const coverage = mtfLimitationText(warning!);
          expect(coverage).toMatch(/annulus reference pair ceases to be whole at 15.3 mm/);
          expect(layer.note).toContain(coverage);
          expect(layer.note).toContain("The last measured sample is at 3.43°.");
          expect(layer.note).toContain("The complete annulus-pair limit is 3.469°.");
          expect(layer.note).not.toContain("stable result");
        } else {
          expect(layer.note).toBeNull();
        }
      }
    },
    30_000,
  );

  it.each([
    [ReflexNikkorRaw, 1.73, 2.456],
    [Mirotar, 1.72, 2.458],
  ])("reports unconverged outer MTF without a pair limit for $0.key", (data, lastMeasuredAngle, cornerAngle) => {
    const L = build(data);
    const props = mapInput(L, analysisRequestForLens(L));
    // Model the default photopic reply at the last visible field and the corner without refining a full pupil grid.
    const mtf = syntheticMtfResult();
    const [center, measured, outer] = [mtf.fields[0], mtf.fields[3], mtf.fields[4]];
    const cornerHeight = 21.65;
    mtfWorker.result = {
      ...mtf,
      method: "geometric",
      spectrum: "photopic",
      geometry: {
        basis: "format-corner",
        referenceHeightMm: cornerHeight,
        modeledEdgeHeightMm: cornerHeight,
        modeledEdgeAngleDeg: cornerAngle,
        chiefEdgeHeightMm: cornerHeight,
        chiefEdgeAngleDeg: cornerAngle,
        annularPlateScaleMm: 500,
      },
      fields: [
        center,
        { ...measured, fieldFraction: 0.7, fieldAngleDeg: lastMeasuredAngle },
        {
          ...outer,
          targetImageHeightMm: cornerHeight,
          imageHeightMm: cornerHeight,
          fieldAngleDeg: cornerAngle,
          status: "unconverged",
          convergedThroughLpMm: 34,
        },
      ],
    };
    const { result } = renderHook(() => useFieldMapLayers(props, ["mtfSagittal", "mtfTangential"], 30));
    for (const layer of result.current.layers) {
      expect(layer?.note).toBe(
        `The last measured sample is at ${lastMeasuredAngle.toFixed(2)}°. The outer fields did not reach a stable result.`,
      );
      expect(readRadialProfile(layer!.profile!, cornerHeight)).toBeNull();
    }
  });

  it("shows the MTF tab's close-focus support explanation in place of a working f-number", () => {
    installMatchMediaMock();
    const L = build(ReflexNikkorRaw);
    const request = analysisRequestForLens(L, 1);
    const { preparedState, analysisContext, inputs } = mapInput(L, request);
    render(
      <MtfTab
        L={L}
        t={themes.dark}
        preparedState={preparedState}
        analysisContext={analysisContext}
        currentEPSD={inputs.currentEPSD}
        currentPhysStopSD={inputs.currentPhysStopSD}
        fNumber={inputs.fNumber}
      />,
    );
    expect(screen.getByRole("status").textContent).toContain(
      "MTF on this optical path is available at infinity focus only: finite-distance launch is not modelled yet.",
    );
    expect(screen.queryByText(/working f\//i)).toBeNull();
    expect(screen.queryByText(/Best axial focus estimate \(/)).toBeNull();
    expect(mtfWorker.compute).not.toHaveBeenCalled();
  });
});
