// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { buildFixtureLens as buildLens } from "../../../optics/constructionFixtures.js";
import { catalogLensData, finiteFocusZoomFile } from "../../../optics/testLensFixtures.js";
import LensGroupMovementOverlay from "../../../../../src/components/display/overlays/LensGroupMovementOverlay.js";
import NikonAfpDx70300Raw from "../../../../../src/lens-data/nikon/NikonAFPDX70300mmf4563G.data.js";
import NikonZ100400Raw from "../../../../../src/lens-data/nikon/NikonNikkorZ100400f4556.data.js";
import themes from "../../../../../src/utils/theme/themes.js";
import type { LensData } from "../../../../../src/types/optics.js";

function build(raw: object) {
  return buildLens(catalogLensData(raw));
}

describe("LensGroupMovementOverlay", () => {
  afterEach(() => cleanup());

  it("shows disabled radio modes that are not applicable", () => {
    render(
      <LensGroupMovementOverlay
        L={build(NikonAfpDx70300Raw)}
        t={themes.dark}
        focusT={0}
        zoomT={0.5}
        mode="focus"
        onModeChange={vi.fn()}
      />,
    );

    expect((screen.getByRole("radio", { name: /focus/i }) as HTMLInputElement).disabled).toBe(true);
    expect((screen.getByRole("radio", { name: /zoom/i }) as HTMLInputElement).disabled).toBe(false);
    expect((screen.getByRole("radio", { name: /combined/i }) as HTMLInputElement).disabled).toBe(true);
    expect(screen.getByText("Lens Group Movement")).toBeTruthy();
    expect(screen.getByText("FOCUS PLANE")).toBeTruthy();
  });

  it("enables all three modes for a zoom with modeled focus travel", () => {
    render(
      <LensGroupMovementOverlay
        L={build(NikonZ100400Raw)}
        t={themes.dark}
        focusT={0.5}
        zoomT={1}
        mode="combined"
        onModeChange={vi.fn()}
      />,
    );

    expect((screen.getByRole("radio", { name: /focus/i }) as HTMLInputElement).disabled).toBe(false);
    expect((screen.getByRole("radio", { name: /zoom/i }) as HTMLInputElement).disabled).toBe(false);
    expect((screen.getByRole("radio", { name: /combined/i }) as HTMLInputElement).disabled).toBe(false);
    expect(screen.getByText("MAX TRAVEL")).toBeTruthy();
  });

  it("labels the far-focus reference of a finite-only zoom", () => {
    const props = {
      L: buildLens(finiteFocusZoomFile()),
      t: themes.dark,
      focusT: 0.5,
      zoomT: 0,
      onModeChange: vi.fn(),
    };
    const { rerender } = render(<LensGroupMovementOverlay {...props} mode="combined" />);
    expect(screen.getByText("Solid line = far focus across zoom")).toBeTruthy();
    rerender(<LensGroupMovementOverlay {...props} mode="focus" />);
    expect(screen.getByText("Open circle = far focus")).toBeTruthy();
  });
});
