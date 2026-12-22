// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import BokehPreviewContent from "../../../../../src/components/display/analysis/BokehPreviewContent.js";
import { projectAnalysisResult } from "../../../../../src/components/hooks/analysisTransport.js";
import MinoltaAF500 from "../../../../../src/lens-data/minolta/MinoltaAFReflex500mmf8.data.js";
import Nikon500New from "../../../../../src/lens-data/nikon/NikonReflexNikkor500mmf8New.data.js";
import Newtonian from "../../../../../src/lens-data/reference/ReferenceNewtonianSideFocus.data.js";
import { computeBokehPreviewPair } from "../../../../../src/optics/analysis.js";
import themes from "../../../../../src/utils/theme/themes.js";
import type { BokehPreviewPair, BokehPreviewResult } from "../../../../../src/optics/analysis/aberration/types.js";
import { analysisRequestAt, build } from "../../../optics/testLensFixtures.js";

vi.mock("../../../../../src/components/display/analysis/BokehPreviewGrid.js", () => ({
  default: ({ result }: { result: BokehPreviewResult }) => <div data-testid="bokeh-grid">{result.defocusDeltaMm}</div>,
}));

const PREVIEW = {
  label: "Infinity source",
  defocusDeltaMm: 0.1,
  sharedHalfRangeMm: 0.2,
  usableFieldCount: 0,
  fields: [],
} as unknown as BokehPreviewResult;

afterEach(() => cleanup());

describe("BokehPreviewContent", () => {
  it("renders unavailable messaging when neither preview can be computed", () => {
    render(<BokehPreviewContent pair={{ infinity: null, nearFocus: null }} t={themes.dark} />);
    expect(screen.getByText("Insufficient focus range to compute bokeh preview for this lens.")).toBeTruthy();
  });

  it("explains a missing infinity preview even when close-focus travel is unmodelled", () => {
    const request = analysisRequestAt(build(Newtonian), {});
    const pair = projectAnalysisResult("computeBokehPreviewPair", computeBokehPreviewPair(request));
    render(<BokehPreviewContent pair={pair} t={themes.dark} />);
    expect(screen.queryByTestId("bokeh-grid")).toBeNull();
    expect(screen.getByText(/Infinity preview unavailable/)).toBeTruthy();
    expect(screen.getByText("Close-focus travel is not modelled for this lens.")).toBeTruthy();
  });

  it("renders infinity and near-focus preview sections when available", () => {
    const pair: BokehPreviewPair = {
      infinity: PREVIEW,
      nearFocus: { ...PREVIEW, label: "Near focus source", defocusDeltaMm: -0.1 },
    };

    render(<BokehPreviewContent pair={pair} t={themes.dark} title="Custom bokeh title" />);

    expect(screen.getByRole("heading", { name: "Custom bokeh title" })).toBeTruthy();
    expect(screen.getByText("INFINITY SOURCE")).toBeTruthy();
    expect(screen.getByText("NEAR FOCUS SOURCE")).toBeTruthy();
    expect(screen.getAllByTestId("bokeh-grid")).toHaveLength(2);
  });

  it("shows only the infinity grid when the folded prescription has no focus travel", () => {
    const request = analysisRequestAt(build(MinoltaAF500), { sampling: { bokehFieldFractions: [0] } });
    const pair = projectAnalysisResult("computeBokehPreviewPair", computeBokehPreviewPair(request));
    render(<BokehPreviewContent pair={pair} t={themes.dark} />);
    expect(screen.getByText(/A range shows the spread between two sampling patterns/)).toBeTruthy();
    expect(screen.getByText("Close-focus travel is not modelled for this lens.")).toBeTruthy();
    expect(screen.getByText("INFINITY SOURCE")).toBeTruthy();
    expect(screen.queryByText(/CLOSE-FOCUS CONFIGURATION|NEAR FOCUS SOURCE/)).toBeNull();
    expect(screen.getAllByTestId("bokeh-grid")).toHaveLength(1);
  });

  it("labels the folded close-focus configuration and explains when its plane is unreachable", () => {
    const lens = build(Nikon500New);
    const pairAt = (focusT: number) =>
      projectAnalysisResult(
        "computeBokehPreviewPair",
        computeBokehPreviewPair(analysisRequestAt(lens, { focusT, sampling: { bokehFieldFractions: [0] } })),
      );
    const { rerender } = render(<BokehPreviewContent pair={pairAt(0)} t={themes.dark} />);
    expect(screen.getByRole("heading", { name: "CLOSE-FOCUS CONFIGURATION" })).toBeTruthy();
    expect(screen.getByText("Distant point source traced through the close-focus optical configuration")).toBeTruthy();
    expect(screen.getAllByTestId("bokeh-grid")).toHaveLength(2);

    rerender(<BokehPreviewContent pair={pairAt(1)} t={themes.dark} />);
    expect(screen.getByRole("heading", { name: "CLOSE-FOCUS CONFIGURATION" })).toBeTruthy();
    expect(screen.getByText(/cannot reach the preview plane after their final optical encounter/)).toBeTruthy();
    expect(screen.getAllByTestId("bokeh-grid")).toHaveLength(1);
  });
});
