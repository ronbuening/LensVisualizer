// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import PrescriptionExportDialog from "../../../../../src/components/display/export/PrescriptionExportDialog.js";
import { packDownload } from "../../../../../src/components/display/export/usePrescriptionExport.js";
import { exportPositions, exportPrescription } from "../../../../../src/optics/prescriptionExport.js";
import type { LensDataV2Input } from "../../../../../src/types/lensDataV2.js";
import { downloadBlob } from "../../../../../src/utils/downloadBlob.js";
import themes from "../../../../../src/utils/theme/themes.js";
import {
  focusingFile,
  runtimeLens,
  singletFile,
  singletWith,
  zoomFile,
} from "../../../optics/export/exportFixtures.js";
import { installMatchMediaMock } from "../../../../testUtils.js";

vi.mock("../../../../../src/utils/downloadBlob.js", () => ({ downloadBlob: vi.fn() }));

const onClose = vi.fn();

async function openDialog(
  file: LensDataV2Input,
  at: { zoomT?: number; focusT?: number; isWide?: boolean; sensorGlassLeftOut?: boolean } = {},
) {
  const { zoomT = 0, focusT = 0, isWide = true, sensorGlassLeftOut } = at;
  const L = runtimeLens(file);
  render(
    <PrescriptionExportDialog
      L={L}
      theme={themes.light}
      isWide={isWide}
      zoomT={zoomT}
      focusT={focusT}
      sensorGlassLeftOut={sensorGlassLeftOut}
      onClose={onClose}
    />,
  );
  await waitFor(() => expect(downloadButton().disabled).toBe(false));
  return L;
}

const downloadButton = () => screen.getByRole<HTMLButtonElement>("button", { name: /^Download/ });
const format = (name: RegExp) => screen.getByRole<HTMLInputElement>("radio", { name });
const positionMenu = () => screen.getByRole<HTMLSelectElement>("combobox", { name: "Position to export" });

describe("PrescriptionExportDialog", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    installMatchMediaMock();
    Object.defineProperty(HTMLElement.prototype, "scrollTo", { configurable: true, value: vi.fn() });
  });
  afterEach(() => cleanup());

  it("offers only published positions and starts at the one nearest the screen", async () => {
    await openDialog(zoomFile(), { zoomT: 0.4, focusT: 0.9 });
    /* The third station is not published, and the second only at infinity. */
    expect([...positionMenu().options].map((option) => option.text)).toEqual([
      "49.2\u00a0mm · ∞",
      "49.2\u00a0mm · 55 cm",
      "60\u00a0mm · ∞",
    ]);
    expect(positionMenu().selectedOptions[0].text).toBe("60\u00a0mm · ∞");
  });

  it("downloads the chosen position as one file", async () => {
    const L = await openDialog(zoomFile());
    fireEvent.change(positionMenu(), { target: { value: "2" } });
    fireEvent.click(format(/^OSLO/));
    fireEvent.click(downloadButton());
    const [blob, fileName] = vi.mocked(downloadBlob).mock.calls[0];
    const expected = exportPrescription(L, exportPositions(L)[2], "oslo");
    expect(expected.ok && fileName === expected.fileName).toBe(true);
    expect(await blob.text()).toBe(expected.ok && expected.text);
  });

  it("downloads every position as one zip, which has no text to copy", async () => {
    await openDialog(zoomFile());
    fireEvent.click(screen.getByRole("radio", { name: /All 3 published positions/ }));
    expect(downloadButton().textContent).toBe("Download .zip");
    expect(screen.queryByRole("button", { name: "Copy text" })).toBeNull();
    fireEvent.click(downloadButton());
    const [blob, fileName] = vi.mocked(downloadBlob).mock.calls[0];
    expect(fileName).toBe("export-singlet-zmx.zip");
    expect(blob.type).toBe("application/zip");
  });

  it("adds the glass catalog to a Zemax download, and to no other", async () => {
    await openDialog(zoomFile());
    fireEvent.click(format(/^OSLO/));
    const catalog = screen.getByRole<HTMLInputElement>("checkbox", { name: /With exact glass/ });
    fireEvent.click(catalog);
    expect(format(/^Zemax/).checked).toBe(true);
    fireEvent.click(downloadButton());
    fireEvent.click(screen.getByRole("radio", { name: /All 3 published positions/ }));
    fireEvent.click(downloadButton());
    fireEvent.click(format(/^OSLO/));
    fireEvent.click(screen.getByRole("radio", { name: "Published position" }));
    fireEvent.click(downloadButton());
    expect(catalog.checked).toBe(true);
    expect(vi.mocked(downloadBlob).mock.calls.map(([, fileName]) => fileName)).toEqual([
      "export-singlet-49.2mm-inf-zmx-with-glass.zip",
      "export-singlet-zmx-with-glass.zip",
      "export-singlet-49.2mm-inf.len",
    ]);
    /* Stored, so the names and text are readable in the archive. */
    const archive = await vi.mocked(downloadBlob).mock.calls[0][0].text();
    for (const part of ["export-singlet-49.2mm-inf.zmx", "export-singlet.agf", "README.txt", "GCAT export-singlet"])
      expect(archive).toContain(part);
  });

  it("offers no glass catalog where Zemax is refused", async () => {
    await openDialog(singletFile({ imageSurface: { R: -80, sd: 10 } }));
    expect(screen.queryByRole("checkbox")).toBeNull();
  });

  it("shows a lone position as text, and the table without a position choice", async () => {
    await openDialog(singletFile());
    expect(screen.getByText("∞ (the only published position)")).toBeTruthy();
    expect(screen.queryByRole("combobox")).toBeNull();
    cleanup();

    await openDialog(zoomFile());
    fireEvent.click(format(/^Table/));
    expect(positionMenu().closest("fieldset")?.disabled).toBe(true);
    fireEvent.click(downloadButton());
    expect(vi.mocked(downloadBlob).mock.calls[0][1]).toBe("export-singlet.csv");
  });

  it("keeps a refused format in the list with its reason and starts on one that works", async () => {
    await openDialog(singletWith({ asphere: { K: 0, A3: 1e-5 } }));
    expect(format(/^CODE V .*odd-order aspheric terms/).disabled).toBe(true);
    expect(format(/^Zemax/).checked).toBe(true);
    cleanup();

    await openDialog(singletFile({ imageSurface: { R: -80, sd: 10 } }));
    expect([/^Zemax/, /^CODE V/, /^OSLO/].map((name) => format(name).disabled)).toEqual([true, true, true]);
    expect(format(/^Table/).checked).toBe(true);
  });

  it("says that the distance is the slider's only where the source gives none", async () => {
    const note = /The source gives no subject distance/;
    await openDialog(focusingFile(), { focusT: 1 });
    expect(screen.getByText(note)).toBeTruthy();
    cleanup();
    await openDialog(focusingFile({ objectDistanceMm: 500, distanceReference: "image-plane" }), { focusT: 1 });
    expect(screen.queryByText(note)).toBeNull();
  });

  it("says when sensor glass the reader added is left out", async () => {
    const note = /The sensor glass you chose is not written/;
    await openDialog(singletFile());
    expect(screen.queryByText(note)).toBeNull();
    cleanup();
    await openDialog(singletFile(), { sensorGlassLeftOut: true });
    expect(screen.getByText(note)).toBeTruthy();
  });

  it("claims no check in any program, and links the license", async () => {
    await openDialog(singletFile());
    for (const program of ["OpticStudio", "CODE V", "OSLO"])
      expect(screen.getByText(new RegExp(`not yet checked in ${program}$`))).toBeTruthy();
    expect(screen.getByRole("link", { name: "CC BY-NC 4.0" }).getAttribute("href")).toBe(
      "https://creativecommons.org/licenses/by-nc/4.0/",
    );
  });

  it("copies the file text and reports a browser that refuses", async () => {
    const writeText = vi.fn().mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error("denied"));
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    await openDialog(singletFile());
    fireEvent.click(screen.getByRole("button", { name: "Copy text" }));
    expect(await screen.findByText("Copied")).toBeTruthy();
    expect(writeText.mock.calls[0][0]).toContain("MODE SEQ");
    fireEvent.click(screen.getByRole("button", { name: "Copy text" }));
    expect(await screen.findByText("Copy unavailable in this browser")).toBeTruthy();
  });

  it("downloads the diagram on screen as a captioned picture, and says so when it is not there", async () => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    /* A zoomed diagram: the picture must keep the window, not the full extent. */
    svg.setAttribute("viewBox", "100 20 540 161");
    svg.innerHTML = '<path id="element-1" d="M0 0L1 1"/>';
    let mounted: SVGSVGElement | null = svg;
    const L = runtimeLens(singletFile());
    render(
      <PrescriptionExportDialog
        L={L}
        theme={themes.light}
        isWide
        zoomT={0}
        focusT={0}
        diagramPicture={{
          find: () => mounted,
          title: "Lens <A> & B",
          lines: ["US 1,234,567, Example 1", "∞ · f/2.8 · EFL 50.0"],
          fileStem: "lens-a",
        }}
        onClose={onClose}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Download .svg" }));
    await waitFor(() => expect(downloadBlob).toHaveBeenCalledTimes(1));
    const [blob, fileName] = vi.mocked(downloadBlob).mock.calls[0];
    expect(fileName).toMatch(/^lens-a-diagram-\d{4}-\d{2}-\d{2}\.svg$/);
    const text = await blob.text();
    expect(text).toContain('viewBox="100 20 540 161"><path id="element-1" d="M0 0L1 1"></path></svg>');
    expect(text).toContain(`fill="${themes.light.bg}"`);
    expect(text).toContain(">Lens &lt;A&gt; &amp; B</text>");
    expect(text).toContain(">∞ · f/2.8 · EFL 50.0</text>");
    expect(text).toContain("Surface &amp; Stop · http://localhost");
    /* The whole picture stays well-formed XML with the caption below the diagram. */
    const parsed = new DOMParser().parseFromString(text, "image/svg+xml");
    expect(parsed.querySelector("parsererror")).toBeNull();
    expect(Number(parsed.documentElement.getAttribute("height"))).toBeGreaterThan((161 / 540) * 1168);

    mounted = null;
    fireEvent.click(screen.getByRole("button", { name: "Download .png" }));
    expect(await screen.findByText(/^The diagram is not on screen\./)).toBeTruthy();
    expect(downloadBlob).toHaveBeenCalledTimes(1);
  });

  it("keeps Escape from reaching what lies behind it", async () => {
    const behind = vi.fn();
    document.addEventListener("keydown", behind);
    await openDialog(singletFile(), { isWide: false });
    fireEvent.keyDown(downloadButton(), { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(behind).not.toHaveBeenCalled();
    document.removeEventListener("keydown", behind);
  });
});

describe("packDownload", () => {
  it("keeps the extension of a lens file by giving it no text type", () => {
    const file = { fileName: "lens-inf.zmx", text: "MODE SEQ", notes: [] };
    expect(packDownload([file], "").blob.type).toBe("application/octet-stream");
    expect(packDownload([{ ...file, fileName: "lens.csv" }], "").blob.type).toBe("text/csv;charset=utf-8");
  });
});
