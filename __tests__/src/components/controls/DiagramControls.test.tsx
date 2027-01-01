// @vitest-environment jsdom
import { constructionFixtureData } from "../../optics/constructionFixtures.js";

import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import {
  build,
  buildSimplePositiveElementLens,
  buildVariableStopGapLens,
  finiteFocusZoomFile,
  zoomSmallestApertureFile,
} from "../../optics/testLensFixtures.js";
import DiagramControls from "../../../../src/components/controls/DiagramControls.js";
import { buildFixtureLens as buildLens } from "../../optics/constructionFixtures.js";
import themes from "../../../../src/utils/theme/themes.js";
import type { LensData, RuntimeLens } from "../../../../src/types/optics.js";
import { focusLabelDistanceM, formatDist, formatFNumber } from "../../../../src/optics/optics.js";
import type { ParaxialWorkingFNumberResult } from "../../../../src/optics/optics.js";
import { LENS_CATALOG } from "../../../../src/utils/catalog/lensCatalog.js";
import { createTemplate, setDraftFocusKind } from "../../../../src/lensBuilder/draft.js";

afterEach(() => cleanup());

function renderControls(
  L: RuntimeLens,
  options: {
    focusExpanded?: boolean;
    apertureExpanded?: boolean;
    focusT?: number;
    dynamicEFL?: number;
    showEffectiveFocalLength?: boolean;
    shiftMm?: number;
    tiltDeg?: number;
    zoomT?: number;
    patentPositions?: boolean;
    showEffectiveAperture?: boolean;
    paraxialWorkingFNum?: ParaxialWorkingFNumberResult;
  } = {},
) {
  const callbacks = {
    onZoomChange: vi.fn(),
    onAberrationChange: vi.fn(),
    onStopdownChange: vi.fn(),
    onFocusChange: vi.fn(),
    onShiftChange: vi.fn(),
    onTiltChange: vi.fn(),
    onOpenGroupMovement: vi.fn(),
    onSliderPointerUp: vi.fn(),
    onToggleEffectiveFocalLength: vi.fn(),
    onPatentStationChange: vi.fn(),
  };
  return {
    ...render(
      <DiagramControls
        L={L}
        t={themes.dark}
        compact={false}
        useSideLayout={false}
        zoomT={options.zoomT ?? 0}
        onZoomChange={callbacks.onZoomChange}
        aberrationT={0}
        onAberrationChange={callbacks.onAberrationChange}
        focusT={options.focusT ?? 0}
        onFocusChange={callbacks.onFocusChange}
        shiftMm={options.shiftMm ?? 0}
        tiltDeg={options.tiltDeg ?? 0}
        onShiftChange={callbacks.onShiftChange}
        onTiltChange={callbacks.onTiltChange}
        focusExpanded={options.focusExpanded ?? false}
        onFocusExpandedChange={vi.fn()}
        varReadouts={[]}
        aberrationReadouts={[]}
        stopdownT={0}
        onStopdownChange={callbacks.onStopdownChange}
        fNumber={L.FOPEN}
        currentFOPEN={L.FOPEN}
        currentPhysStopSD={L.stopPhysSD}
        baseEPSD={L.EP.epSD}
        dynamicEFL={options.dynamicEFL ?? L.EFL}
        paraxialWorkingFNum={options.paraxialWorkingFNum ?? { status: "computed", value: L.FOPEN }}
        showEffectiveFocalLength={options.showEffectiveFocalLength ?? false}
        onToggleEffectiveFocalLength={callbacks.onToggleEffectiveFocalLength}
        showEffectiveAperture={options.showEffectiveAperture ?? false}
        onToggleEffectiveAperture={vi.fn()}
        apertureExpanded={options.apertureExpanded ?? false}
        onApertureExpandedChange={vi.fn()}
        onSliderPointerUp={callbacks.onSliderPointerUp}
        beginInteraction={vi.fn()}
        endInteraction={vi.fn()}
        onChangeActivity={vi.fn()}
        onOpenGroupMovement={callbacks.onOpenGroupMovement}
        patentPositions={options.patentPositions}
        onPatentStationChange={callbacks.onPatentStationChange}
      />,
    ),
    callbacks,
  };
}

describe("DiagramControls", () => {
  it("shows the sole distance and disables the focus slider on a fixed-focus lens", () => {
    const L = buildLens(setDraftFocusKind(createTemplate(), "fixed", 1));
    const { callbacks } = renderControls(L, { focusT: 1, patentPositions: true });
    const slider = screen.getByRole("slider", { name: "Fixed focus" }) as HTMLInputElement;
    expect(slider.disabled).toBe(true);
    expect(slider.value).toBe("0");
    expect(screen.getByTitle("Fixed focus distance")).toContain(slider);
    expect(screen.getByText(formatDist(0, L))).toBeTruthy();
    expect(screen.queryByText("∞")).toBeNull();
    fireEvent.change(slider, { target: { value: "1" } });
    expect(callbacks.onFocusChange).not.toHaveBeenCalled();
  });

  it("remaps a finite far-end focus distance when zoom changes the endpoints", () => {
    const zoom = buildVariableStopGapLens([
      [1, 2],
      [2, 3],
      [3, 4],
    ]);
    const L: RuntimeLens = {
      ...zoom,
      focusRange: { kind: "finite", farFocusM: 0.6 },
      zoomFarFocusM: [0.6, 0.6, 0.8],
      zoomCloseFocusM: [0.3, 0.3, 0.4],
    };
    const { callbacks } = renderControls(L, { focusT: 0 });
    expect(screen.queryByText("∞")).toBeNull();
    fireEvent.change(screen.getByRole("slider", { name: "ZOOM" }), { target: { value: "1" } });
    expect(callbacks.onZoomChange.mock.calls[0][1]).toBeCloseTo(1 / 3, 12);
  });

  it("shows the limit on an empty finite grid while keeping continuous controls available", () => {
    renderControls(build(finiteFocusZoomFile()), { patentPositions: true });
    expect(screen.getByText("No focus position is certified as source-tabulated")).toBeTruthy();
    expect(screen.getByRole("slider", { name: "ZOOM" })).toBeTruthy();
    expect(screen.getByRole("slider", { name: "FOCUS" })).toBeTruthy();
  });

  it("skips a zoom station with no focus rows and steps to a published row at the destination", () => {
    const file = finiteFocusZoomFile();
    const [wide, tele] = file.zoom!.stations;
    file.zoom!.stations = [
      { ...wide, publishedFocus: [0] },
      { ...wide, focalLengthMm: 49.5 },
      { ...tele, publishedFocus: [1] },
    ];
    for (const gap of Object.values(file.gaps!)) gap.values.splice(1, 0, [...gap.values[0]]);
    const { callbacks } = renderControls(build(file), { patentPositions: true });
    expect(screen.queryByRole("radio", { name: "Zoom 49.5 mm" })).toBeNull();
    fireEvent.click(screen.getByRole("radio", { name: "Zoom 50 mm" }));
    expect(callbacks.onPatentStationChange).toHaveBeenCalledWith(1, 1);
    expect(callbacks.onSliderPointerUp).toHaveBeenCalledOnce();
  });

  it.each([0.5, 1, 0])("preserves the labelled focus distance or clamps on zoom from focus %s", (focusT) => {
    const L = build({
      ...constructionFixtureData(
        buildVariableStopGapLens([
          [1, 2],
          [2, 4],
          [3, 5],
        ]),
      ),
      closeFocusM: 0.3,
      zoomCloseFocusM: [0.3, 0.3, 0.4],
    });
    const { callbacks } = renderControls(L, { focusT });
    fireEvent.change(screen.getByRole("slider", { name: "ZOOM" }), { target: { value: "1" } });
    expect(callbacks.onZoomChange).toHaveBeenCalledTimes(1);
    expect(callbacks.onZoomChange.mock.calls[0][0]).toBe(1);
    const remapped = callbacks.onZoomChange.mock.calls[0][1];
    if (focusT === 0.5) {
      expect(remapped).toBeLessThan(0.5);
      expect(focusLabelDistanceM(remapped, L, 1)).toBeCloseTo(focusLabelDistanceM(0.5, L, 0)!, 9);
    } else expect(remapped).toBe(focusT);
  });
  it.each([1.03, 1.45, 1.85])("preserves patent aperture precision for f/%s", (nominalFno) => {
    const L = buildLens({ ...constructionFixtureData(LENS_CATALOG["sonnar-50f15"]), nominalFno });
    renderControls(L);
    expect(screen.getAllByText(`f/${nominalFno}`)).not.toHaveLength(0);
    expect(screen.queryByText(`f/${nominalFno.toFixed(1)}`)).toBeNull();
  });

  it("names the marketed f-number beside a wide-open design value that differs from it", () => {
    const base = constructionFixtureData(LENS_CATALOG["sonnar-50f15"]);
    renderControls(buildLens({ ...base, nominalFno: 1.46, apertureDesign: 1.46, apertureMarketing: 1.4 }));
    expect(screen.getByText("marketed f/1.4")).toBeTruthy();
    cleanup();
    // The same aperture printed to different precision needs no second number.
    renderControls(buildLens({ ...base, nominalFno: 1.403, apertureDesign: 1.403, apertureMarketing: 1.4 }));
    expect(screen.queryByText(/marketed/)).toBeNull();
  });

  it("keeps a marketed distance and its unit on one line", () => {
    const L = buildLens(constructionFixtureData(LENS_CATALOG["sonnar-50f15"]));
    const catalog = { ...L.source.catalog, closeFocusM: { marketing: 0.23 } };
    renderControls({ ...L, source: { ...L.source, catalog } }, { focusT: 1 });
    expect(screen.getByText("marketed 23 cm").textContent).toBe("marketed 23\u00a0cm");
  });

  it("names the paraxial working f-number where it differs, and says why where there is none", () => {
    const L = buildSimplePositiveElementLens();
    renderControls(L, { showEffectiveAperture: true, paraxialWorkingFNum: { status: "computed", value: L.FOPEN + 1 } });
    expect(
      screen.getByText(`f/${formatFNumber(L.FOPEN)} (paraxial working f/${formatFNumber(L.FOPEN + 1)})`),
    ).toBeTruthy();
    cleanup();
    renderControls(L, {
      showEffectiveAperture: true,
      paraxialWorkingFNum: { status: "unavailable", reason: "folded-path" },
    });
    expect(
      screen.getByText(`f/${formatFNumber(L.FOPEN)} (paraxial working f/# unavailable (not defined on a folded path))`),
    ).toBeTruthy();
  });
  it("offers the actual wide-open aperture without a faster, unreachable shortcut", () => {
    const L = buildLens(LENS_CATALOG["fujifilm-xf50-f1"]);
    const { callbacks } = renderControls(L, { apertureExpanded: true });
    expect(screen.queryByRole("button", { name: "Set aperture to f/1" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Set aperture to f/1.03" }));
    expect(callbacks.onStopdownChange).toHaveBeenCalledWith(0);
  });

  it("ends the slider and its shortcuts at the smallest aperture of the current zoom position", () => {
    const L = buildLens(zoomSmallestApertureFile());
    const stops = () => screen.getAllByRole("button", { name: /^Set aperture to/ }).map((button) => button.textContent);
    const { callbacks } = renderControls(L, { apertureExpanded: true, zoomT: 0 });
    // The end label and the f/22 shortcut.
    expect(screen.getAllByText("f/22")).toHaveLength(2);
    expect(stops()).toEqual(["f/4.0", "f/8.0", "f/16", "f/22"]);
    fireEvent.click(screen.getByRole("button", { name: "Set aperture to f/22" }));
    expect(callbacks.onStopdownChange).toHaveBeenCalledWith(expect.closeTo(Math.log(22 / 4) / Math.log(40 / 4), 10));
    cleanup();
    renderControls(L, { apertureExpanded: true, zoomT: 1 });
    expect(screen.getAllByText("f/40")).toHaveLength(2);
    expect(stops()).toEqual(["f/4.0", "f/8.0", "f/16", "f/22", "f/32", "f/40"]);
  });

  it("rounds a precise patent shortcut label while retaining its numeric endpoint", () => {
    const L = buildLens({ ...constructionFixtureData(LENS_CATALOG["sonnar-50f15"]), nominalFno: 2.88277 });
    const { callbacks } = renderControls(L, { apertureExpanded: true });
    fireEvent.click(screen.getByRole("button", { name: "Set aperture to f/2.88" }));
    expect(callbacks.onStopdownChange).toHaveBeenCalledWith(0);
    expect(screen.queryByText("f/2.88277")).toBeNull();
  });

  it("hides the aperture slider for fixed-stop lenses", () => {
    renderControls(buildLens(LENS_CATALOG["zeiss-hologon-15f8"]));

    expect(screen.queryByText("APERTURE")).toBeNull();
    expect(screen.getByText("FOCUS")).toBeTruthy();
  });

  it("keeps the aperture slider for adjustable-aperture lenses", () => {
    renderControls(buildLens(LENS_CATALOG["zeiss-distagon-35f14"]));

    expect(screen.getByText("APERTURE")).toBeTruthy();
  });

  it("shows shift and tilt sliders only for perspective-control lenses", () => {
    renderControls(buildLens(LENS_CATALOG["nikon-pc-nikkor-19mm-f4e-ed"]));

    expect(screen.getByText("SHIFT")).toBeTruthy();
    expect(screen.getByText("TILT")).toBeTruthy();
    expect((screen.getByRole("button", { name: "Reset shift to center" }) as HTMLButtonElement).disabled).toBe(true);
    expect((screen.getByRole("button", { name: "Reset tilt to center" }) as HTMLButtonElement).disabled).toBe(true);
  });

  it("shows only shift for the shift-only PC-Nikkor 35mm", () => {
    renderControls(buildLens(LENS_CATALOG["nikon-pc-nikkor-35mm-f28"]));

    expect(screen.getByText("SHIFT")).toBeTruthy();
    expect(screen.queryByText("TILT")).toBeNull();
    expect(screen.getByRole("button", { name: "Reset shift to center" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Reset tilt to center" })).toBeNull();
  });

  it("resets shift and tilt independently", () => {
    const { callbacks } = renderControls(buildLens(LENS_CATALOG["nikon-pc-nikkor-19mm-f4e-ed"]), {
      shiftMm: 4,
      tiltDeg: -3,
    });

    fireEvent.click(screen.getByRole("button", { name: "Reset shift to center" }));
    expect(callbacks.onShiftChange).toHaveBeenCalledWith(0);
    expect(callbacks.onTiltChange).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "Reset tilt to center" }));
    expect(callbacks.onTiltChange).toHaveBeenCalledWith(0);
    expect(callbacks.onSliderPointerUp).toHaveBeenCalledTimes(2);
  });

  it("shows an aberration-control slider when declared by lens data", () => {
    const { callbacks } = renderControls(buildLens(LENS_CATALOG["varisoft-rokkor-85f28"]));

    expect(screen.getByText("SOFT")).toBeTruthy();
    expect(screen.getByText(/varies the rear meniscus air space d_B0/i)).toBeTruthy();

    const sliders = screen.getAllByRole("slider");
    fireEvent.change(sliders[1], { target: { value: "0.5" } });
    expect(callbacks.onAberrationChange).toHaveBeenCalledWith(0.5);
  });

  it("shows signed travel and a center label for centered aberration controls", () => {
    const source = constructionFixtureData(LENS_CATALOG["varisoft-rokkor-85f28"]);
    const L = buildLens({
      ...source,
      aberrationControl: {
        ...source.aberrationControl!,
        minLabel: "UNDER",
        centerLabel: "SHARP",
        maxLabel: "OVER",
        var: {
          "9": [1.5, 2.074, 6.962],
          "11": [65, 64.427, 53.951],
        },
      },
    } as LensData);
    const { callbacks } = renderControls(L);

    expect(screen.getByText("SHARP")).toBeTruthy();
    const slider = screen.getByRole("slider", { name: "SOFT" }) as HTMLInputElement;
    expect(slider.min).toBe("-1");
    expect(slider.max).toBe("1");
    expect(slider.value).toBe("0");

    fireEvent.change(slider, { target: { value: "-0.5" } });
    expect(callbacks.onAberrationChange).toHaveBeenCalledWith(-0.5);
  });

  it("snaps shift and tilt controls to zero near the reset point", () => {
    const { callbacks } = renderControls(buildLens(LENS_CATALOG["nikon-pc-nikkor-19mm-f4e-ed"]));
    const sliders = screen.getAllByRole("slider");

    fireEvent.change(sliders[1], { target: { value: "0.1" } });
    fireEvent.change(sliders[2], { target: { value: "-0.1" } });
    expect(callbacks.onShiftChange).toHaveBeenCalledWith(0);
    expect(callbacks.onTiltChange).toHaveBeenCalledWith(0);

    fireEvent.change(sliders[1], { target: { value: "0.3" } });
    fireEvent.change(sliders[2], { target: { value: "-0.3" } });
    expect(callbacks.onShiftChange).toHaveBeenLastCalledWith(0.3);
    expect(callbacks.onTiltChange).toHaveBeenLastCalledWith(-0.3);
  });

  it("opens the focus motion overlay from a focus slider action", () => {
    const { callbacks } = renderControls(buildLens(LENS_CATALOG["sonnar-50f15"]));

    fireEvent.click(screen.getByRole("button", { name: /open focus group motion chart/i }));

    expect(callbacks.onOpenGroupMovement).toHaveBeenCalledWith("focus");
  });

  it("disables the focus slider while keeping focus details visible when focus travel data is absent", () => {
    const { callbacks } = renderControls(
      buildLens({
        ...constructionFixtureData(LENS_CATALOG["canon-rf-28-70-f2"]),
        closeFocusM: 1,
        zoomCloseFocusM: undefined,
      }),
      { focusExpanded: true, focusT: 1 },
    );
    const focusSlider = screen.getByRole("slider", { name: "FOCUS" }) as HTMLInputElement;

    expect(focusSlider.disabled).toBe(true);
    expect(screen.getByText("Not modeled")).toBeTruthy();
    // A shared URL can carry focus=1; the readout must not print the close-focus distance.
    expect(screen.queryByText("1.00 m")).toBeNull();
    expect(screen.getByText("FOCUS")).toBeTruthy();
    expect(screen.getByText(/No close-focus data in patent/i)).toBeTruthy();

    fireEvent.change(focusSlider, { target: { value: "0.75" } });
    expect(callbacks.onFocusChange).not.toHaveBeenCalled();
  });

  it("keeps computed zoom endpoint labels compact without rounding the optical data", () => {
    const L = {
      ...buildLens(LENS_CATALOG["canon-rf-28-70-f2"]),
      zoomPositions: [28.851368294, 44.177102255],
    };
    renderControls(L);

    expect(screen.getByText("28.85 mm")).toBeTruthy();
    expect(screen.getByText("44.18 mm")).toBeTruthy();
    expect(L.zoomPositions).toEqual([28.851368294, 44.177102255]);
  });

  it("opens the zoom motion overlay from a zoom slider action", () => {
    const { callbacks } = renderControls(buildLens(LENS_CATALOG["nikon-afp-dx-70-300-f4563g"]));

    fireEvent.click(screen.getByRole("button", { name: /open zoom group motion chart/i }));

    expect(callbacks.onOpenGroupMovement).toHaveBeenCalledWith("zoom");
  });

  it("optionally appends the focused effective focal length to a zoom readout", () => {
    const L = buildLens(LENS_CATALOG["nikon-afp-dx-70-300-f4563g"]);
    const dynamicEFL = L.zoomEFLs![0] - 4.5;
    const { callbacks } = renderControls(L, {
      focusT: 0.5,
      dynamicEFL,
      showEffectiveFocalLength: true,
    });

    const zoomBox = screen.getByText("ZOOM").parentElement?.parentElement as HTMLElement;
    const focusBox = screen.getByText("FOCUS").parentElement?.parentElement as HTMLElement;
    expect(within(zoomBox).getByText(new RegExp(`eff\\. ${dynamicEFL.toFixed(1)} mm`))).toBeTruthy();
    expect(within(focusBox).queryByText(/Show effective focal length/i)).toBeNull();
    fireEvent.click(within(zoomBox).getByText(/Show effective focal length/i));
    expect(callbacks.onToggleEffectiveFocalLength).toHaveBeenCalledTimes(1);
  });

  describe("patent-positions mode", () => {
    /* Wide and tele tabulate a close-focus row; the middle station tabulates infinity only. */
    const steppedZoom = () =>
      buildVariableStopGapLens(
        [
          [1, 2],
          [1.5, 2.5],
          [2, 3],
        ],
        "test-controls-stepped-zoom",
        undefined,
        { publishedStations: { focus: [[1], [], [1]] } },
      );

    it("keeps the sliders when the mode is off", () => {
      renderControls(steppedZoom());
      expect(screen.queryByRole("radiogroup")).toBeNull();
      expect(screen.getByRole("slider", { name: "ZOOM" })).toBeTruthy();
    });

    it("replaces the zoom and focus sliders with station buttons and keeps the motion actions", () => {
      const L = steppedZoom();
      renderControls(L, { patentPositions: true, focusT: 1 });

      expect(screen.queryByRole("slider", { name: "ZOOM" })).toBeNull();
      expect(screen.queryByRole("slider", { name: "FOCUS" })).toBeNull();
      const zoom = within(screen.getByRole("radiogroup", { name: "Zoom position" })).getAllByRole("radio");
      expect(zoom.map((radio) => radio.textContent)).toEqual(["24 mm", "50 mm", "100 mm"]);
      expect(zoom.map((radio) => radio.getAttribute("aria-checked"))).toEqual(["true", "false", "false"]);
      const focus = within(screen.getByRole("radiogroup", { name: "Focus position" })).getAllByRole("radio");
      // Each focus button reads the focus slider's own label for its keyframe.
      expect(focus.map((radio) => radio.textContent)).toEqual(["\u221e", formatDist(1, L, 0)]);
      expect(focus.map((radio) => radio.getAttribute("aria-checked"))).toEqual(["false", "true"]);
      expect(screen.getByRole("button", { name: /open zoom group motion chart/i })).toBeTruthy();
      expect(screen.getByRole("button", { name: /open focus group motion chart/i })).toBeTruthy();
    });

    it("steps zoom to a station, keeping focus only where that station tabulates the same row", () => {
      const { callbacks } = renderControls(steppedZoom(), { patentPositions: true, focusT: 1 });

      fireEvent.click(screen.getByRole("radio", { name: "Zoom 100 mm" }));
      expect(callbacks.onPatentStationChange).toHaveBeenLastCalledWith(1, 1);
      expect(callbacks.onSliderPointerUp).toHaveBeenCalledTimes(1);
      fireEvent.click(screen.getByRole("radio", { name: "Zoom 50 mm" }));
      expect(callbacks.onPatentStationChange).toHaveBeenLastCalledWith(0.5, 0);
      expect(callbacks.onZoomChange).not.toHaveBeenCalled();
    });

    it("steps focus at the current zoom station", () => {
      const { callbacks } = renderControls(steppedZoom(), { patentPositions: true, focusT: 1, zoomT: 1 });

      fireEvent.click(screen.getByRole("radio", { name: "Focus infinity" }));
      expect(callbacks.onPatentStationChange).toHaveBeenCalledWith(1, 0);
      expect(callbacks.onSliderPointerUp).toHaveBeenCalledTimes(1);
      expect(callbacks.onFocusChange).not.toHaveBeenCalled();
    });

    it("says why a zoom station offers infinity only", () => {
      renderControls(steppedZoom(), { patentPositions: true, zoomT: 0.5 });

      expect(within(screen.getByRole("radiogroup", { name: "Focus position" })).getAllByRole("radio")).toHaveLength(1);
      expect(screen.getByText("Close focus is not tabulated at 50 mm")).toBeTruthy();
    });

    it("holds the aperture wide open and removes the f-stop shortcuts", () => {
      const { callbacks } = renderControls(steppedZoom(), { patentPositions: true, apertureExpanded: true });
      const aperture = screen.getByRole("slider", { name: "APERTURE" }) as HTMLInputElement;

      expect(aperture.disabled).toBe(true);
      expect(aperture.value).toBe("0");
      expect(screen.getByText("Held wide open at this position's f-number")).toBeTruthy();
      expect(screen.queryByRole("button", { name: /Set aperture to/ })).toBeNull();
      fireEvent.change(aperture, { target: { value: "0.5" } });
      expect(callbacks.onStopdownChange).not.toHaveBeenCalled();
    });

    it("shows a single prescription for a lens with no moving gap", () => {
      renderControls(buildSimplePositiveElementLens("test-controls-fixed-prime"), { patentPositions: true });

      expect(screen.queryByRole("radiogroup", { name: "Zoom position" })).toBeNull();
      const focus = within(screen.getByRole("radiogroup", { name: "Focus position" })).getAllByRole("radio");
      expect(focus).toHaveLength(1);
      expect((focus[0] as HTMLButtonElement).disabled).toBe(true);
      expect(screen.getByText("Single source prescription \u2014 no other tabulated positions")).toBeTruthy();
    });

    it("holds an aberration control at its neutral setting", () => {
      const { callbacks } = renderControls(buildLens(LENS_CATALOG["varisoft-rokkor-85f28"]), {
        patentPositions: true,
      });
      const soft = screen.getByRole("slider", { name: "SOFT" }) as HTMLInputElement;

      expect(soft.disabled).toBe(true);
      fireEvent.change(soft, { target: { value: "0.5" } });
      expect(callbacks.onAberrationChange).not.toHaveBeenCalled();
    });
  });
});
