import { buildLens, ingestLens, rearPlateSurfaceLabels } from "../optics/buildLens.js";
import { prepareFocusDistanceModel, validateCanonicalLens } from "../optics/validation.js";
import type { FocusV2Input, LensDataV2Input } from "../types/lensDataV2.js";
import type { RuntimeLens } from "../types/optics.js";
import { requireUntrustedDraft, parseUntrustedDraft } from "./untrusted.js";

/** A teaching design, not a reconstruction of a production lens. All distances are mm. */
export function createTemplate(): LensDataV2Input {
  return {
    schema: 2,
    key: "my-triplet",
    maker: "Custom",
    name: "CUSTOM experimental triplet",
    subtitle: "Synthetic teaching design; not a production prescription",
    visible: false,
    /* A declared format gives the field-dependent analyses a real image corner instead of the modeled field edge. */
    catalog: { imageFormat: "135-full-frame" },
    elements: [
      { id: 1, name: "L1", label: "Front crown", type: "Biconvex Positive", nd: 1.5168, vd: 64.17, glass: "N-BK7" },
      { id: 2, name: "L2", label: "Negative flint", type: "Biconcave Negative", nd: 1.62004, vd: 36.37, glass: "N-F2" },
      { id: 3, name: "L3", label: "Rear crown", type: "Biconvex Positive", nd: 1.5168, vd: 64.17, glass: "N-BK7" },
    ],
    surfaces: [
      { label: "1", R: 30, d: 4, sd: 11, medium: 1 },
      { label: "2", R: -50, d: 4, sd: 11 },
      { label: "3", R: -35, d: 2, sd: 10, medium: 2 },
      { label: "4", R: 35, d: 3, sd: 10 },
      { label: "STO", R: "flat", d: 3 },
      { label: "5", R: 50, d: 4, sd: 11, medium: 3 },
      { label: "6", R: -30, sd: 11 },
    ],
    focus: { closeFocusM: 1, description: "Illustrative unit focus travel" },
    gaps: { "6": { label: "BF", values: [[40.64077267565658, 43.29]] } },
    aperture: { nominalFNumber: 2.8, fStops: [2.8, 4, 5.6, 8, 11, 16] },
    layout: { yScFill: 0.55 },
  };
}

export function cloneDraft(draft: LensDataV2Input): LensDataV2Input {
  return structuredClone(draft);
}

export type DraftFocusKind = NonNullable<FocusV2Input["range"]>["kind"] | "infinity";

/**
 * Fixed keeps the close row from Infinity or the authored row nearest the preview from Finite,
 * and uses its modeled real object-to-image distance. Leaving Fixed duplicates the retained
 * spacing for both editable rows. The other original rows are discarded.
 * @param draft - authored prescription
 * @param kind - new focus domain
 * @param focusT - preview focus position used to select a row in Finite mode
 * @returns draft with matching gap columns and source-row indices
 */
export function setDraftFocusKind(draft: LensDataV2Input, kind: DraftFocusKind, focusT = 0): LensDataV2Input {
  const previous = draft.focus.range?.kind ?? "infinity";
  if (previous === kind) return draft;
  const next = cloneDraft(draft);
  const { focus, zoom, rearPlates } = next;
  const stations = zoom?.stations ?? [];
  const keyframes = focus.keyframes ?? [0, 1];
  const hasTravel = Object.values(next.gaps ?? {}).some(({ values }) =>
    values.some((row) => row.some((thickness) => thickness !== row[0])),
  );
  const retainedIndex =
    previous === "finite"
      ? keyframes.reduce(
          (nearest, t, index) => (Math.abs(t - focusT) <= Math.abs(keyframes[nearest] - focusT) ? index : nearest),
          0,
        )
      : keyframes.length - 1;
  const remapRow = (keyframe: number) => {
    if (kind === "fixed") return keyframe === retainedIndex ? [0] : [];
    if (previous === "fixed") return [1];
    return kind === "infinity" && keyframe === 0 ? [] : [keyframe];
  };

  if (kind === "finite") {
    const widestClose = Math.max(focus.closeFocusM, ...stations.map((station) => station.closeFocusM ?? 0));
    focus.range = { kind, farFocusM: 2 * widestClose };
  } else if (kind === "fixed") {
    focus.range = { kind };
    delete focus.keyframes;
  } else {
    delete focus.range;
  }

  if (focus.published) focus.published = focus.published.flatMap(remapRow);
  if (focus.conjugates) {
    focus.conjugates = focus.conjugates.flatMap((row) =>
      remapRow(row.keyframe).map((keyframe) => ({ ...row, keyframe })),
    );
  }
  for (const station of stations) {
    if (kind !== "finite") delete station.farFocusM;
    if (station.publishedFocus) station.publishedFocus = station.publishedFocus.flatMap(remapRow);
  }

  const lastPlate = rearPlates?.at(-1);
  const lastSurface = next.surfaces.at(-1);
  const lastPlateLabel = rearPlates?.length ? rearPlateSurfaceLabels(rearPlates.length - 1)[1] : undefined;
  if (kind === "fixed") {
    for (const [label, gap] of Object.entries(next.gaps ?? {})) {
      gap.values = gap.values.map((row) => [row[retainedIndex] ?? row[0]]);
      const thickness = gap.values[0]?.[0];
      const surface = next.surfaces.find((surface) => surface.label === label);
      // A prime's unlabeled stationary back-focus schedule can return to a static surface thickness.
      if (thickness !== undefined && !hasTravel && !zoom && !gap.label && surface === lastSurface && surface) {
        surface.d = thickness;
        delete next.gaps![label];
      }
      if (thickness !== undefined && lastPlate && label === lastPlateLabel) lastPlate.gapAfterMm = thickness;
    }
    if (next.gaps && Object.keys(next.gaps).length === 0) delete next.gaps;
    const { distanceAt } = prepareFocusDistanceModel(ingestLens(next));
    const fixedDistanceAt = (index: number) => {
      const distance = distanceAt(0, index);
      if (distance === null) throw new Error("The selected focus row must focus on a real object to become fixed.");
      return distance;
    };
    focus.closeFocusM = fixedDistanceAt(0);
    stations.forEach((station, index) => {
      station.closeFocusM = index === 0 ? focus.closeFocusM : fixedDistanceAt(index);
    });
    const validation = validateDraft(next);
    if (!validation.ok) throw new Error(validation.issues[0]);
  } else if (previous === "fixed") {
    for (const gap of Object.values(next.gaps ?? {}))
      gap.values = gap.values.map(([thickness]) => [thickness, thickness]);
  }

  // The train edits existing schedules. Give a stationary starting prescription editable back-focus ends.
  if (kind !== "fixed" && (kind === "finite" || previous === "fixed")) {
    const label = lastPlateLabel ?? lastSurface?.label;
    const thickness = lastPlate?.gapAfterMm ?? lastSurface?.d;
    if (label && thickness !== undefined && !hasTravel && !next.gaps?.[label]) {
      next.gaps ??= {};
      const columns = focus.keyframes?.length ?? 2;
      next.gaps[label] = {
        values: Array.from({ length: stations.length || 1 }, () => Array<number>(columns).fill(thickness)),
      };
      if (!lastPlate && lastSurface) delete lastSurface.d;
    }
  }
  return next;
}

export function copyCatalogInput(input: LensDataV2Input): LensDataV2Input {
  // A catalog file may record an afocal element's display focal length as `Infinity`, which JSON cannot carry.
  const portable: LensDataV2Input = {
    ...input,
    elements: input.elements.map((element) =>
      element.focalLengthMm === undefined || Number.isFinite(element.focalLengthMm)
        ? element
        : (({ focalLengthMm: _afocal, ...rest }) => rest)(element),
    ),
  };
  const safe = requireUntrustedDraft(portable);
  return requireUntrustedDraft({
    ...safe,
    key: `${safe.key.slice(0, 75).replace(/-$/, "")}-copy`,
    name: `${safe.name.slice(0, 193)} (copy)`,
    visible: false,
  });
}

export type DraftValidation = { ok: true; lens: RuntimeLens } | { ok: false; issues: string[] };

/** Some geometry diagnostics name labels rather than paths; retain the message and attach its authored rows. */
function authoredIssues(draft: LensDataV2Input, issues: string[]): string[] {
  return issues.map((issue) => {
    if (/surfaces\[|elements\[/.test(issue)) return issue;
    const elementId = /^Element (\d+)/.exec(issue)?.[1];
    const paths: string[] = [];
    if (elementId) {
      const index = draft.elements.findIndex((e) => e.id === Number(elementId));
      if (index >= 0) paths.push(`elements[${index}]`);
    }
    draft.surfaces.forEach((surface, index) => {
      if (issue.includes(`"${surface.label}"`)) paths.push(`surfaces[${index}]`);
    });
    return paths.length ? `${paths.join(" / ")}: ${issue}` : issue;
  });
}

export function validateDraft(draft: LensDataV2Input): DraftValidation {
  try {
    const gate = parseUntrustedDraft(draft);
    if (!gate.ok) return gate;
    draft = gate.draft;
    const issues = validateCanonicalLens(ingestLens(draft));
    if (issues.length) return { ok: false, issues: authoredIssues(draft, issues) };
    return { ok: true, lens: buildLens(draft) };
  } catch (error) {
    const issues = error && typeof error === "object" && "issues" in error ? error.issues : undefined;
    return {
      ok: false,
      issues: Array.isArray(issues) ? issues.map(String) : [error instanceof Error ? error.message : String(error)],
    };
  }
}
