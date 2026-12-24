// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import MtfDataWarning, {
  MtfWarningCover,
  mtfWarningShowsNotes,
} from "../../../../../../src/components/display/analysis/mtf/MtfDataWarning.js";
import { mtfLimitationText } from "../../../../../../src/components/display/analysis/mtf/mtfNoteText.js";
import type { MtfDataLimitation } from "../../../../../../src/types/mtf.js";
import type { SourceOmission } from "../../../../../../src/types/optics.js";
import {
  dismissMtfDataWarnings,
  getDismissedMtfDataWarnings,
  resetMtfDataWarnings,
} from "../../../../../../src/utils/state/mtfDataWarnings.js";
import { mockTheme } from "../../../../../testUtils.js";

const NOTE: MtfDataLimitation = { kind: "source-inconsistent", notes: ["Two tables disagree."], blocking: false };
const GAP: MtfDataLimitation = { kind: "scale", designMm: 50, marketingMm: 58, blocking: true };
const omission = (kind: SourceOmission["kind"]): MtfDataLimitation => ({
  kind: "incomplete-prescription",
  blocking: kind === "asphere-coefficients",
  omissions: [{ kind, surfaces: ["9A"], note: "See the audit note." }],
});

function renderWarning(limitations: MtfDataLimitation[], acknowledged = false) {
  const onAcknowledge = vi.fn();
  render(
    <MtfDataWarning limitations={limitations} acknowledged={acknowledged} onAcknowledge={onAcknowledge} t={mockTheme}>
      <figure aria-label="chart" />
    </MtfDataWarning>,
  );
  return onAcknowledge;
}

describe("MTF data warning", () => {
  afterEach(() => {
    cleanup();
    resetMtfDataWarnings();
  });
  it.each([NOTE, omission("asphere-term")])(
    "lists a non-blocking $kind note beside the chart without blurring it",
    (note) => {
      renderWarning([note]);
      expect(screen.queryByRole("note")).toBeNull();
      expect(screen.getByRole("figure", { name: "chart" }).closest("[inert]")).toBeNull();
      expect(screen.getByText(/Notes on this lens's data \(1\)/)).toBeTruthy();
      expect(screen.getByText(mtfLimitationText(note))).toBeTruthy();
    },
  );
  it("blurs the chart for a blocking gap and shows notes with it", () => {
    const onAcknowledge = renderWarning([GAP, NOTE]);
    const warning = screen.getByRole("note", { name: "Limited data for this chart" });
    expect(warning.textContent).toContain(mtfLimitationText(GAP));
    expect(warning.textContent).toContain(mtfLimitationText(NOTE));
    expect(screen.getByRole("figure", { name: "chart" }).closest<HTMLElement>("[inert]")!.style.filter).toContain(
      "blur",
    );
    fireEvent.click(screen.getByRole("button", { name: "Show chart anyway" }));
    expect(onAcknowledge).toHaveBeenCalledOnce();
  });
  it("holds an incomplete prescription behind the warning while aperture notes stay non-blocking", () => {
    const missing = omission("asphere-coefficients");
    const apertures: MtfDataLimitation = { kind: "estimated-apertures", blocking: false, measured: false };
    renderWarning([missing, apertures]);
    expect(screen.getByRole("note").textContent).toContain(mtfLimitationText(missing));
    expect(screen.getByRole("note").textContent).toContain(mtfLimitationText(apertures));
    expect(screen.getByRole("figure").closest("[inert]")).toBeTruthy();
    cleanup();
    renderWarning([apertures]);
    expect(screen.queryByRole("note")).toBeNull();
    expect(screen.getByRole("figure").closest("[inert]")).toBeNull();
  });
  it("acknowledges missing prescriptions per system and per kind", () => {
    dismissMtfDataWarnings("lens-x-converter", ["scale", "estimated-apertures"]);
    expect(getDismissedMtfDataWarnings("lens-x-converter").has("incomplete-prescription")).toBe(false);
    dismissMtfDataWarnings("lens-x-converter", ["incomplete-prescription"]);
    expect(getDismissedMtfDataWarnings("lens-x-converter").has("incomplete-prescription")).toBe(true);
    expect(getDismissedMtfDataWarnings("lens").has("incomplete-prescription")).toBe(false);
    resetMtfDataWarnings();
    expect(getDismissedMtfDataWarnings("lens-x-converter").size).toBe(0);
  });
  it("keeps every item one click away once the blocking gaps are dismissed", () => {
    renderWarning([GAP, NOTE], true);
    expect(screen.queryByRole("note")).toBeNull();
    expect(screen.getByText(/Limited data for this chart \(2\)/)).toBeTruthy();
  });

  it("keeps a chart level with one beside it and covers details placed apart from the chart", () => {
    expect(mtfWarningShowsNotes({ limitations: [NOTE], acknowledged: false })).toBe(true);
    expect(mtfWarningShowsNotes({ limitations: [GAP], acknowledged: false })).toBe(false);
    expect(mtfWarningShowsNotes({ limitations: [], acknowledged: false })).toBe(false);

    const { container } = render(
      <MtfDataWarning limitations={[]} acknowledged={false} onAcknowledge={vi.fn()} t={mockTheme} reserveNotes>
        <figure aria-label="chart" />
      </MtfDataWarning>,
    );
    const spacer = container.querySelector<HTMLElement>('[aria-hidden="true"]')!;
    expect(spacer.style.height).toBe("16px");
    expect(container.querySelector("details")).toBeNull();
    cleanup();

    const cover = (acknowledged: boolean, withholdChart = true) => {
      render(
        <MtfWarningCover limitations={[GAP]} acknowledged={acknowledged} withholdChart={withholdChart}>
          <table aria-label="values" />
        </MtfWarningCover>,
      );
      const covered = screen.getByRole("table", { hidden: true }).parentElement!.hasAttribute("inert");
      cleanup();
      return covered;
    };
    expect(cover(false)).toBe(true);
    expect(cover(true)).toBe(false);
    expect(cover(false, false)).toBe(false);
  });
});
