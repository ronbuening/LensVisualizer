// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import FieldMapSvg, {
  type FieldMapProbe,
} from "../../../../../../src/components/display/analysis/fieldMap/FieldMapSvg.js";
import { fieldMapMetric } from "../../../../../../src/components/display/analysis/fieldMap/fieldMapMetrics.js";
import type { FieldMapLayer } from "../../../../../../src/components/display/analysis/fieldMap/useFieldMapLayers.js";
import { fieldMapFrame, radialProfile } from "../../../../../../src/optics/analysis.js";
import themes from "../../../../../../src/utils/theme/themes.js";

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

afterEach(cleanup);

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
