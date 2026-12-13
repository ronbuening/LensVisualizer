// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { Dispatch } from "react";
import SharedAnalysisDock from "../../../src/comparison/SharedAnalysisDock.js";
import {
  LensDispatchContext,
  LensStateContext,
  PanelStateContext,
  type LensCtxValue,
} from "../../../src/utils/state/LensContext.js";
import { createInitialState } from "../../../src/utils/state/lensReducer.js";
import { CATALOG_KEYS } from "../../../src/utils/catalog/lensCatalog.js";
import themes from "../../../src/utils/theme/themes.js";
import type { LensAction, PanelsSlice } from "../../../src/types/state.js";
import type { RuntimeLens } from "../../../src/types/optics.js";
import { build, buildSimplePositiveElementLens, finiteFocusLensFile } from "../optics/testLensFixtures.js";

function renderSharedDock(
  panels: Partial<PanelsSlice> = {},
  LA: RuntimeLens = buildSimplePositiveElementLens(),
  LB: RuntimeLens = LA,
) {
  const base = createInitialState({}, {}, true, CATALOG_KEYS);
  const state = { ...base, panels: { ...base.panels, ...panels } };
  const dispatch = vi.fn<Dispatch<LensAction>>();
  const value: LensCtxValue = { state, theme: themes.dark, isWide: true, updateURLWithSliders: vi.fn() };
  render(
    <LensStateContext.Provider value={value}>
      <LensDispatchContext.Provider value={dispatch}>
        <PanelStateContext.Provider value={state.panels}>
          <SharedAnalysisDock theme={themes.dark} LA={LA} LB={LB} />
        </PanelStateContext.Provider>
      </LensDispatchContext.Provider>
    </LensStateContext.Provider>,
  );
  return dispatch;
}

afterEach(() => cleanup());

describe("SharedAnalysisDock", () => {
  it("drives the shared drawer and zoom state for both comparison panes", () => {
    const dispatch = renderSharedDock({ analysisDrawerOpen: false, analysisDrawerTab: "aberrations" });

    fireEvent.click(screen.getByRole("button", { name: "MTF" }));
    expect(dispatch).toHaveBeenCalledWith({ type: "SET_ANALYSIS_TAB", tab: "mtf" });
    expect(dispatch).toHaveBeenCalledWith({ type: "SET_PANEL_EXPANDED", panel: "analysisDrawerOpen", expanded: true });

    fireEvent.click(screen.getByRole("button", { name: "Enter zoom and pan mode" }));
    expect(dispatch).toHaveBeenCalledWith({ type: "SET_PANEL_EXPANDED", panel: "zoomPanActive", expanded: true });
  });

  it("hides while zoom/pan mode is active", () => {
    renderSharedDock({ zoomPanActive: true });

    expect(screen.queryByRole("group", { name: "Aberrations & distortions" })).toBeNull();
  });

  it("describes both focus ranges when one pane is finite-only", () => {
    renderSharedDock({}, buildSimplePositiveElementLens(), build(finiteFocusLensFile()));
    const breathing = screen.getByRole("button", { name: "BREATHING" });
    const description = document.getElementById(breathing.getAttribute("aria-describedby")!);
    expect(description?.textContent).toBe("How field of view and focal length shift across each lens’s focus range.");
  });
});
