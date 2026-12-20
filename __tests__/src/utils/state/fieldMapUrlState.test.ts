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
  const view: FieldMapView = { lines: "astigmatism", fill: null, layout: "side", mtfFrequency: 50 };

  it("round-trips a view and writes nothing for the default", () => {
    expect(encodeFieldMapView(DEFAULT_FIELD_MAP_VIEW)).toBeNull();
    expect(encodeFieldMapView(view)).toBe("astigmatism.none.s.50");
    expect(parseFieldMapView("?v=1&fm=astigmatism.none.s.50")).toEqual(view);
    expect(parseFieldMapView("?v=1&tab=fieldMap")).toBeNull();
  });

  it("rejects the whole value when any part is invalid, repeated or outside v=1", () => {
    for (const search of [
      "?fm=astigmatism.none.s.50",
      "?v=1&fm=astigmatism.none.s.50&fm=distortion.none.o.30",
      "?v=1&fm=coma.none.s.50",
      "?v=1&fm=astigmatism.none.x.50",
      "?v=1&fm=astigmatism.none.s.35",
      "?v=1&fm=astigmatism.none.s",
    ])
      expect(parseFieldMapView(search), search).toBeNull();
  });

  it("carries a valid view through a rebuilt lens-view query and across lens navigation", () => {
    const rebuilt = new URLSearchParams("focus=0.4");
    preserveFieldMapView("?v=1&fm=astigmatism.none.s.50&el=3", rebuilt);
    expect(rebuilt.toString()).toBe("focus=0.4&v=1&fm=astigmatism.none.s.50");

    const untouched = new URLSearchParams("focus=0.4");
    preserveFieldMapView("?v=1&fm=bogus", untouched);
    expect(untouched.toString()).toBe("focus=0.4");

    expect(buildLensNavigationUrl("/lens/next/", "?v=1&fm=astigmatism.none.s.50")).toContain(
      "fm=astigmatism.none.s.50",
    );
  });

  it("defines every measure id exactly once", () => {
    expect(FIELD_MAP_METRICS.map((metric) => metric.id)).toEqual([...FIELD_MAP_METRIC_IDS]);
  });
});
