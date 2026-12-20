import { describe, expect, it } from "vitest";
import { FIELD_MAP_METRICS } from "../../../../src/components/display/analysis/fieldMap/fieldMapMetrics.js";
import {
  DEFAULT_FIELD_MAP_VIEW,
  FIELD_MAP_METRIC_IDS,
  encodeFieldMapView,
  parseFieldMapView,
  preserveFieldMapView,
  type FieldMapView,
} from "../../../../src/utils/state/fieldMapUrlState.js";
import { buildLensNavigationUrl } from "../../../../src/utils/state/mtfUrlState.js";

describe("field map URL state", () => {
  const view: FieldMapView = {
    lines: "astigmatism",
    fill: null,
    layout: "side",
    mtfFrequency: 50,
    detail: "fine",
    shading: "bands",
    palette: "viridis",
    scale: "fit",
  };

  it("round-trips a view and writes nothing for the default", () => {
    expect(encodeFieldMapView(DEFAULT_FIELD_MAP_VIEW)).toBeNull();
    expect(encodeFieldMapView(view)).toBe("astigmatism.none.s.50.fine.bands.viridis.fit");
    expect(parseFieldMapView("?v=1&fm=astigmatism.none.s.50.fine.bands.viridis.fit")).toEqual(view);
    expect(parseFieldMapView("?v=1&tab=fieldMap")).toBeNull();
  });

  it("rejects the whole value when any part is invalid, repeated or outside v=1", () => {
    for (const search of [
      "?fm=astigmatism.none.s.50.fine.bands.viridis.fit",
      "?v=1&fm=astigmatism.none.s.50.fine.bands.viridis.fit&fm=distortion.none.o.30.fine.bands.viridis.fit",
      "?v=1&fm=coma.none.s.50.fine.bands.viridis.fit",
      "?v=1&fm=astigmatism.none.x.50.fine.bands.viridis.fit",
      "?v=1&fm=astigmatism.none.s.35.fine",
      "?v=1&fm=astigmatism.none.s.50.sharp.bands.viridis.fit",
      "?v=1&fm=astigmatism.none.s.50.fine.stripes.viridis.fit",
      "?v=1&fm=astigmatism.none.s.50.fine.bands.rainbow.fit",
      "?v=1&fm=astigmatism.none.s.50.fine.bands.viridis.wide",
      "?v=1&fm=astigmatism.none.s.50.fine.bands",
    ])
      expect(parseFieldMapView(search), search).toBeNull();
  });

  it("carries a valid view through a rebuilt lens-view query and across lens navigation", () => {
    const rebuilt = new URLSearchParams("focus=0.4");
    preserveFieldMapView("?v=1&fm=astigmatism.none.s.50.fine.bands.viridis.fit&el=3", rebuilt);
    expect(rebuilt.toString()).toBe("focus=0.4&v=1&fm=astigmatism.none.s.50.fine.bands.viridis.fit");

    const untouched = new URLSearchParams("focus=0.4");
    preserveFieldMapView("?v=1&fm=bogus", untouched);
    expect(untouched.toString()).toBe("focus=0.4");

    expect(buildLensNavigationUrl("/lens/next/", "?v=1&fm=astigmatism.none.s.50.fine.bands.viridis.fit")).toContain(
      "fm=astigmatism.none.s.50.fine.bands.viridis.fit",
    );
  });

  it("defines every measure id exactly once", () => {
    expect(FIELD_MAP_METRICS.map((metric) => metric.id)).toEqual([...FIELD_MAP_METRIC_IDS]);
  });
});
