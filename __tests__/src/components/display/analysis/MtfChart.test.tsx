// @vitest-environment jsdom
/** Synthetic chart controls keep presentation changes independent of optical-engine results. */
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import MtfChart from "../../../../../src/components/display/analysis/MtfChart.js";
import { mtfChartDomain } from "../../../../../src/components/display/analysis/mtf/mtfChartSeries.js";
import MtfComparisonChart from "../../../../../src/components/display/analysis/mtf/MtfComparisonChart.js";
import MtfComparisonTable from "../../../../../src/components/display/analysis/mtf/MtfComparisonTable.js";
import {
  buildMtfOverlay,
  mtfOverlayRows,
  type MtfOverlayLens,
} from "../../../../../src/components/display/analysis/mtf/mtfOverlay.js";
import { syntheticMtfResult } from "./mtfFixtures.js";
import type { MtfSweepSample, MtfResult } from "../../../../../src/types/mtf.js";
import type { SensorStackSimulation } from "../../../../../src/types/sensorStack.js";
import { mockTheme } from "../../../../testUtils.js";
import type { RuntimeLens } from "../../../../../src/types/optics.js";
import { DEFAULT_MTF_PREFERENCES } from "../../../../../src/utils/state/mtfPreferences.js";
import {
  buildMtfExportInfo,
  mtfContextBlock,
  MTF_DISCLAIMER,
  type MtfExportInfo,
  type MtfExportInput,
} from "../../../../../src/components/display/analysis/mtf/mtfExportContext.js";
import MtfActions from "../../../../../src/components/display/analysis/mtf/MtfActions.js";
import MtfFieldSummary from "../../../../../src/components/display/analysis/mtf/MtfFieldSummary.js";
import {
  mtfSweepCsv,
  mtfAllSamplesCsv,
  mtfViewCsv,
} from "../../../../../src/components/display/analysis/mtf/mtfExportCsv.js";
import { mtfSweepPointStatus } from "../../../../../src/components/display/analysis/mtf/mtfPresentation.js";
import { mtfCsv } from "../../../../../src/components/display/analysis/mtf/mtfCsv.js";
import { buildMtfSvg } from "../../../../../src/components/display/analysis/mtf/mtfExportImage.js";
import { snapshotMtfChart } from "../../../../../src/components/display/analysis/mtf/mtfDownload.js";
import { svgPngBlob } from "../../../../../src/utils/svgExport.js";
import { downloadBlob } from "../../../../../src/utils/downloadBlob.js";

const syntheticResult = syntheticMtfResult;

function parseCsv(csv: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let value = "";
  let quoted = false;
  for (let i = 0; i < csv.length; i++) {
    const char = csv[i];
    if (char === '"') {
      if (quoted && csv[i + 1] === '"') {
        value += '"';
        i++;
      } else quoted = !quoted;
    } else if (!quoted && (char === "," || char === "\n")) {
      row.push(value);
      value = "";
      if (char === "\n") {
        rows.push(row);
        row = [];
      }
    } else value += char;
  }
  row.push(value);
  rows.push(row);
  return rows;
}

afterEach(cleanup);

// Export controls use distinct synthetic values so withheld and overlay cells cannot be confused.
describe("MTF export builders", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });
  const lens = {
    source: {
      name: "Control & Lens",
      key: "control-lens",
      catalog: { fNumber: { design: 4.1, marketing: 4 } },
      source: { patentNumber: "US 123 A", example: { label: "Example 2", id: "2" } },
    },
    FOPEN: 4.1,
    isZoom: false,
  } as unknown as RuntimeLens;
  const zoomLens = (marketing: number | readonly number[]) =>
    ({
      ...lens,
      isZoom: true,
      FOPEN: 4.6,
      zoomFOPENs: [4.6, 5.2, 5.8],
      source: { ...lens.source, catalog: { fNumber: { design: 4.6, marketing } } },
    }) as unknown as RuntimeLens;
  const infoFor = (result: MtfResult, overrides: Partial<MtfExportInput> = {}): MtfExportInfo =>
    buildMtfExportInfo({
      lens,
      result,
      preferences: DEFAULT_MTF_PREFERENCES,
      focalLengthMm: 50,
      fNumber: 5.6,
      zoomT: 0.25,
      focusT: 0,
      link: "https://example.com/lens/control/?v=1&tab=mtf&mtf=1",
      spectrumNote: { code: "spectrum-fallback", spectrum: "photopic", gap: { class: "no-abbe" } },
      date: new Date("2026-11-13T23:30:00-05:00"),
      ...overrides,
    });
  const contextFor = (...input: Parameters<typeof infoFor>) => infoFor(...input).context;
  const captionResult = () => {
    const result = syntheticResult();
    result.spectrum = "photopic";
    result.support.spectralLines = Array.from({ length: 9 }, (_, i) => ({
      wavelengthNm: 470 + i * 22.5,
      weight: 1 / 9,
    }));
    result.geometry!.referenceHeightMm = 20.123456789;
    result.focus = {
      requestedMode: "best-axial",
      mode: "best-axial",
      appliedShiftMm: -0.05105684538361473,
      bestAxialShiftMm: -0.05105684538361473,
      designScore: 0.1,
      bestScore: 0.2,
      imagePlaneOffsetMm: 0,
      imagePlaneInconsistent: false,
    };
    return result;
  };
  const captionFor = (info: MtfExportInfo) => {
    const image = buildMtfSvg({ content: "", width: 600, height: 300, legend: [] }, info, mockTheme);
    const doc = new DOMParser().parseFromString(image.svg, "image/svg+xml");
    expect(doc.querySelector("parsererror")).toBeNull();
    const lines = [...doc.querySelectorAll('[aria-label="MTF export caption"] text')].map((node) => node.textContent!);
    return { image, doc, lines };
  };
  it("exports aperture samples, applied planes, visibility and context for both CSV scopes and images", () => {
    const result = captionResult();
    result.fields[0].notes = [{ code: "chief-ray-clipped" }, { code: "open-border" }];
    const uncertain = structuredClone(result);
    uncertain.fields[0].status = "unconverged";
    uncertain.fields[2].convergedThroughLpMm = 10;
    uncertain.fields[4].status = "unavailable";
    uncertain.focus!.mode = "held";
    const samples = [
      { fNumber: 2, result },
      { fNumber: 2.8, result: uncertain },
      { fNumber: 4, result: null },
    ];
    const preferences = {
      ...DEFAULT_MTF_PREFERENCES,
      view: "aperture" as const,
      advanced: true,
      comparisonFocus: "hold" as const,
    };
    const info = infoFor(result, {
      preferences,
      sweepSamples: samples,
      sweep: { view: "aperture", held: true },
      partial: true,
    });
    const { context } = info;
    expect(context.view).toBe("aperture");
    expect(context.status).toBe("partial");
    expect(context.aperture_planes).toContain("f/2.8: held; shift");
    expect(context.aperture_planes).toContain("f/4: pending");
    const options = {
      result,
      context,
      view: "aperture" as const,
      frequencies: [10, 30] as const,
      sweepSamples: samples,
      sweepFields: [0, 0.5, 1],
      diffractionLimit: true,
    };
    const raw = parseCsv(mtfSweepCsv(options));
    expect(raw[0]).toEqual([
      "f-number",
      "Field (%)",
      "Frequency (lp/mm)",
      "Image height (mm)",
      "Sagittal",
      "Tangential",
      "Status",
      "Stable through (lp/mm)",
      "Image plane",
      "Shift from authored plane (mm)",
      "Notes",
      "Diffraction limit sagittal",
      "Diffraction limit tangential",
    ]);
    expect(raw).toHaveLength(19);
    expect(raw[1].slice(0, 10)).toEqual([
      "2",
      "0",
      "10",
      "0",
      "0.9000",
      "0.8000",
      "converged",
      "100",
      "best-axial",
      String(result.focus!.appliedShiftMm),
    ]);
    expect(raw[1][10]).toBe(
      "A clear aperture stops the chief ray at this height; the curve comes from the part of the beam that still passes.; Transmitted rays reach the edge of the sampled pupil region; some flux may be missing.",
    );
    expect(raw[7].slice(4, 7)).toEqual(["", "", "unconverged"]);
    expect(raw[10].slice(4, 7)).toEqual(["", "", "unconverged"]);
    expect(raw[11].slice(4, 7)).toEqual(["", "", "unavailable"]);
    expect(raw[13].slice(4, 7)).toEqual(["", "", "pending"]);
    for (const row of raw.slice(7)) if (row[4] === "") expect(row.slice(11)).toEqual(["", ""]);
    const diagnostic = parseCsv(mtfSweepCsv({ ...options, diagnostic: true }));
    expect(diagnostic[7][4]).toBe("0.9000");
    expect(diagnostic[10][4]).toBe("0.6000");
    expect(diagnostic[11][4]).toBe("");
    expect(diagnostic[7][6]).toContain("diagnostic estimates included");
    const viewed = parseCsv(mtfViewCsv(options));
    expect(viewed.filter((row) => !row[0].startsWith("# "))).toEqual(raw);
    expect(viewed.find((row) => row[0] === "# view: aperture")).toBeTruthy();
    const all = parseCsv(mtfAllSamplesCsv(options)).filter((row) => !row[0].startsWith("# "));
    expect(all).toHaveLength(1 + 3 * 3 * result.frequenciesPerMm.length);
    expect(all.some((row) => row[2] === "100")).toBe(true);
    const { container } = render(<MtfChart {...options} t={mockTheme} sweepCaption={context.aperture_sweep} />);
    const image = buildMtfSvg(snapshotMtfChart(container.querySelector("figure")!), info, mockTheme);
    expect(image.svg).toContain("# view: aperture");
    expect(image.svg).toContain("f-number");
    expect(image.svg).toContain("Aperture sweep holds the charted aperture");
    expect(image.svg).toContain("partial result");
  });

  it("exports working aperture and finite conjugate facts without lengthening the caption", () => {
    const result = syntheticResult();
    const infinity = contextFor(result);
    expect(infinity.working_f_number).toBe("5.7");
    expect(infinity.magnification).toBeUndefined();
    expect(infinity.object_distance).toBeUndefined();
    result.conjugate = { kind: "finite", objectDistanceMm: 450, distanceReference: "image-plane" };
    result.support.conjugate = {
      focusT: 1,
      zoomT: 0,
      objectDistanceMm: 450,
      distanceReference: "image-plane",
      source: "Synthetic source station",
    };
    result.magnification = -0.5;
    const finite = contextFor(result);
    expect(finite.magnification).toBe("-0.5");
    expect(finite.object_distance).toBe("450 mm from image-plane");
    const finiteInfo = infoFor(result);
    expect(
      captionFor({ ...finiteInfo, context: { ...finite, working_f_number: "500", magnification: "-2" } }).lines,
    ).toEqual(captionFor(finiteInfo).lines);
    expect(captionFor(finiteInfo).lines.join(" ")).not.toContain("working");
    const csv = mtfContextBlock(finite);
    expect(csv).toContain("# working_f_number: 5.7");
    expect(csv).toContain("# magnification: -0.5");
    expect(csv).toContain("# object_distance: 450 mm from image-plane");
    expect(captionFor(finiteInfo).doc.querySelector("desc")!.textContent).toContain("# magnification: -0.5");
    expect(contextFor({ ...result, workingFNumber: null, magnification: null })).toMatchObject({
      working_f_number: "unavailable",
      magnification: "unavailable",
    });
  });
  const dataRows = (csv: string) => parseCsv(csv).filter((row) => !row[0].startsWith("# "));

  it("exports the actual single wavelength and preserves a preferred wavelength on fallback", () => {
    const result = captionResult();
    result.spectrum = "single";
    result.support.spectralLines = [{ wavelengthNm: 532.125, weight: 1 }];
    const preferences = { ...DEFAULT_MTF_PREFERENCES, spectrum: "single" as const, wavelengthNm: 532.125 };
    const info = infoFor(result, { preferences });
    const { context } = info;
    expect(context.spectrum).toBe("single; 532.125 nm (weight 1)");
    expect(context.preferred_spectrum).toBeUndefined();
    expect(captionFor(info).lines.join(" ")).toContain("single wavelength, 532.125 nm");
    result.spectrum = "reference";
    result.support.spectralLines = [{ wavelengthNm: 587.5618, weight: 1 }];
    const fallbackInfo = infoFor(result, { preferences });
    const fallback = fallbackInfo.context;
    expect(fallback.preferred_spectrum).toBe("single; 532.125 nm");
    expect(fallback.spectrum_fallback_reason).toContain("because a glass has no Abbe number");
    expect(captionFor(fallbackInfo).lines.join(" ")).toContain("reference, 587.6 nm");
  });

  // Catalog aperture metadata must describe the same station as the chart.
  it.each([
    [0, 4.6, 4.5],
    [0.25, 4.9, 4.5],
    [1, 5.8, 5.6],
  ])("exports the charted zoom aperture at zoom %s", (zoomT, design, marketing) => {
    const info = infoFor(captionResult(), { lens: zoomLens([4.5, 5.6]), zoomT, fNumber: 8 });
    const { context } = info;
    const expected = `selected f/8; design wide-open f/${design}; marketed wide-open f/${marketing}`;
    expect(context.aperture).toBe(expected);
    expect(mtfContextBlock(context)).toContain(`# aperture: ${expected}`);
    const { doc, lines } = captionFor(info);
    expect(doc.querySelector("desc")!.textContent).toContain(`# aperture: ${expected}`);
    expect(lines[1]).toContain(`f/8.0 (design f/${design}, marketed f/${marketing})`);
  });

  it.each([
    [
      [4.5, 5.6],
      [
        [0.5, 4.5],
        [0.5001, 5.6],
      ],
    ],
    [
      [4.5, 5, 5.6],
      [
        [0.25, 4.5],
        [0.2501, 5],
        [0.5, 5],
        [0.75, 5],
        [0.7501, 5.6],
      ],
    ],
  ] as const)("selects the nearest marketed aperture from %j, with ties toward wide", (marketing, stations) => {
    for (const [zoomT, expected] of stations) {
      const context = contextFor(syntheticResult(), { lens: zoomLens(marketing), zoomT });
      expect(context.aperture.split("; ").at(-1)).toBe(`marketed wide-open f/${expected}`);
    }
  });

  it.each([0, 1])("qualifies a single marketed zoom aperture as a catalog value at zoom %s", (zoomT) => {
    const info = infoFor(captionResult(), { lens: zoomLens(4.5), zoomT });
    const { context } = info;
    expect(context.aperture).toContain("; catalog marketed f/4.5");
    expect(context.aperture).not.toContain("; marketed wide-open");
    const { doc, lines } = captionFor(info);
    expect(doc.querySelector("desc")!.textContent).toContain("; catalog marketed f/4.5");
    expect(lines[1]).toContain(", catalog marketed f/4.5)");
  });

  it("preserves prime design and marketed apertures and omits a redundant marketed value", () => {
    const prime = { ...lens, FOPEN: 4.125 };
    expect(contextFor(syntheticResult(), { lens: prime }).aperture).toBe(
      "selected f/5.6; design wide-open f/4.1; marketed wide-open f/4",
    );
    const sameAperture = {
      ...prime,
      source: { ...prime.source, catalog: { fNumber: { design: 4.1, marketing: 4.1 } } },
    };
    expect(contextFor(syntheticResult(), { lens: sameAperture }).aperture).toBe(
      "selected f/5.6; design wide-open f/4.1",
    );
  });

  it("names simulated camera glass, which the source it cites does not list", () => {
    expect(contextFor(syntheticResult())).not.toHaveProperty("sensor_glass");
    const sensorStackSimulation: SensorStackSimulation = {
      profileId: "synthetic-body-v1",
      profile: {
        name: "Synthetic body",
        kind: "measured",
        layers: [{ role: "coverGlass", thicknessMm: 1.5, nd: 1.5168, vd: 64.2, gapAfterMm: 1 }],
        sources: ["Synthetic"],
      },
      mountId: null,
      sourceName: "Control & Lens",
      sourceState: "air",
      imagePlane: "fixed",
      sourceGlassMm: 0,
      glassMm: 1.5,
      frontGapMm: 10,
      focusShiftMm: 0.51,
      imagePlaneShiftMm: 0,
      droppedConjugates: false,
    };
    expect(contextFor(syntheticResult(), { lens: { ...lens, sensorStackSimulation } }).sensor_glass).toBe(
      "simulated, Synthetic body (synthetic-body-v1, measured); 1.5 mm in 1 layer(s); image plane kept, paraxial focus 0.51 mm from it",
    );
  });

  it("records source, optical station, actual spectrum/plane, fallback, UTC date and disclaimer", () => {
    const result = syntheticResult();
    result.focus = {
      requestedMode: "auto",
      mode: "best-axial",
      appliedShiftMm: -0.125,
      bestAxialShiftMm: -0.125,
      designScore: 0.1,
      bestScore: 0.2,
      imagePlaneOffsetMm: 1,
      imagePlaneInconsistent: true,
    };
    const context = contextFor(result);
    expect(context).toMatchObject({
      site_name: "Surface & Stop",
      lens_name: "Control & Lens",
      lens_key: "control-lens",
      source: "US 123 A; Example 2",
      station: "50 mm; infinity; zoom 0.25; focus 0",
      aperture: "selected f/5.6; design wide-open f/4.1; marketed wide-open f/4",
      method: "Diffraction-corrected",
      spectrum: "reference; 550 nm (weight 1)",
      preferred_spectrum: "photopic",
      focus: "best-axial; shift -0.125 mm from authored plane (requested auto)",
      grid_cap: "256 cells across pupil",
      reference_image_height: "20 mm; format-corner",
      generation_date: "2026-11-14",
      shared_link: "https://example.com/lens/control/?v=1&tab=mtf&mtf=1",
      disclaimer: MTF_DISCLAIMER,
      status: "complete",
    });
    const block = mtfContextBlock(context);
    expect(parseCsv(block)).toHaveLength(Object.keys(context).length);
    expect(block).toContain(
      "# spectrum_fallback_reason: Photopic MTF is unavailable because a glass has no Abbe number; showing the reference wavelength.",
    );
    expect(block).toContain("# shared_link: https://example.com/");
    result.fields[0].status = "pending";
    result.support.conjugate = {
      focusT: 1,
      zoomT: 0.25,
      objectDistanceMm: 500,
      distanceReference: "image-plane",
      source: "Table 2",
    };
    expect(contextFor(result)).toMatchObject({
      status: "partial",
      station: "50 mm; 500 mm from image-plane; zoom 0.25; focus 0",
    });
  });

  it("prints a short default caption while retaining every metadata key and spectral weight in desc", () => {
    const info = infoFor(captionResult(), { focalLengthMm: 51.28923234165664 });
    const { context } = info;
    const { doc, lines } = captionFor(info);
    expect(lines).toHaveLength(6);
    expect(lines.slice(0, 4)).toEqual([
      "Control & Lens — US 123 A, Example 2",
      "f/5.6 (design f/4.1, marketed f/4.0) · 51.3 mm · infinity · reference height 20.12 mm",
      "Diffraction-corrected · photopic, 9 lines 470–650 nm · best axial focus estimate, −0.051 mm · grid cap 256",
      `${context.shared_link} · 2026-11-14`,
    ]);
    expect(lines.slice(4).join(" ")).toBe(MTF_DISCLAIMER);
    expect(lines.join(" ")).not.toMatch(/weight|lens key|status:|zoom 0.25/);
    const metadata = doc.querySelector("desc")!.textContent!;
    expect(parseCsv(metadata).map(([line]) => line.slice(2, line.indexOf(": ")))).toEqual(Object.keys(context));
    for (const line of captionResult().support.spectralLines) {
      expect(metadata).toContain(`${line.wavelengthNm} nm (weight ${line.weight})`);
    }
  });

  it("identifies a held-plane comparison, finite station and enabled reference markers", () => {
    const result = captionResult();
    result.support.conjugate = {
      focusT: 1,
      zoomT: 0.25,
      objectDistanceMm: 500.123456789,
      distanceReference: "first-surface",
      source: "Synthetic station",
    };
    const comparison = captionResult();
    comparison.focus!.mode = "held";
    const { lines } = captionFor(
      infoFor(result, {
        comparison,
        preferences: { ...DEFAULT_MTF_PREFERENCES, view: "frequency", diffractionLimit: true, pixelPitchUm: 5 },
      }),
    );
    expect(lines).toHaveLength(7);
    expect(lines[1]).toContain("500.1 mm from first surface");
    expect(lines[3]).toBe(
      "f/8 comparison: held plane, −0.051 mm · diffraction-limit reference · Nyquist marker, 5 µm pixels",
    );
  });

  it("wraps long lens names and truncates long links while preserving their full metadata", () => {
    const name = `${"X".repeat(300)} & <Control>`;
    const link = `https://example.com/?mtf=${"settings".repeat(50)}`;
    const info = infoFor(captionResult(), { lens: { ...lens, source: { ...lens.source, name } }, link });
    const { context } = info;
    const { image, doc, lines } = captionFor(info);
    expect(lines).toHaveLength(8);
    expect(lines.slice(0, 3).join("")).toBe(`${name} — US 123 A, Example 2`);
    expect(lines.every((line) => line.length <= 128)).toBe(true);
    expect(lines[5]).toMatch(/^https:\/\/example.com\/\?mtf=.+… · 2026-11-14$/);
    expect(doc.querySelector("desc")!.textContent).toContain(`# shared_link: ${link}`);
    expect(doc.querySelector("desc")!.textContent).toContain(`# lens_name: ${name}`);
    for (const node of doc.querySelectorAll('[aria-label="MTF export caption"] text')) {
      expect(Number(node.getAttribute("y"))).toBeLessThan(image.height - 16);
    }
  });

  // User-authored names must survive both XML serialization and caption line breaks.
  it.each([
    ["emoji", `${"A".repeat(127)}${"🔭".repeat(20)}`, "A".repeat(127)],
    ["CJK", "望遠鏡".repeat(50), "望遠鏡".repeat(21) + "望"],
    ["combining marks", "e\u0301".repeat(140), "e\u0301".repeat(128)],
    ["joined emoji", "👩🏽‍🔬".repeat(70), "👩🏽‍🔬".repeat(64)],
  ])("wraps %s names at grapheme boundaries with wider glyphs taking two columns", (_, name, firstLine) => {
    const info = infoFor(captionResult(), { lens: { ...lens, source: { ...lens.source, name } } });
    const { context } = info;
    const { doc, lines } = captionFor(info);
    expect(lines[0]).toBe(firstLine);
    expect(lines.join("")).toContain(name);
    expect(doc.querySelector("title")!.textContent).toBe(`Simulated MTF — ${name}`);
    expect(doc.querySelector("desc")!.textContent).toContain(`# lens_name: ${name}`);
  });

  it.each([
    ["emoji", `${"A".repeat(113)}${"🔭".repeat(20)}`, `${"A".repeat(113)}…`],
    ["CJK", "望".repeat(140), `${"望".repeat(57)}…`],
    ["combining marks", "e\u0301".repeat(140), `${"e\u0301".repeat(114)}…`],
    ["joined emoji", "👩🏽‍🔬".repeat(70), `${"👩🏽‍🔬".repeat(57)}…`],
  ])("truncates %s links at grapheme boundaries within the caption width", (_, link, shortened) => {
    const { doc, lines } = captionFor(infoFor(captionResult(), { link }));
    expect(lines).toContain(`${shortened} · 2026-11-14`);
    expect(doc.querySelector("desc")!.textContent).toContain(`# shared_link: ${link}`);
  });

  it("replaces lone surrogates and XML-invalid characters in names, links and legend text", () => {
    const name = `🔭\ud800X\udc00\u0000\u000b\ufffe\uffff & <Lens>`;
    const safeName = "🔭�X����� & <Lens>";
    const info = infoFor(captionResult(), { lens: { ...lens, source: { ...lens.source, name } }, link: name });
    const image = buildMtfSvg({ content: "", width: 600, height: 300, legend: [{ text: name }] }, info, mockTheme);
    const doc = new DOMParser().parseFromString(image.svg, "image/svg+xml");
    expect(doc.querySelector("parsererror")).toBeNull();
    expect(doc.querySelector("title")!.textContent).toBe(`Simulated MTF — ${safeName}`);
    expect(doc.querySelector("desc")!.textContent).toContain(`# lens_name: ${safeName}`);
    expect(doc.querySelector("desc")!.textContent).toContain(`# shared_link: ${safeName}`);
    expect([...doc.querySelectorAll("text")].map((node) => node.textContent)).toContain(safeName);
  });

  it("keeps code points intact when grapheme segmentation is unavailable", () => {
    const name = `${"A".repeat(127)}${"🔭".repeat(20)}`;
    const link = `${"A".repeat(113)}${"🔭".repeat(20)}`;
    const info = infoFor(captionResult(), { lens: { ...lens, source: { ...lens.source, name } }, link });
    const { context } = info;
    const intl = Object.create(Intl);
    Object.defineProperty(intl, "Segmenter", { value: undefined });
    vi.stubGlobal("Intl", intl);
    const { doc, lines } = captionFor(info);
    expect(lines[0]).toBe("A".repeat(127));
    expect(lines.join("")).toContain(name);
    expect(lines).toContain(`${"A".repeat(113)}… · 2026-11-14`);
    expect(doc.querySelector("desc")!.textContent).toContain(`# shared_link: ${link}`);
  });

  it.each([
    ["combining mark", `${"A".repeat(127)}e\u0301`, `${"A".repeat(127)}e\u0301`],
    ["flag", `${"A".repeat(126)}🇺🇸`, `${"A".repeat(126)}🇺🇸`],
    ["joined emoji", `${"A".repeat(126)}👩‍🔬`, `${"A".repeat(126)}👩‍🔬`],
    ["skin tone", `${"A".repeat(126)}👍🏽`, `${"A".repeat(126)}👍🏽`],
    ["variation selector", `${"A".repeat(127)}e\ufe0f`, `${"A".repeat(127)}e\ufe0f`],
    ["supplementary variation selector", `${"A".repeat(127)}e\u{e0100}`, `${"A".repeat(127)}e\u{e0100}`],
    ["lone regional indicator", `${"A".repeat(127)}🇺`, "A".repeat(127)],
    ["paired regional indicators", `${"A".repeat(124)}🇺🇸🇨🇦🇬`, `${"A".repeat(124)}🇺🇸🇨🇦`],
  ])("keeps %s intact when grapheme segmentation is unavailable", (_, name, firstLine) => {
    const intl = Object.create(Intl);
    Object.defineProperty(intl, "Segmenter", { value: undefined });
    vi.stubGlobal("Intl", intl);
    const { lines } = captionFor(infoFor(captionResult(), { lens: { ...lens, source: { ...lens.source, name } } }));
    expect(lines[0]).toBe(firstLine);
    expect(lines.join("")).toContain(name);
  });

  it("labels a partial result and diagnostic estimates without listing unavailable focus diagnostics", () => {
    const result = captionResult();
    result.fields[0].status = "pending";
    result.focus = null;
    const { lines } = captionFor(infoFor(result, { diagnostic: true }));
    expect(lines).toHaveLength(7);
    expect(lines[2]).toContain("image plane not yet available");
    expect(lines[3]).toBe("diagnostic estimates shown · partial result");
    expect(lines.join(" ")).not.toContain("requested best-axial");
  });

  it.each(["design", "held"] as const)("labels the applied %s plane with the tab's precision", (mode) => {
    const result = captionResult();
    result.focus!.mode = mode;
    result.focus!.appliedShiftMm = -0.0514996;
    const { lines } = captionFor(infoFor(result));
    expect(lines[2]).toContain(mode === "design" ? "design plane" : "held plane, −0.051 mm");
  });

  it("rounds derived context lengths to six decimals in both CSV scopes and desc without rounding weights or links", () => {
    const result = captionResult();
    result.support.conjugate = {
      focusT: 1,
      zoomT: 0.25,
      objectDistanceMm: 500.123456789,
      distanceReference: "image-plane",
      source: "Synthetic station",
    };
    result.support.spectralLines[0].wavelengthNm = 470.123456789;
    const comparison = captionResult();
    comparison.focus!.mode = "held";
    comparison.focus!.appliedShiftMm = 1.23456789e-7;
    const link = "https://example.com/?distance=51.28923234165664";
    const info = infoFor(result, { focalLengthMm: 51.28923234165664, comparison, link });
    const { context } = info;
    const options = { result, context, view: "field" as const, frequencies: [10] };
    const description = captionFor(info).doc.querySelector("desc")!.textContent;
    for (const text of [mtfViewCsv(options), mtfAllSamplesCsv(options), description]) {
      expect(text).toContain("# station: 51.289232 mm; 500.123457 mm from image-plane;");
      expect(text).toContain("# focus: best-axial; shift -0.051057 mm");
      expect(text).toContain("# reference_image_height: 20.123457 mm; format-corner");
      expect(text).toContain(`470.123457 nm (weight ${1 / 9})`);
      expect(text).toContain("# comparison: f/8; held; shift 0 mm");
      expect(text).toContain(`# shared_link: ${link}`);
    }
  });

  it("names non-default comparison columns, context and image captions with the selected stop", () => {
    const result = captionResult();
    const comparison = captionResult();
    const info = infoFor(result, {
      preferences: { ...DEFAULT_MTF_PREFERENCES, compareF8: true, comparisonFNumber: 5.6, advanced: false },
      comparison,
    });
    const { context } = info;
    const options = {
      result,
      comparison,
      comparisonFNumber: 5.6,
      context,
      view: "field" as const,
      frequencies: [10],
      diffractionLimit: true,
    };
    const legacy = mtfCsv(result, [10], false, comparison, true);
    expect(mtfCsv(result, [10], false, comparison, true, 8)).toBe(legacy);
    // A changed prefix leaves the established f/8 schema, values and column order intact.
    expect(mtfCsv(result, [10], false, comparison, true, 5.6)).toBe(legacy.replaceAll("f/8 ", "f/5.6 "));
    for (const [csv, notes] of [
      [mtfViewCsv(options), "notes"],
      [mtfViewCsv({ ...options, view: "frequency" }), "field notes"],
      [mtfAllSamplesCsv(options), "field notes"],
    ]) {
      const [header, ...rows] = dataRows(csv);
      expect(header.some((column) => column.startsWith("f/5.6 "))).toBe(true);
      expect(header.map((column) => column.toLowerCase())).toContain(`f/5.6 ${notes}`);
      expect(header.some((column) => column.startsWith("f/8 "))).toBe(false);
      expect(rows.length).toBeGreaterThan(0);
      expect(csv).toContain("# comparison: f/5.6; best-axial;");
    }
    expect(contextFor(result, { comparisonRequested: true, comparisonFNumber: 11 }).comparison).toBe(
      "f/11 not available",
    );
    const { doc, lines } = captionFor(info);
    expect(lines.join(" ")).toContain("f/5.6 comparison: best axial focus estimate, −0.051 mm");
    expect(doc.querySelector("desc")!.textContent).toContain("# comparison: f/5.6;");
    expect(lines.join(" ")).not.toContain("f/8");
  });

  it("exports the selected image-height table with quoted notes and f/8 notes", () => {
    const result = syntheticResult();
    result.fields[0].notes = [{ code: "too-much-unresolved", inBeam: 6, fluxFraction: 0.02 }];
    const comparison = syntheticResult();
    comparison.fields[0].notes = [{ code: "too-little-pupil" }];
    const csv = mtfViewCsv({
      result,
      comparison,
      context: contextFor(result),
      view: "field",
      frequencies: [10],
      diffractionLimit: true,
    });
    const [header, first, ...rest] = dataRows(csv);
    expect(header.slice(2, 4)).toEqual(["10 lp/mm sagittal", "10 lp/mm tangential"]);
    expect(header).not.toContain("30 lp/mm sagittal");
    expect(header.slice(-3)).toEqual(["f/8 10 lp/mm diffraction limit tangential", "Notes", "f/8 notes"]);
    expect(csv).toContain(',"6 pupil samples beside the transmitted beam');
    expect(first.slice(-2)).toEqual([
      "6 pupil samples beside the transmitted beam could not be aimed or traced and carry 2.0% of its flux, too much for an MTF estimate.",
      "Too little pupil remains to estimate MTF.",
    ]);
    expect(rest).toHaveLength(4);
  });

  it.each([
    "=1+1",
    "+1+1",
    "-1+1",
    "@SUM(1)",
    "\t=1+1",
    "\tNote",
    "\rNote",
    "  =1+1",
    "  +1+1",
    "  -1+1",
    "  @SUM(1)",
    "  \tNote",
    "  \rNote",
    '\n=HYPERLINK("https://example.com", "caption")',
  ])("neutralizes a formula-capable error text before CSV quoting: %j", (text) => {
    const result = syntheticResult();
    const sweepSamples = [{ fNumber: 2, result: null, error: text }];
    const options = {
      result,
      context: contextFor(result),
      view: "aperture" as const,
      frequencies: [10],
      sweepSamples,
      sweepFields: [0],
    };
    for (const csv of [mtfViewCsv(options), mtfAllSamplesCsv(options)]) {
      const [header, ...rows] = dataRows(csv);
      expect(rows.every((row) => row.length === header.length)).toBe(true);
      expect(rows[0][header.indexOf("Notes")]).toBe(`'${text}`);
    }
  });

  it("keeps negative numeric cells numeric", () => {
    const result = syntheticResult();
    result.fields[0].imageHeightMm = -1.25;
    result.fields[0].sagittal[1] = -0.25;
    const options = { result, context: contextFor(result), view: "field" as const, frequencies: [10] };
    const [header, first] = dataRows(mtfViewCsv(options));
    expect(first[header.indexOf("Image height (mm)")]).toBe("-1.250");
    expect(first[header.indexOf("10 lp/mm sagittal")]).toBe("-0.2500");
    for (const csv of [mtfViewCsv({ ...options, view: "frequency" }), mtfAllSamplesCsv(options)]) {
      const [header, ...rows] = dataRows(csv);
      const row = rows.find((row) => row[0] === "0" && row[1] === "10")!;
      expect(row[header.indexOf("Image height (mm)")]).toBe("-1.25");
      expect(row[header.indexOf("Sagittal")]).toBe("-0.2500");
    }
  });

  it("round-trips single-cell context records by decoding CSV, stripping '# ', then splitting the first ': '", () => {
    const result = syntheticResult();
    const context = {
      ...contextFor(result, { lens: { ...lens, source: { ...lens.source, name: "Lens,=1+1" } } }),
      source: '  @SUM(1): "source",\r\n# embedded line\n\t=1+1  ',
      spectrum_fallback_reason: "",
    };
    const options = { result, context, view: "field" as const, frequencies: [10] };
    const block = mtfContextBlock(context);
    expect(block).toContain('"# lens_name: Lens,=1+1"');
    expect(block).toContain('""source""');
    for (const csv of [block, mtfViewCsv(options), mtfAllSamplesCsv(options)]) {
      const rows = parseCsv(csv).filter((row) => row[0].startsWith("# "));
      expect(rows.every((row) => row.length === 1)).toBe(true);
      const parsed = Object.fromEntries(
        rows.map(([line]) => {
          const entry = line.slice(2);
          const separator = entry.indexOf(": ");
          return [entry.slice(0, separator), entry.slice(separator + 2)];
        }),
      );
      expect(parsed).toMatchObject(context);
    }
  });

  it("leaves notes and messages out of Copy CSV", () => {
    const result = syntheticResult();
    result.fields = result.fields.slice(0, 1);
    result.fields[0].notes = [{ code: "open-border" }];
    result.fields[0].message = [{ code: "converged" }];
    expect(mtfCsv(result, [10])).toBe(
      "Image height (mm),Field (%),10 lp/mm sagittal,10 lp/mm tangential,Status,Values,Stable through (lp/mm)\n" +
        "0.000,0,0.9000,0.8000,converged,converged band only,100",
    );
  });

  it("exports each frequency of the shown fields, including independent overlay edges", () => {
    const result = syntheticResult();
    const comparison = syntheticResult();
    comparison.fields[4].status = "unavailable";
    const rows = dataRows(
      mtfViewCsv({ result, comparison, context: contextFor(result), view: "frequency", frequencies: [10] }),
    );
    expect(rows).toHaveLength(1 + 4 * 5);
    expect(rows[0]).toContain("Frequency (lp/mm)");
    expect(rows.slice(1).map((row) => row.slice(0, 2))).toEqual(
      [0, 50, 75, 100].flatMap((f) => [0, 10, 30, 50, 100].map((v) => [String(f), String(v)])),
    );
    const overlayOnly = rows.find((row) => row[0] === "75" && row[1] === "10")!;
    expect(overlayOnly.slice(2, 8)).toEqual(["", "", "", "", "", ""]);
    expect(overlayOnly.slice(8, 12)).toEqual(["15", "0.7500", "0.6500", "converged"]);
  });

  it("withholds out-of-band, unconverged, unavailable and pending cells, with explicit diagnostic statuses", () => {
    const result = syntheticResult();
    result.fields[1].status = "unconverged";
    result.fields[1].convergedThroughLpMm = 30;
    result.fields[2].status = "pending";
    result.fields[3].convergedThroughLpMm = 30;
    result.fields[4].status = "unavailable";
    const options = {
      result,
      comparison: result,
      context: contextFor(result),
      view: "frequency" as const,
      frequencies: [10],
      frequencyField: 0.25,
      diffractionLimit: true,
    };
    const [header, ...rows] = dataRows(mtfViewCsv(options));
    expect(rows).toHaveLength(5);
    expect(rows[1]).toEqual([
      "25",
      "10",
      "5",
      "",
      "",
      "unconverged",
      "30",
      "",
      "5",
      "",
      "",
      "unconverged",
      "30",
      "",
      "",
      "",
      "",
      "",
    ]);
    expect(header.slice(-4)).toEqual([
      "Diffraction limit sagittal",
      "Diffraction limit tangential",
      "f/8 Diffraction limit sagittal",
      "f/8 Diffraction limit tangential",
    ]);
    const diagnostic = dataRows(mtfViewCsv({ ...options, diagnostic: true }));
    expect(diagnostic[2].slice(2, 6)).toEqual(["5", "0.8500", "0.7500", "unconverged; diagnostic estimates included"]);
    expect(diagnostic[2].slice(-4)).toEqual(["0.9500", "0.9400", "0.9500", "0.9400"]);
    const fieldView = dataRows(mtfViewCsv({ ...options, view: "field", diagnostic: true }));
    expect(fieldView[2][fieldView[0].indexOf("Status")]).toBe("unconverged; diagnostic estimates included");
    expect(fieldView[2][fieldView[0].indexOf("f/8 status")]).toBe("unconverged; diagnostic estimates included");
    const all = dataRows(mtfAllSamplesCsv({ ...options, diagnostic: true }));
    expect(all).toHaveLength(26);
    for (const fraction of ["50", "100"]) {
      expect(
        all.filter((row) => row[0] === fraction).every((row) => row[3] === "" && row[4] === "" && row.at(-1) === ""),
      ).toBe(true);
    }
    const normal = dataRows(mtfAllSamplesCsv(options));
    expect(normal.find((row) => row[0] === "75" && row[1] === "50")?.slice(3, 5)).toEqual(["", ""]);
  });

  it("falls back to the chart overview for an absent saved field", () => {
    const result = syntheticResult();
    const options = { result, context: contextFor(result), view: "frequency" as const, frequencies: [10] };
    expect(mtfViewCsv({ ...options, frequencyField: 0.1 })).toBe(mtfViewCsv(options));
    expect(dataRows(mtfAllSamplesCsv({ ...options, frequencyField: 0.25 }))).toHaveLength(26);
  });

  it("wraps actual chart series, legend and captions in valid standalone themed SVG", () => {
    const result = syntheticResult();
    const ref = { current: null as HTMLElement | null };
    render(
      <MtfChart
        result={result}
        comparison={result}
        view="frequency"
        frequencyField={0.25}
        frequencies={[10]}
        t={mockTheme}
        exportRef={ref}
        diffractionLimit
        pixelPitchUm={5}
      />,
    );
    const snapshot = snapshotMtfChart(ref.current!);
    const image = buildMtfSvg(snapshot, infoFor(result), mockTheme);
    const document = new DOMParser().parseFromString(image.svg, "image/svg+xml");
    expect(document.querySelector("parsererror")).toBeNull();
    expect(image.svg).toContain(snapshot.content);
    expect(
      [...document.querySelectorAll('path[stroke-width="2"]')].filter((path) => path.getAttribute("d")),
    ).toHaveLength(2);
    expect(
      [...document.querySelectorAll('path[stroke-width="1.1"]')].filter((path) => path.getAttribute("d")),
    ).toHaveLength(2);
    expect(document.querySelectorAll('[data-testid="mtf-diffraction-limit"]')).toHaveLength(2);
    expect(document.documentElement.getAttribute("font-family")).toContain("JetBrains Mono");
    expect(document.querySelector("rect")?.getAttribute("fill")).toBe(mockTheme.panelBg);
    expect(document.documentElement.textContent).toContain("Control & Lens");
    expect(document.documentElement.textContent).toContain(MTF_DISCLAIMER);
    expect(document.documentElement.textContent).toContain("25 % · 5.0 mm (circle markers)");
    expect(document.documentElement.textContent).toContain("Nyquist, 5 µm pixels: 100 lp/mm");
    expect(image.svg).not.toContain("foreignObject");
    expect(image.svg).not.toContain("var(--");
  });

  it("removes the temporary download anchor and revokes its URL after browser dispatch", () => {
    vi.useFakeTimers();
    const revokeObjectURL = vi.fn();
    vi.stubGlobal(
      "URL",
      class extends URL {
        static createObjectURL = vi.fn(() => "blob:mtf-download");
        static revokeObjectURL = revokeObjectURL;
      },
    );
    const click = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (this: HTMLAnchorElement) {
      expect(this.isConnected).toBe(true);
      expect(this.download).toBe("control-frequency-2026-11-13.csv");
    });
    downloadBlob(new Blob(["data"], { type: "text/csv" }), "control-frequency-2026-11-13.csv");
    expect(click).toHaveBeenCalledOnce();
    expect(document.querySelector("a[download]")).toBeNull();
    expect(revokeObjectURL).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1000);
    expect(revokeObjectURL).toHaveBeenCalledExactlyOnceWith("blob:mtf-download");
  });

  it("requests a 2× canvas raster and rejects unavailable canvas or PNG encoding", async () => {
    // jsdom has no rasterizer: exercise image decoding dispatch, dimensions and canvas calls with stubs.
    const revokeObjectURL = vi.fn();
    vi.stubGlobal(
      "URL",
      class extends URL {
        static createObjectURL = vi.fn(() => "blob:mtf-chart");
        static revokeObjectURL = revokeObjectURL;
      },
    );
    vi.stubGlobal(
      "Image",
      class {
        onload: (() => void) | null = null;
        set src(_value: string) {
          queueMicrotask(() => this.onload?.());
        }
      },
    );
    const drawImage = vi.fn();
    const getContext = vi
      .spyOn(HTMLCanvasElement.prototype, "getContext")
      .mockReturnValue({ drawImage } as unknown as CanvasRenderingContext2D);
    const png = new Blob(["stub"], { type: "image/png" });
    const toBlob = vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation((callback) => callback(png));
    const image = { svg: "<svg/>", width: 100, height: 50 };
    expect(await svgPngBlob(image)).toBe(png);
    const canvas = getContext.mock.instances[0] as HTMLCanvasElement;
    expect([canvas.width, canvas.height]).toEqual([200, 100]);
    expect(drawImage).toHaveBeenCalledWith(expect.anything(), 0, 0, 200, 100);
    expect(toBlob).toHaveBeenCalledWith(expect.any(Function), "image/png");
    getContext.mockReturnValueOnce(null);
    await expect(svgPngBlob(image)).rejects.toThrow("Canvas unavailable");
    toBlob.mockImplementationOnce((callback) => callback(null));
    await expect(svgPngBlob(image)).rejects.toThrow("PNG encoding unavailable");
    expect(revokeObjectURL).toHaveBeenCalledTimes(3);
  });
});

describe("MTF chart presentation", () => {
  it("keeps the last plotted MTF sample separate from the complete-pair limit", () => {
    const result = syntheticResult();
    result.geometry = {
      ...result.geometry!,
      modeledEdgeHeightMm: 18,
      modeledEdgeAngleDeg: 2.459,
      chiefEdgeHeightMm: 18,
      chiefEdgeAngleDeg: 2.459,
      annularPlateScaleMm: 500,
    };
    result.fields = result.fields.map((field) =>
      field.fieldFraction === 1
        ? { ...field, fieldAngleDeg: null, imageHeightMm: null, status: "unavailable" }
        : { ...field, fieldAngleDeg: 2.4 * field.fieldFraction },
    );
    render(<MtfChart result={result} view="field" frequencies={[10]} t={mockTheme} />);
    expect(
      screen.getByText("The last measured sample is at 1.80°. The complete annulus-pair limit is 2.459°."),
    ).toBeTruthy();
  });

  it("identifies frequency-view fields by distinct curve and legend marker shapes", () => {
    const result = syntheticResult();
    const props = { result, view: "frequency" as const, frequencies: [10] as const, t: mockTheme };
    const { container, rerender } = render(
      <MtfChart {...props} comparison={result} diffractionLimit pixelPitchUm={5} />,
    );
    const groups = screen.getAllByTestId("mtf-frequency-markers");
    expect(groups.map((group) => group.getAttribute("data-field"))).toEqual(["Center", "50 %", "Edge"]);
    for (const [i, tag, shape] of [
      [0, "circle", "circle"],
      [1, "rect", "square"],
      [2, "path", "triangle"],
    ] as const) {
      expect(groups[i].querySelectorAll(tag)).toHaveLength(6);
      const legend = screen.getByText(new RegExp(`\\(${shape} markers\\)$`));
      expect(legend.parentElement!.querySelector(`svg ${tag}`)).toBeTruthy();
    }
    // Markers add no end labels beside the Nyquist label and preserve the axis/reference strokes.
    const drawnPaths = (selector: string) =>
      [...container.querySelectorAll(selector)].filter((path) => path.getAttribute("d"));
    expect(drawnPaths('path[stroke-width="2"][stroke-dasharray="5,3"]')).toHaveLength(3);
    expect(drawnPaths('path[stroke-width="1.1"]')).toHaveLength(6);
    expect(drawnPaths('path[stroke-width="0.9"][stroke-dasharray="1,3"]')).toHaveLength(6);
    expect(drawnPaths('path[stroke-width="0.9"][stroke-dasharray="5,3,1,3"]')).toHaveLength(6);
    expect(screen.getByTestId("mtf-nyquist").textContent).toBe("Nyquist, 5 µm pixels: 100 lp/mm");

    rerender(<MtfChart {...props} frequencyField={0.25} />);
    expect(screen.getAllByTestId("mtf-frequency-markers")).toHaveLength(1);
    expect(screen.getByTestId("mtf-frequency-markers").getAttribute("data-field")).toBe("25 %");
    expect(screen.getByText("25 % · 5.0 mm (circle markers)")).toBeTruthy();
  });

  it("uses lighter dotted bridges only across pending fields for every curve pair", () => {
    const result = syntheticResult();
    const pending: MtfResult = {
      ...result,
      fields: result.fields.map((field, i) => (i === 1 || i === 2 ? { ...field, status: "pending" } : field)),
    };
    const props = { view: "field" as const, frequencies: [10] as const, t: mockTheme, diffractionLimit: true };
    const { container, rerender } = render(<MtfChart {...props} result={pending} comparison={pending} />);
    const bridges = screen.getAllByTestId("mtf-provisional");
    expect(bridges).toHaveLength(4);
    for (const bridge of bridges) {
      expect(Number(bridge.getAttribute("opacity"))).toBeLessThan(1);
      expect(bridge.querySelectorAll("path")).toHaveLength(2);
      for (const path of bridge.querySelectorAll("path")) {
        expect(path.getAttribute("stroke-dasharray")).toBe("1,3");
        expect(path.getAttribute("d")).toMatch(/^M40\.0,[\d.]+ L272\.5,[\d.]+$/);
      }
    }
    const solid = container.querySelector('path[stroke-width="2"]:not([stroke-dasharray])')!;
    expect(solid.getAttribute("d")).toBe("M40.0,35.3 M272.5,64.3 L350.0,73.9");
    expect(screen.getByText("Lighter dotted spans bridge fields still calculating.")).toBeTruthy();

    // Overlay-only progress also needs the disclosure after the main aperture finishes.
    rerender(<MtfChart {...props} result={result} comparison={pending} />);
    expect(screen.getAllByTestId("mtf-provisional")).toHaveLength(2);
    expect(screen.getByText("Lighter dotted spans bridge fields still calculating.")).toBeTruthy();
    rerender(<MtfChart {...props} result={result} comparison={result} />);
    expect(screen.queryByTestId("mtf-provisional")).toBeNull();
    expect(screen.queryByText("Lighter dotted spans bridge fields still calculating.")).toBeNull();
  });

  it.each(["unavailable", "unconverged"] as const)("keeps %s gaps even beside pending fields", (status) => {
    const result = syntheticResult();
    result.fields[1].status = "pending";
    result.fields[2].status = status;
    result.fields[3].status = "pending";
    const { container } = render(
      <MtfChart result={result} comparison={result} view="field" frequencies={[10]} t={mockTheme} diffractionLimit />,
    );
    expect(screen.queryByTestId("mtf-provisional")).toBeNull();
    for (const path of container.querySelectorAll('svg path[fill="none"]')) {
      expect(path.getAttribute("d")).not.toContain("L");
    }
  });

  it("keeps pending-field and exact-value readouts available to the keyboard", () => {
    const result = syntheticResult();
    result.fields[1].status = "pending";
    const { container } = render(<MtfChart result={result} view="field" frequencies={[10]} t={mockTheme} />);
    const chart = screen.getByRole("group", { name: /MTF chart values/ });
    const live = container.querySelector('[aria-live="polite"]')!;
    expect(chart.tabIndex).toBe(0);
    fireEvent.keyDown(chart, { key: "Home" });
    expect(live.textContent).toBe("0.00 mm — 10 lp/mm S 0.900 T 0.800");
    fireEvent.keyDown(chart, { key: "ArrowRight" });
    expect(live.textContent).toBe("5.00 mm: still calculating");
    expect(screen.getByTestId("mtf-crosshair").querySelector("line")!.getAttribute("x1")).toBe("117.5");
    fireEvent.keyDown(chart, { key: "End" });
    expect(live.textContent).toBe("20.00 mm — 10 lp/mm S 0.700 T 0.600");
    fireEvent.keyDown(chart, { key: "Escape" });
    expect(live.textContent).toBe("");
    expect(screen.queryByTestId("mtf-crosshair")).toBeNull();
  });

  it("adds active-field stability only in Advanced without disclosing withheld values", () => {
    const result = syntheticResult();
    result.fields[1].status = "unconverged";
    result.fields[1].convergedThroughLpMm = 30;
    const comparison = syntheticResult();
    comparison.fields[0].sagittal[1] = 0.95;
    const props = {
      result,
      comparison,
      comparisonLabel: "f/8",
      view: "field" as const,
      frequencies: [10] as const,
      t: mockTheme,
    };
    const { container, rerender } = render(<MtfChart {...props} />);
    const chart = screen.getByRole("group", { name: /MTF chart values/ });
    const live = container.querySelector('[aria-live="polite"]')!;
    fireEvent.keyDown(chart, { key: "Home" });
    const comparisonReadout = " · f/8 at 0.00 mm: 10 lp/mm S 0.950 T 0.800";
    expect(live.textContent).toBe(`0.00 mm — 10 lp/mm S 0.900 T 0.800${comparisonReadout}`);
    rerender(<MtfChart {...props} advanced />);
    expect(live.textContent).toBe(
      `0.00 mm (converged; stable through: 100 lp/mm) — 10 lp/mm S 0.900 T 0.800${comparisonReadout}`,
    );
    fireEvent.keyDown(chart, { key: "ArrowRight" });
    expect(live.textContent).toBe(
      "5.00 mm (unconverged; stable through: 30 lp/mm) — 10 lp/mm — · f/8 at 5.00 mm: 10 lp/mm S 0.850 T 0.750",
    );
    rerender(<MtfChart {...props} advanced={false} />);
    expect(live.textContent).toBe("5.00 mm (unconverged) — 10 lp/mm — · f/8 at 5.00 mm: 10 lp/mm S 0.850 T 0.750");
  });

  it.each(["pending", "unavailable"] as const)("includes absent stability for an Advanced %s field", (status) => {
    const result = syntheticResult();
    result.fields[0] = {
      ...result.fields[0],
      status,
      convergedThroughLpMm: null,
      message: [{ code: "too-little-pupil" }],
    };
    const { container } = render(<MtfChart result={result} view="field" frequencies={[10]} t={mockTheme} advanced />);
    fireEvent.keyDown(screen.getByRole("group", { name: /MTF chart values/ }), { key: "Home" });
    expect(container.querySelector('[aria-live="polite"]')!.textContent).toBe(
      `0.00 mm (${status}; stable through: Not established): ${status === "pending" ? "still calculating" : "Too little pupil remains to estimate MTF."}`,
    );
  });

  it("uses each frequency-view field's status rather than the crosshair's frequency index", () => {
    const result = syntheticResult();
    result.fields[2].status = "unconverged";
    result.fields[2].convergedThroughLpMm = 30;
    const { container } = render(
      <MtfChart result={result} view="frequency" frequencies={[10]} t={mockTheme} advanced diagnostic />,
    );
    const chart = screen.getByRole("group", { name: /MTF chart values/ });
    fireEvent.keyDown(chart, { key: "End" });
    expect(container.querySelector('[aria-live="polite"]')!.textContent).toBe(
      "100 lp/mm — diagnostic estimates — Center · 0.0 mm (converged; stable through: 100 lp/mm) S 0.100 T 0.050 · 50 % · 10.0 mm (unconverged; stable through: 30 lp/mm) S 0.100 T 0.050 · Edge · 20.0 mm (converged; stable through: 100 lp/mm) S 0.100 T 0.050",
    );
  });

  it("mirrors pointer-selected field stability in the polite readout", () => {
    const result = syntheticResult();
    result.fields[1].status = "unconverged";
    result.fields[1].convergedThroughLpMm = 30;
    const { container } = render(<MtfChart result={result} view="field" frequencies={[10]} t={mockTheme} advanced />);
    const chart = screen.getByRole("group", { name: /MTF chart values/ });
    const svg = chart.querySelector("svg")!;
    vi.spyOn(svg, "getBoundingClientRect").mockReturnValue({ left: 0, width: 380 } as DOMRect);
    // MouseEvent supplies coordinates in environments without a native PointerEvent constructor.
    fireEvent(chart, new MouseEvent("pointermove", { bubbles: true, clientX: 40 }));
    const live = container.querySelector('[aria-live="polite"]')!;
    expect(live.textContent).toBe("0.00 mm (converged; stable through: 100 lp/mm) — 10 lp/mm S 0.900 T 0.800");
    fireEvent(chart, new MouseEvent("pointermove", { bubbles: true, clientX: 118 }));
    expect(live.textContent).toBe("5.00 mm (unconverged; stable through: 30 lp/mm) — 10 lp/mm —");
  });

  it("preserves completed image-height path data, including comparison and pupil limits", () => {
    const result = syntheticResult();
    const { container } = render(
      <MtfChart result={result} comparison={result} view="field" frequencies={[10]} t={mockTheme} diffractionLimit />,
    );
    // Fixed SVG coordinates also guard comparison widths and pupil-limit dash patterns.
    expect(
      [...container.querySelectorAll('svg path[fill="none"]')].map((path) => ({
        d: path.getAttribute("d"),
        width: path.getAttribute("stroke-width"),
        dash: path.getAttribute("stroke-dasharray"),
      })),
    ).toMatchInlineSnapshot(`
      [
        {
          "d": "M40.0,25.7 L117.5,25.7 L195.0,25.7 L272.5,25.7 L350.0,25.7",
          "dash": "1,3",
          "width": "0.9",
        },
        {
          "d": "M40.0,27.6 L117.5,27.6 L195.0,27.6 L272.5,27.6 L350.0,27.6",
          "dash": "5,3,1,3",
          "width": "0.9",
        },
        {
          "d": "",
          "dash": "1,3",
          "width": "0.9",
        },
        {
          "d": "",
          "dash": "5,3,1,3",
          "width": "0.9",
        },
        {
          "d": "M40.0,25.7 L117.5,25.7 L195.0,25.7 L272.5,25.7 L350.0,25.7",
          "dash": "1,3",
          "width": "0.9",
        },
        {
          "d": "M40.0,27.6 L117.5,27.6 L195.0,27.6 L272.5,27.6 L350.0,27.6",
          "dash": "5,3,1,3",
          "width": "0.9",
        },
        {
          "d": "",
          "dash": "1,3",
          "width": "0.9",
        },
        {
          "d": "",
          "dash": "5,3,1,3",
          "width": "0.9",
        },
        {
          "d": "M40.0,35.3 L117.5,45.0 L195.0,54.6 L272.5,64.3 L350.0,73.9",
          "dash": null,
          "width": "1.1",
        },
        {
          "d": "M40.0,54.6 L117.5,64.3 L195.0,73.9 L272.5,83.5 L350.0,93.2",
          "dash": "5,3",
          "width": "1.1",
        },
        {
          "d": "M40.0,35.3 L117.5,45.0 L195.0,54.6 L272.5,64.3 L350.0,73.9",
          "dash": null,
          "width": "2",
        },
        {
          "d": "M40.0,54.6 L117.5,64.3 L195.0,73.9 L272.5,83.5 L350.0,93.2",
          "dash": "5,3",
          "width": "2",
        },
      ]
    `);
  });
});

describe("MTF aperture chart", () => {
  it("uses log2 aperture ticks, field shapes, exact readouts and gaps for partial results", () => {
    const result = syntheticResult();
    const samples: MtfSweepSample[] = [
      { fNumber: 2, result },
      { fNumber: 2.8, result: null },
      { fNumber: 4, result },
    ];
    const props = {
      result,
      view: "aperture" as const,
      sweepSamples: samples,
      sweepFields: [0, 0.5, 1],
      frequencies: [10] as const,
      t: mockTheme,
      advanced: true,
      diffractionLimit: true,
      sweepCaption: "Holds the charted aperture's image plane.",
    };
    const { container, rerender } = render(<MtfChart {...props} />);
    expect(screen.getByRole("figure", { name: "Simulated MTF versus aperture" })).toBeTruthy();
    expect(screen.getByText("f-number")).toBeTruthy();
    const tickX = (label: string) =>
      Number([...container.querySelectorAll("svg text")].find((text) => text.textContent === label)!.getAttribute("x"));
    expect(tickX("2.0")).toBe(40);
    expect(tickX("4.0")).toBe(350);
    expect(tickX("2.8")).toBeCloseTo(40 + 310 * Math.log2(1.4), 10);
    expect(screen.queryByTestId("mtf-provisional")).toBeNull();
    const paths = [...container.querySelectorAll('path[stroke-width="2"]')];
    expect(paths).toHaveLength(6);
    expect(paths.every((path) => !(path.getAttribute("d") ?? "").includes("L"))).toBe(true);
    const markers = screen.getAllByTestId("mtf-aperture-markers");
    expect(markers).toHaveLength(3);
    expect(markers[0].querySelectorAll("circle")).toHaveLength(4);
    expect(markers[1].querySelectorAll("rect")).toHaveLength(4);
    expect(markers[2].querySelectorAll("path")).toHaveLength(4);
    const chart = screen.getByRole("group", { name: /MTF chart values/ });
    fireEvent.keyDown(chart, { key: "Home" });
    const live = () => container.querySelector('[aria-live="polite"]')!.textContent!;
    expect(live()).toContain("f/2.0 — 10 lp/mm · Center (converged; stable through: 100 lp/mm) S 0.900 T 0.800");
    expect(live()).toContain("Diffraction limit");
    fireEvent.keyDown(chart, { key: "ArrowRight" });
    expect(live()).toContain("f/2.8 — 10 lp/mm · Center —");
    rerender(<MtfChart {...props} sweepSamples={samples.map((sample) => ({ ...sample, result }))} />);
    expect(
      [...container.querySelectorAll('path[stroke-width="2"]')].every((path) =>
        (path.getAttribute("d") ?? "").includes("L"),
      ),
    ).toBe(true);
    expect(live()).toContain("f/2.8 — 10 lp/mm · Center (converged");
    fireEvent.keyDown(chart, { key: "End" });
    expect(live()).toContain("f/4.0 —");
    fireEvent.keyDown(chart, { key: "Escape" });
    expect(live()).toBe("");
    vi.spyOn(container.querySelector("figure svg")!, "getBoundingClientRect").mockReturnValue({
      left: 0,
      width: 380,
    } as DOMRect);
    fireEvent(chart, new MouseEvent("pointermove", { bubbles: true, clientX: 195 }));
    expect(live()).toContain("f/2.8 —");
    vi.restoreAllMocks();
  });

  it("keeps one computed aperture and its diffraction reference visible without line segments", () => {
    const result = syntheticResult();
    render(
      <MtfChart
        result={result}
        view="aperture"
        sweepSamples={[{ fNumber: 16, result }]}
        sweepFields={[0]}
        frequencies={[10]}
        t={mockTheme}
        diffractionLimit
      />,
    );
    expect(screen.getByTestId("mtf-aperture-markers").querySelectorAll("circle")).toHaveLength(2);
    const reference = screen.getByTestId("mtf-aperture-limit-markers");
    expect(reference.querySelectorAll('circle[fill="none"]')).toHaveLength(2);
    expect(reference.querySelector("circle")!.getAttribute("stroke-width")).toBe("0.9");
  });

  it("withholds unstable and unavailable points and their limits consistently in chart, table and clipboard", async () => {
    const result = syntheticResult();
    result.fields[0].status = "unconverged";
    result.fields[2].convergedThroughLpMm = 10;
    result.fields[4].status = "unavailable";
    const samples = [
      { fNumber: 4, result },
      { fNumber: 5.6, result: null },
    ];
    const props = {
      result,
      view: "aperture" as const,
      sweepSamples: samples,
      sweepFields: [0, 0.5, 1],
      frequencies: [10, 30] as const,
      t: mockTheme,
      diffractionLimit: true,
      advanced: true,
    };
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } });
    const contents = (diagnostic: boolean) => (
      <>
        <MtfChart {...props} diagnostic={diagnostic} />
        <MtfActions {...props} diagnostic={diagnostic} />
        <MtfFieldSummary {...props} diagnostic={diagnostic} />
      </>
    );
    const { container, rerender } = render(contents(false));
    expect(
      screen.getByText(
        "1 converged · 3 unconverged · 2 unavailable · 6 pending points (one sagittal/tangential pair each)",
      ),
    ).toBeTruthy();
    const table = screen.getByRole("table", { name: /MTF by aperture/ });
    expect(within(table).getAllByRole("row")).toHaveLength(3);
    const row = within(screen.getByRole("rowheader", { name: "f/4" }).closest("tr")!);
    expect(row.getAllByRole("cell").map((cell) => cell.textContent)).toEqual([
      "—",
      "—; unconverged; 100 lp/mm; limit —",
      "—; unconverged; 100 lp/mm; limit —",
      "0.800 / 0.700; converged; 10 lp/mm; limit 0.950 / 0.940",
      "—; unconverged; 10 lp/mm; limit —",
      "—; unavailable; 100 lp/mm; limit —",
      "—; unavailable; 100 lp/mm; limit —",
    ]);
    fireEvent.click(screen.getByRole("button", { name: "Copy CSV" }));
    await vi.waitFor(() => expect(writeText).toHaveBeenCalledTimes(1));
    const normal = parseCsv(writeText.mock.calls[0][0]);
    expect(normal[1].slice(4, 6)).toEqual(["", ""]);
    expect(normal[3].slice(4, 6)).toEqual(["0.8000", "0.7000"]);
    expect(normal[4].slice(4, 6)).toEqual(["", ""]);
    rerender(contents(true));
    fireEvent.keyDown(screen.getByRole("group", { name: /MTF chart values/ }), { key: "Home" });
    expect(container.querySelector('[aria-live="polite"]')!.textContent).toContain(
      "Center (unconverged; stable through: 100 lp/mm) S 0.900 T 0.800",
    );
    fireEvent.click(screen.getByRole("button", { name: "Copy CSV" }));
    await vi.waitFor(() => expect(writeText).toHaveBeenCalledTimes(2));
    const diagnostic = parseCsv(writeText.mock.calls[1][0]);
    expect(diagnostic[1].slice(4, 6)).toEqual(["0.9000", "0.8000"]);
    expect(diagnostic[4].slice(4, 6)).toEqual(["0.6000", "0.5000"]);
    expect(diagnostic[5].slice(4, 6)).toEqual(["", ""]);
    vi.unstubAllGlobals();
  });
});

describe("MTF zoom chart", () => {
  it("uses station focal lengths on a log axis, marks only a matching slider position and reads each station's edge", () => {
    const result = syntheticResult();
    const short = {
      ...result,
      geometry: { ...result.geometry!, referenceHeightMm: 10, modeledEdgeHeightMm: 9.6063 },
      fields: result.fields
        .filter((field) => [0, 0.5, 0.75].includes(field.fieldFraction))
        .map((field) => ({
          ...field,
          fieldFraction: field.fieldFraction === 0.75 ? 0.9 : field.fieldFraction,
          imageHeightMm: field.fieldFraction === 0.75 ? 9 : field.fieldFraction * 10,
          targetImageHeightMm: field.fieldFraction === 0.75 ? 9 : field.fieldFraction * 10,
        })),
    };
    const samples: MtfSweepSample[] = [
      {
        focalLengthMm: 35,
        zoomT: 0,
        fNumber: 4,
        edgeOverview: true,
        edge: { fieldFraction: 0.9, imageHeightMm: 9 },
        result: short,
      },
      { focalLengthMm: 70, zoomT: 0.5, fNumber: 5.6, edgeOverview: true, result: null },
      {
        focalLengthMm: 140,
        zoomT: 1,
        fNumber: 8,
        edgeOverview: true,
        edge: { fieldFraction: 1, imageHeightMm: 20 },
        result,
      },
    ];
    const props = {
      result,
      view: "zoom" as const,
      sweepSamples: samples,
      sweepFields: [0, 0.5, 1],
      frequencies: [10] as const,
      t: mockTheme,
      advanced: true,
      diffractionLimit: true,
      comparison: result,
    };
    const { container, rerender } = render(<MtfChart {...props} currentZoomT={0.5} />);
    expect(screen.getByRole("figure", { name: "Simulated MTF versus focal length" })).toBeTruthy();
    expect(screen.getByText("Focal length (mm)")).toBeTruthy();
    const tickX = (label: string) =>
      Number([...container.querySelectorAll("svg text")].find((node) => node.textContent === label)!.getAttribute("x"));
    expect([tickX("35"), tickX("70"), tickX("140")]).toEqual([40, 195, 350]);
    expect(screen.getByTestId("mtf-current-zoom").textContent).toBe("Current zoom: 70 mm");
    expect(screen.queryByText(/thin lines/)).toBeNull();
    expect(screen.queryByTestId("mtf-provisional")).toBeNull();
    expect(screen.getAllByTestId("mtf-zoom-markers")).toHaveLength(3);
    const paths = [...container.querySelectorAll('path[stroke-width="2"]')];
    expect(paths).toHaveLength(6);
    expect(paths.every((path) => !path.getAttribute("d")!.includes("L"))).toBe(true);
    fireEvent.keyDown(screen.getByRole("group", { name: /MTF chart values/ }), { key: "Home" });
    const live = () => container.querySelector('[aria-live="polite"]')!.textContent;
    expect(live()).toContain("35 mm — 10 lp/mm · Center");
    expect(live()).toContain(
      "Edge (each station) (90 % · 9.000 mm) (converged; stable through: 100 lp/mm) S 0.750 T 0.650",
    );
    expect(live()).toContain("Diffraction limit");
    rerender(<MtfChart {...props} currentZoomT={0.4} />);
    expect(screen.queryByTestId("mtf-current-zoom")).toBeNull();
    fireEvent.keyDown(screen.getByRole("group", { name: /MTF chart values/ }), { key: "End" });
    expect(live()).toContain("140 mm —");
    expect(live()).toContain("S 0.700 T 0.600");
    render(<MtfFieldSummary {...props} />);
    expect(screen.getByRole("table").textContent).toContain("Edge: 90 % · 9.000 mm; 0.750 / 0.650");
    expect(parseCsv(mtfSweepCsv(props))[3].slice(3, 8)).toEqual(["90", "10", "9", "0.7500", "0.6500"]);
  });

  it("shares zoom withholding and station-specific field heights across the table and both CSV scopes", () => {
    const result = syntheticResult();
    result.fields[0].status = "unconverged";
    result.fields[2].status = "unavailable";
    result.fields[2].reason = "outside-modeled-field";
    const short = { ...result, fields: result.fields.filter((field) => [0, 0.5, 0.75].includes(field.fieldFraction)) };
    const samples = [
      {
        focalLengthMm: 35,
        zoomT: 0,
        fNumber: 4,
        edgeOverview: true,
        edge: { fieldFraction: 0.75, imageHeightMm: 15 },
        result: short,
      },
      {
        focalLengthMm: 140,
        zoomT: 1,
        fNumber: 8,
        edgeOverview: true,
        edge: { fieldFraction: 1, imageHeightMm: 20 },
        result,
      },
    ];
    const options = {
      view: "zoom" as const,
      sweepSamples: samples,
      sweepFields: [0, 0.5, 1],
      frequencies: [10] as const,
      result,
      context: { lens_key: "control", view: "zoom" },
      diffractionLimit: true,
    };
    render(<MtfFieldSummary {...options} t={mockTheme} advanced />);
    expect(screen.getByRole("table", { name: /MTF by focal length/ }).textContent).toContain("35 mm · f/4");
    const csv = parseCsv(mtfSweepCsv(options));
    expect(csv[0].slice(0, 4)).toEqual(["Focal length (mm)", "Zoom position", "f-number", "Field (%)"]);
    expect(csv[1].slice(6, 8)).toEqual(["", ""]);
    expect(csv[2].slice(6, 8)).toEqual(["", ""]);
    expect(csv[3].slice(3, 8)).toEqual(["75", "10", "15", "0.7500", "0.6500"]);
    expect(csv[6].slice(3, 6)).toEqual(["100", "10", "20"]);
    expect(mtfViewCsv(options)).toContain("# view: zoom");
    expect(
      mtfAllSamplesCsv(options)
        .split("\n")
        .filter((line) => /^35,/.test(line)),
    ).toHaveLength(15);
    const diagnostic = parseCsv(mtfSweepCsv({ ...options, diagnostic: true }));
    expect(diagnostic[1].slice(6, 8)).toEqual(["0.9000", "0.8000"]);
    expect(diagnostic[2].slice(6, 8)).toEqual(["", ""]);
  });
});

it("reports an exhausted zoom edge as unavailable rather than pending", () => {
  const result = syntheticResult();
  result.fields = result.fields
    .filter((field) => field.fieldFraction === 0 || field.fieldFraction === 0.5)
    .map((field) => ({ ...field, status: "unavailable", sagittal: [], tangential: [] }));
  expect(
    mtfSweepPointStatus(
      { focalLengthMm: 50, fNumber: 4, edgeOverview: true, edge: { fieldFraction: 1, imageHeightMm: 20 }, result },
      1,
      10,
    ),
  ).toBe("unavailable");
});

it("uses the explicit center fallback for the edge in chart readouts, table and both CSV scopes", () => {
  const result = syntheticResult();
  result.fields = result.fields.filter((field) => field.fieldFraction === 0 || field.fieldFraction === 0.5);
  result.fields[1] = {
    ...result.fields[1],
    status: "unavailable",
    reason: "outside-modeled-field",
    sagittal: [],
    tangential: [],
  };
  const sample: MtfSweepSample = {
    focalLengthMm: 20,
    fNumber: 4,
    edgeOverview: true,
    edge: { fieldFraction: 0, imageHeightMm: 0 },
    result,
  };
  const props = {
    result,
    view: "zoom" as const,
    sweepSamples: [sample],
    sweepFields: [0, 0.5, 1],
    frequencies: [10] as const,
    t: mockTheme,
    advanced: true,
  };
  const { container } = render(
    <>
      <MtfChart {...props} />
      <MtfFieldSummary {...props} />
    </>,
  );
  fireEvent.keyDown(screen.getByRole("group", { name: /MTF chart values/ }), { key: "Home" });
  expect(container.querySelector('[aria-live="polite"]')!.textContent).toContain(
    "Edge (each station) (0 % · 0.000 mm)",
  );
  expect(screen.getByRole("table").textContent).toContain("Edge: 0 % · 0.000 mm; 0.900 / 0.800");
  for (const csv of [
    mtfSweepCsv(props),
    mtfViewCsv({ ...props, context: {} }),
    mtfAllSamplesCsv({ ...props, context: {} }),
  ]) {
    const rows = parseCsv(csv).filter((row) => !row[0].startsWith("# "));
    expect(rows.some((row) => row.slice(3, 8).join(",") === "0,10,0,0.9000,0.8000")).toBe(true);
    expect(rows.filter((row) => row[4] === "10" && row[6] === "0.9000")).toHaveLength(2);
  }
});

it("labels no-format fractions by each station's modeled field and shows the selected physical height", () => {
  const result = syntheticResult();
  const props = {
    result,
    view: "zoom" as const,
    sweepSamples: [{ focalLengthMm: 20, fNumber: 4, result, stationFieldReference: true }],
    sweepFields: [0.5],
    frequencies: [10] as const,
    t: mockTheme,
  };
  const { container } = render(<MtfChart {...props} />);
  expect(screen.getByText(/10 lp\/mm · 50 % of each station's modeled field/)).toBeTruthy();
  fireEvent.keyDown(screen.getByRole("group", { name: /MTF chart values/ }), { key: "Home" });
  expect(container.querySelector('[aria-live="polite"]')!.textContent).toContain("(50 % · 10.000 mm)");
});

describe("MTF charts side by side", () => {
  const crosshairX = () => screen.queryByTestId("mtf-crosshair")?.querySelector("line")?.getAttribute("x1") ?? null;

  it("draws on a shared axis wider than the lens's own range", () => {
    render(
      <MtfChart
        result={syntheticResult()}
        view="field"
        frequencies={[10, 30]}
        t={mockTheme}
        domain={{ min: 0, max: 40 }}
      />,
    );
    const chart = screen.getByRole("group", { name: /MTF chart values/ });
    fireEvent.keyDown(chart, { key: "Home" });
    fireEvent.keyDown(chart, { key: "ArrowRight" });
    // 5 mm of a 40 mm axis; the lens's own 20 mm axis puts it at 117.5.
    expect(crosshairX()).toBe("78.75");
    expect(mtfChartDomain(syntheticResult(), "field")).toEqual({ min: 0, max: 20 });
    expect(mtfChartDomain(syntheticResult(), "frequency")).toEqual({ min: 0, max: 100 });
    expect(mtfChartDomain(syntheticResult(), "aperture")).toBeNull();
  });

  it("reports its own crosshair and follows one reported by the chart beside it", () => {
    const onCrosshairChange = vi.fn();
    const chartFor = (linked: number | null) => (
      <MtfChart
        result={syntheticResult()}
        view="field"
        frequencies={[10, 30]}
        t={mockTheme}
        crosshairX={linked}
        onCrosshairChange={onCrosshairChange}
      />
    );
    const { rerender } = render(chartFor(null));
    const chart = screen.getByRole("group", { name: /MTF chart values/ });
    fireEvent.keyDown(chart, { key: "Home" });
    fireEvent.keyDown(chart, { key: "ArrowRight" });
    fireEvent.keyDown(chart, { key: "Escape" });
    expect(onCrosshairChange.mock.calls).toEqual([[0], [5], [null]]);

    rerender(chartFor(10.4));
    expect(crosshairX()).toBe("195");
    expect(screen.getByText(/^10\.00 mm/).getAttribute("aria-live")).toBe("off");
    // More than half a field step beyond this lens's last sample: nothing to read.
    rerender(chartFor(31));
    expect(crosshairX()).toBeNull();
  });
});

describe("MTF overlay of two lenses", () => {
  /** Lens B: the same fields on an image circle `scale` times as large, with every value lowered by `drop`. */
  function lensB(scale: number, drop: number): MtfResult {
    const result = syntheticResult();
    return {
      ...result,
      fields: result.fields.map((field) => ({
        ...field,
        targetImageHeightMm: field.targetImageHeightMm === null ? null : field.targetImageHeightMm * scale,
        imageHeightMm: field.imageHeightMm === null ? null : field.imageHeightMm * scale,
        sagittal: field.sagittal.map((value) => value - drop),
        tangential: field.tangential.map((value) => value - drop),
      })),
      geometry: { ...result.geometry!, referenceHeightMm: 20 * scale, modeledEdgeHeightMm: 20 * scale },
    };
  }
  const lens = (side: "a" | "b", result: MtfResult): MtfOverlayLens => ({
    side,
    name: `Lens ${side}`,
    result,
    diagnostic: false,
    stale: false,
  });
  const overlay = (scale: number, view: "field" | "frequency" = "field") =>
    buildMtfOverlay(
      [lens("a", syntheticResult()), lens("b", lensB(scale, 0.1))],
      view,
      [10, 30],
      "overview",
      mockTheme,
    );

  it("keeps millimetres for one format and places lenses of different formats by share of image height", () => {
    const same = overlay(1);
    expect(same.unit).toBe("mm");
    expect(same.maxX).toBe(20);
    expect(same.curves.map((curve) => curve.samples)).toEqual([
      [0, 5, 10, 15, 20],
      [0, 5, 10, 15, 20],
    ]);
    expect(same.keys).toEqual([
      { key: "f10", label: "10 lp/mm" },
      { key: "f30", label: "30 lp/mm" },
    ]);
    expect(same.curves.map((curve) => [curve.color, curve.marker])).toEqual([
      [mockTheme.compareSeries[0], "circle"],
      [mockTheme.compareSeries[1], "square"],
    ]);

    const mixed = overlay(0.5);
    expect(mixed.unit).toBe("percent");
    expect(mixed.maxX).toBe(100);
    expect(mixed.curves.map((curve) => curve.samples)).toEqual([
      [0, 25, 50, 75, 100],
      [0, 25, 50, 75, 100],
    ]);
    expect(mixed.curves[1].heightsMm).toEqual([0, 2.5, 5, 7.5, 10]);
    expect(mixed.curves[1].series[0].sagittalPoints.at(-1)).toEqual({ x: 100, y: expect.closeTo(0.6, 9) });

    const frequency = overlay(0.5, "frequency");
    expect(frequency.unit).toBe("lpmm");
    expect(frequency.maxX).toBe(100);
    expect(frequency.keys).toEqual([
      { key: "0", label: "Center" },
      { key: "0.5", label: "50 %" },
      { key: "1", label: "Edge" },
    ]);
  });

  it("keeps the incomplete overview field and the full edge in separate rows", () => {
    const full = syntheticResult();
    const short = {
      ...full,
      fields: full.fields.map((field) =>
        field.fieldFraction === 1
          ? { ...field, status: "unavailable" as const, reason: "outside-modeled-field" as const }
          : field,
      ),
    };
    const lenses = [lens("a", short), lens("b", lensB(1, 0.1))];
    const overview = buildMtfOverlay(lenses, "frequency", [10], "overview", mockTheme);
    expect(overview.keys).toContainEqual({ key: "0.75", label: "75 %" });
    expect(overview.keys).toContainEqual({ key: "1", label: "Edge" });
    for (const key of ["0.75", "1"]) {
      expect(mtfOverlayRows(overview, key).find(({ label }) => label === "10 lp/mm")?.delta).toBeNull();
    }
    const sameField = buildMtfOverlay(lenses, "frequency", [10], 0.75, mockTheme);
    expect(mtfOverlayRows(sameField, "0.75").find(({ label }) => label === "10 lp/mm")?.delta).toEqual({
      sagittal: expect.closeTo(-0.1),
      tangential: expect.closeTo(-0.1),
    });
  });

  it("pairs each field's values and reports lens B minus lens A", () => {
    const rows = mtfOverlayRows(overlay(0.5), "f10");
    expect(rows.map((row) => row.label)).toEqual(["0 %", "25 %", "50 %", "75 %", "100 %"]);
    expect(rows[2].values).toEqual([
      { sagittal: expect.closeTo(0.8, 9), tangential: expect.closeTo(0.7, 9) },
      { sagittal: expect.closeTo(0.7, 9), tangential: expect.closeTo(0.6, 9) },
    ]);
    expect(rows[2].delta).toEqual({ sagittal: expect.closeTo(-0.1, 9), tangential: expect.closeTo(-0.1, 9) });

    const alone = buildMtfOverlay([lens("b", syntheticResult())], "field", [10], "overview", mockTheme);
    expect(mtfOverlayRows(alone, "f10")[0].delta).toBeNull();
  });

  it("draws every series for both lenses and reads both at one crosshair", () => {
    const model = buildMtfOverlay(
      [lens("a", syntheticResult()), lens("b", lensB(1, 0.1))],
      "field",
      [10, 30, 50],
      "overview",
      mockTheme,
    );
    const { container } = render(
      <>
        <MtfComparisonChart model={model} t={mockTheme} />
        <MtfComparisonTable model={model} t={mockTheme} />
      </>,
    );
    // Two series share a plot; the third gets its own, and each is drawn once per lens.
    const plots = screen.getAllByRole("group", { name: /^MTF values for / });
    expect(plots.map((plot) => plot.getAttribute("aria-label"))).toEqual([
      expect.stringContaining("10 lp/mm and 30 lp/mm"),
      expect.stringContaining("50 lp/mm"),
    ]);
    const curves = [...container.querySelectorAll('[data-testid="mtf-overlay-curve"]')];
    expect(curves.map((curve) => `${curve.getAttribute("data-series")}/${curve.getAttribute("data-lens")}`)).toEqual([
      "f10/a",
      "f10/b",
      "f30/a",
      "f30/b",
      "f50/a",
      "f50/b",
    ]);
    expect(curves[0].querySelector("path")!.getAttribute("stroke")).toBe(mockTheme.compareSeries[0]);
    expect(curves[1].querySelector("path")!.getAttribute("stroke")).toBe(mockTheme.compareSeries[1]);
    expect(within(plots[0]).getByText("10 A")).toBeTruthy();
    expect(within(plots[0]).getByText("30 B")).toBeTruthy();

    fireEvent.keyDown(plots[0], { key: "Home" });
    fireEvent.keyDown(plots[0], { key: "ArrowRight" });
    // The crosshair set in one plot runs through the other.
    expect(screen.getAllByTestId("mtf-overlay-crosshair")).toHaveLength(2);
    expect(container.querySelector('[aria-live="polite"]')!.textContent).toBe(
      "5.00 mm — A: 10 lp/mm S 0.850 T 0.750 · 30 lp/mm S 0.650 T 0.550 · 50 lp/mm S 0.450 T 0.350 | " +
        "B: 10 lp/mm S 0.750 T 0.650 · 30 lp/mm S 0.550 T 0.450 · 50 lp/mm S 0.350 T 0.250",
    );
    fireEvent.keyDown(plots[0], { key: "Escape" });
    expect(screen.queryByTestId("mtf-overlay-crosshair")).toBeNull();

    const table = screen.getByRole("table", { name: "10 lp/mm, both lenses" });
    expect([...table.querySelectorAll("thead th")].map((cell) => cell.textContent)).toEqual([
      "Field",
      "A S",
      "B S",
      "Δ S",
      "A T",
      "B T",
      "Δ T",
    ]);
    expect([...table.querySelectorAll("tbody tr")[1].children].map((cell) => cell.textContent)).toEqual([
      "25 %",
      "0.850",
      "0.750",
      "−0.100",
      "0.750",
      "0.650",
      "−0.100",
    ]);
  });
});
