// @vitest-environment jsdom
/** The sensor-glass control: what it offers, what it says about the glass on screen, and the way back to the source. */
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import SensorStackControl from "../../../../src/components/controls/SensorStackControl.js";
import { ingestLens } from "../../../../src/optics/buildLens.js";
import type { LensDataV2Input } from "../../../../src/types/lensDataV2.js";
import type { SensorStackPolicyData } from "../../../../src/types/sensorStack.js";
import { resolveSensorStack, sensorStackOptions } from "../../../../src/utils/catalog/sensorStackCatalog.js";
import themes from "../../../../src/utils/theme/themes.js";

afterEach(cleanup);

/** An APS-C prime sold for two mounts, one with a verified default and one without. */
function lens(policy: Partial<SensorStackPolicyData> = {}) {
  return ingestLens({
    schema: 2,
    key: "test-stack-control-lens",
    name: "Test lens",
    catalog: { lensMounts: ["canon-rf", "sony-fe"], imageFormat: "aps-c" },
    elements: [{ id: 1, name: "L1", label: "Element 1", type: "Biconvex Positive", nd: 1.5168, vd: 64.17 }],
    surfaces: [
      { label: "STO", R: "flat", d: 1 },
      { label: "1", R: 25, d: 3, sd: 6, medium: 1 },
      { label: "2", R: -25, d: 23, sd: 6 },
    ],
    focus: { closeFocusM: 0.6 },
    aperture: { nominalFNumber: 4, fStops: [4, 5.6, 8] },
    sensorStack: { source: "air", note: "Synthetic", ...policy },
    layout: { yScFill: 0.55 },
  } satisfies LensDataV2Input).prescription;
}

function open(token: string | null, data = lens()) {
  const mounts = data.catalog.lensMounts!;
  const { lens: system, resolution } = resolveSensorStack(data, mounts, token);
  const onChange = vi.fn();
  render(
    <SensorStackControl
      theme={themes.dark}
      isWide
      ariaLabel="Sensor glass"
      onChange={onChange}
      state={{
        token,
        options: sensorStackOptions(data, mounts),
        resolution,
        plates: system.rearPlates ?? [],
        policy: data.sensorStack ?? null,
      }}
    />,
  );
  const trigger = screen.getByRole("button", { name: /^Sensor glass\./ });
  fireEvent.click(trigger);
  return { onChange, trigger, panel: within(screen.getByRole("dialog")) };
}

describe("SensorStackControl", () => {
  it("starts at the source prescription and asks for a mount before simulating anything", () => {
    const source = open(null);
    expect(source.trigger.textContent).toBe("SENSOR: NO GLASS");
    expect(source.panel.queryByLabelText("Lens mount")).toBeNull();
    fireEvent.click(source.panel.getByRole("button", { name: "Camera simulation" }));
    expect(source.onChange).toHaveBeenCalledWith("auto.auto");
  });

  it("offers every mount without picking one, and drops the glass of the mount before", () => {
    const { onChange, trigger, panel } = open("auto.auto");
    expect(trigger.textContent).toBe("SENSOR: CHOOSE");
    const mount = panel.getByRole("button", { name: "Lens mount" });
    expect(mount.textContent).toBe("Choose a mount");
    fireEvent.click(mount);
    expect(screen.getAllByRole("option").slice(1)).toHaveLength(2);
    fireEvent.mouseDown(screen.getByRole("option", { name: "Sony E" }));
    expect(onChange).toHaveBeenCalledWith("sony-fe.auto");
    expect(screen.queryByRole("listbox")).toBeNull();
    expect(screen.getByRole("dialog")).toBeTruthy();
    expect(document.activeElement).toBe(mount);
  });

  it("dismisses the inner picker first and supports filtering and selecting an adapted camera", () => {
    const data = lens();
    const { onChange, panel, trigger } = open("nikon-f.auto", {
      ...data,
      catalog: { ...data.catalog, lensMounts: ["nikon-f"] },
    });
    const picker = panel.getByRole("button", { name: "Sensor glass" });
    fireEvent.keyDown(picker, { key: "ArrowDown" });
    fireEvent.keyDown(screen.getByRole("listbox"), { key: "Escape" });
    expect(screen.queryByRole("listbox")).toBeNull();
    expect(document.activeElement).toBe(picker);
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.click(picker);
    const filter = screen.getByRole("combobox", { name: "Filter sensor glass" });
    fireEvent.mouseDown(filter);
    fireEvent.change(filter, { target: { value: "Z6" } });
    expect(screen.getByRole("option").textContent).toContain("Adapted to Nikon Z");
    expect(screen.getByRole("option", { name: /Estimate/ })).toBeTruthy();
    fireEvent.keyDown(filter, { key: "Enter" });
    expect(onChange).toHaveBeenCalledWith("nikon-f.nikon-z6-teardown-v1");
    expect(document.activeElement).toBe(picker);
    fireEvent.keyDown(picker, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it.each(["sony-fe", "glass"])("marks estimates in the %s picker and keeps the thickness searchable", (mount) => {
    const { panel } = open(`${mount}.sony-a7r-optical-v1`);
    const picker = panel.getByRole("button", { name: "Sensor glass" });
    expect(within(picker).getByText("Estimate")).toBeTruthy();
    expect(picker.getAttribute("aria-description")).toMatch(/Sony A7R.*mm.*Estimate/);
    fireEvent.click(picker);
    expect(screen.getByRole("option", { selected: true, name: /Sony A7R.*Estimate/ })).toBeTruthy();
    expect(screen.getByRole("option", { name: /^Sony E APS-C design plate/ }).textContent).not.toContain("Estimate");
    const filter = screen.getByRole("combobox", { name: "Filter sensor glass" });
    const thickness = within(picker).getByText(/mm/).textContent!;
    fireEvent.change(filter, { target: { value: `Estimate ${thickness}` } });
    expect(screen.getByRole("option", { selected: true })).toBeTruthy();
    for (const option of screen.getAllByRole("option")) expect(within(option).getByText("Estimate")).toBeTruthy();
  });

  it("marks estimated defaults before the reader chooses an explicit profile", () => {
    const { panel } = open("sony-fe.auto", lens({ profile: "sony-a7r-optical-v1" }));
    const picker = panel.getByRole("button", { name: "Sensor glass" });
    expect(picker.getAttribute("aria-description")).toMatch(/Default: Sony A7R.*Estimate/);
    fireEvent.click(picker);
    expect(screen.getByRole("option", { selected: true, name: /Default: Sony A7R.*Estimate/ })).toBeTruthy();
  });

  it("shows thickness, layers, provenance and focus shift of the simulated glass, with a way back", () => {
    const { onChange, trigger, panel } = open("sony-fe.auto");
    expect(trigger.textContent).toBe("SENSOR: 2.00 mm");
    panel.getByRole("region", { name: "2.00 mm of glass in 1 layer" });
    panel.getByText("Design value from patents");
    panel.getByText(/2\.000 mm, nd 1\.\d{4}, νd \d+\.\d, then/);
    panel.getByText(/It does not say whether the design allows for any/);
    panel.getByText("Assumptions");
    panel.getByText("Sources");
    panel.getByText(/Paraxial focus shifts back by 0\.\d{3} mm relative to the image plane/);
    fireEvent.click(panel.getByRole("button", { name: "Refocus" }));
    expect(onChange).toHaveBeenLastCalledWith("sony-fe.auto.r");
    fireEvent.click(panel.getByRole("button", { name: "Reset to source" }));
    expect(onChange).toHaveBeenLastCalledWith(null);
  });

  it("keeps the source on screen and says so when a choice cannot be honoured", () => {
    const { onChange, trigger, panel } = open("sony-fe.retired-profile-v0");
    expect(trigger.textContent).toBe("SENSOR: SOURCE (!)");
    expect(panel.getByRole("status").textContent).toContain(
      "The chosen sensor glass is no longer available. Showing the source prescription.",
    );
    fireEvent.click(panel.getByRole("button", { name: "Reset to source" }));
    expect(onChange).toHaveBeenCalledWith(null);
  });

  it("lets an air prescription go directly to a glass comparison without assuming a camera", () => {
    const { panel, onChange } = open(null);
    expect(panel.getByRole("button", { name: "No sensor glass" }).getAttribute("aria-pressed")).toBe("true");
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.click(panel.getByRole("button", { name: "Compare glass" }));
    expect(onChange).toHaveBeenCalledWith("glass.auto");
  });

  it("requires an explicit profile for a glass-only comparison and resets to film", () => {
    const film = lens({ source: "none", comparisonAir: true });
    const source = open(null, film);
    expect(source.trigger.textContent).toBe("SENSOR: NO GLASS");
    expect(source.panel.getByRole("button", { name: "No sensor glass" }).getAttribute("aria-pressed")).toBe("true");
    expect(source.onChange).not.toHaveBeenCalled();
    fireEvent.click(source.panel.getByRole("button", { name: "Compare glass" }));
    expect(source.onChange).toHaveBeenCalledWith("glass.auto");
    cleanup();
    const choose = open("glass.auto", film);
    expect(choose.panel.queryByLabelText("Lens mount")).toBeNull();
    fireEvent.click(choose.panel.getByRole("button", { name: "Sensor glass" }));
    fireEvent.mouseDown(screen.getByRole("option", { name: /Nikon Z design plate/ }));
    expect(choose.onChange).toHaveBeenCalledWith("glass.nikon-z-design-v1");
    cleanup();
    const selected = open("glass.nikon-z-design-v1", film);
    expect(selected.trigger.textContent).toContain("1.60 mm");
    fireEvent.click(selected.panel.getByRole("button", { name: "No sensor glass" }));
    expect(selected.onChange).toHaveBeenCalledWith(null);
    fireEvent.click(selected.panel.getByRole("button", { name: "Reset to source" }));
    expect(selected.onChange).toHaveBeenCalledWith(null);
  });

  it("explains a lens that no camera can be simulated behind", () => {
    const { panel } = open(null, lens({ source: "unresolved" }));
    expect((panel.getByRole("button", { name: "Camera simulation" }) as HTMLButtonElement).disabled).toBe(true);
    expect(panel.getByRole("status").textContent).toContain("does not settle what the glass behind this lens is");
  });
});
