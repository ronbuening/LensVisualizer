// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { FunctionComponent, MemoExoticComponent, NamedExoticComponent, ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ViewerOverlays from "../../../../../src/components/layout/lensViewer/ViewerOverlays.js";
import themes from "../../../../../src/utils/theme/themes.js";

import { MemoryRouter } from "react-router";
import LensViewer from "../../../../../src/components/layout/LensViewer.js";
import ViewerChrome from "../../../../../src/components/layout/lensViewer/ViewerChrome.js";
import ViewerContent from "../../../../../src/components/layout/lensViewer/ViewerContent.js";
import BreadcrumbBar from "../../../../../src/components/layout/BreadcrumbBar.js";
import TopBar from "../../../../../src/components/layout/TopBar.js";
import LensDiagramPanel from "../../../../../src/components/layout/LensDiagramPanel.js";
import { installMatchMediaMock } from "../../../../testUtils.js";

vi.mock("../../../../../src/components/display/AboutFooter.js", () => ({
  default: ({ onOpenAboutSite }: { onOpenAboutSite: () => void }) => (
    <button data-testid="about-footer" onClick={onOpenAboutSite}>
      Footer
    </button>
  ),
}));

vi.mock("../../../../../src/components/layout/DescriptionPanel.js", () => ({
  default: ({ markdown }: { markdown: string }) => <div data-testid="description-panel">{markdown}</div>,
}));

vi.mock("../../../../../src/components/layout/OverlayModal.js", () => ({
  default: ({ children, onClose }: { children: ReactNode; onClose: () => void }) => (
    <div data-testid="overlay-modal">
      <button onClick={onClose}>Close</button>
      {children}
    </div>
  ),
}));

vi.mock("../../../../../src/components/layout/PrimerToggleButton.js", () => ({
  default: ({ onToggle }: { onToggle: () => void }) => (
    <button data-testid="primer-toggle" onClick={onToggle}>
      Toggle primer
    </button>
  ),
}));

function props() {
  return {
    theme: themes.dark,
    isWide: true,
    showAbout: false,
    showAboutSite: false,
    showOpticsPrimer: false,
    showAberrationsPrimer: false,
    primerLevel: "simple" as const,
    aberrationsLevel: "simple" as const,
    onTogglePrimerLevel: vi.fn(),
    onToggleAberrationsLevel: vi.fn(),
    onOpenOpticsPrimer: vi.fn(),
    onOpenAberrationsPrimer: vi.fn(),
    onOpenAboutSite: vi.fn(),
    onOpenAboutAuthor: vi.fn(),
    onCloseAboutSite: vi.fn(),
    onCloseAboutAuthor: vi.fn(),
    onCloseOpticsPrimer: vi.fn(),
    onCloseAberrationsPrimer: vi.fn(),
    aboutSiteMarkdown: "site",
    aboutAuthorMarkdown: "author",
    opticsPrimerSimpleMarkdown: "simple optics",
    opticsPrimerIntermediateMarkdown: "intermediate optics",
    aberrationsPrimerSimpleMarkdown: "simple aberrations",
    aberrationsPrimerIntermediateMarkdown: "intermediate aberrations",
  };
}

afterEach(() => cleanup());

describe("ViewerOverlays", () => {
  it("renders footer controls and about modals", () => {
    const overlayProps = props();
    render(<ViewerOverlays {...overlayProps} showAboutSite={true} showAbout={true} />);

    fireEvent.click(screen.getByTestId("about-footer"));
    expect(overlayProps.onOpenAboutSite).toHaveBeenCalledTimes(1);
    expect(screen.getByText("site")).toBeTruthy();
    expect(screen.getByText("author")).toBeTruthy();

    fireEvent.click(screen.getAllByRole("button", { name: "Close" })[0]);
    expect(overlayProps.onCloseAboutSite).toHaveBeenCalledTimes(1);
  });

  it("renders selected primer levels and toggle callbacks", () => {
    const overlayProps = props();
    render(
      <ViewerOverlays
        {...overlayProps}
        showOpticsPrimer={true}
        showAberrationsPrimer={true}
        primerLevel="intermediate"
      />,
    );

    expect(screen.getByText("intermediate optics")).toBeTruthy();
    expect(screen.getByText("simple aberrations")).toBeTruthy();
    fireEvent.click(screen.getAllByTestId("primer-toggle")[0]);
    fireEvent.click(screen.getAllByTestId("primer-toggle")[1]);
    expect(overlayProps.onTogglePrimerLevel).toHaveBeenCalledTimes(1);
    expect(overlayProps.onToggleAberrationsLevel).toHaveBeenCalledTimes(1);
  });
});

/* Count calls inside the real memo boundaries, including renders caused by a context subscription. */
function spyOnRender<P>(component: NamedExoticComponent<P>) {
  return vi.spyOn(component as MemoExoticComponent<FunctionComponent<P>>, "type");
}

describe("LensViewer slider rendering", () => {
  it.each([false, true])("keeps a slider tick inside the affected panel and controls (comparing=%s)", (comparing) => {
    installMatchMediaMock(true);
    const chrome = spyOnRender(ViewerChrome);
    const top = spyOnRender(TopBar);
    const breadcrumb = spyOnRender(BreadcrumbBar);
    const overlays = spyOnRender(ViewerOverlays);
    const content = spyOnRender(ViewerContent);
    const panel = spyOnRender(LensDiagramPanel);
    try {
      render(
        <MemoryRouter initialEntries={["/?holiday=christmas"]}>
          <LensViewer
            initialLensKey={comparing ? "sony-fe-24-70mm-f28-gm-ii" : "apo-lanthar-50f2"}
            initialLensKeyB={comparing ? "apo-lanthar-50f2" : undefined}
          />
        </MemoryRouter>,
      );
      const slider = screen.getByRole("slider", { name: comparing ? "ZOOM" : "FOCUS" });
      fireEvent.pointerDown(slider);
      for (const spy of [chrome, top, breadcrumb, overlays, content, panel]) {
        expect(spy.mock.calls.length).toBeGreaterThan(0);
        spy.mockClear();
      }
      fireEvent.change(slider, { target: { value: "0.4" } });
      /* Single view reads slider values from context below the panel's layout wrapper, so the wrapper itself need
         not run. Comparison passes resolved values as props, so only the affected pane's wrapper runs. */
      const affected = comparing ? "a" : "main";
      expect(panel.mock.calls.every(([props]) => props.panelId === affected)).toBe(true);
      if (comparing) expect(panel).toHaveBeenCalled();
      expect((slider as HTMLInputElement).value).toBe("0.4");
      for (const spy of [chrome, top, breadcrumb, overlays, content]) expect(spy).not.toHaveBeenCalled();
    } finally {
      vi.restoreAllMocks();
    }
  });
});
