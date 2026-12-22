/**
 * Data gaps that qualify an MTF chart.
 *
 * `assessMtfSupport` says whether MTF can run and lists the model's general assumptions. This module answers a
 * narrower question for the chart on screen: what is this lens, or lens plus converter, missing that the most
 * accurate model would need? Every gap follows the indices and image plane actually used. Blocking gaps hold
 * the chart behind a warning; term/equation assumptions, aperture provenance and source errata leave it readable.
 */
import type { MtfDataLimitation, MtfResult, MtfSpectrum } from "../../../types/mtf.js";
import { annularStopZoneForState } from "../../field/geometry.js";
import type { PreparedGeometry } from "../../types.js";
import { channelWavelengths, CHROMATIC_CHANNEL_ORDER } from "../../chromatic/channels.js";
import {
  assessMtfSpectralData,
  mtfReferenceCoordinates,
  mtfUsesReferenceIndices,
  MTF_SPECTRUM_LABELS,
  mtfPrescriptionScale,
  mtfScaleNeedsNote,
} from "./mtfSupport.js";

export interface MtfDataLimitationInput {
  /** Spectrum the reader asked for. */
  preferredSpectrum: MtfSpectrum;
  /** Selected single-line wavelength in nm. */
  wavelengthNm?: number;
  /** Spectrum actually charted; the reference line when the glass data cannot support the preferred one. */
  spectrum: MtfSpectrum;
  /** Reference wavelength of the chart, in nm. */
  referenceWavelengthNm: number;
  /** Charted result; the image-plane and field gaps are known only once one exists. */
  result: MtfResult | null;
  /** Ordinary field grid for geometry-based coverage, independent of restricted result fields. */
  fieldFractions?: readonly number[];
}

/** Element names listed before the rest are counted. */
const MAX_LISTED_ELEMENTS = 6;

function listNames(names: readonly string[]): string {
  const shown = names.slice(0, MAX_LISTED_ELEMENTS).join(", ");
  return names.length > MAX_LISTED_ELEMENTS ? `${shown} and ${names.length - MAX_LISTED_ELEMENTS} more` : shown;
}

/** Millimetres with enough decimals to tell two heights `gapMm` apart. */
function formatHeights(gapMm: number): (heightMm: number) => string {
  const digits = gapMm >= 0.1 ? 1 : gapMm >= 0.01 ? 2 : 3;
  return (heightMm) => heightMm.toFixed(digits);
}

/**
 * List the data gaps that qualify the MTF chart for one lens state and one set of display options.
 *
 * @param state - prepared optical state of the lens, or of the lens with a converter attached
 * @param input - spectrum requested and charted, and the result on screen
 * @returns gaps in reading order; empty when the data supports the display in full
 */
export function assessMtfDataLimitations(state: PreparedGeometry, input: MtfDataLimitationInput): MtfDataLimitation[] {
  const { source } = state.lens;
  const limitations: MtfDataLimitation[] = [];

  const omissions = source.source.omissions ?? [];
  if (omissions.length > 0) {
    const blocking = omissions.some((omission) => omission.kind === "asphere-coefficients");
    const details = omissions
      .map((omission) => {
        const surfaces = `surface${omission.surfaces.length === 1 ? "" : "s"} ${omission.surfaces.join(", ")}`;
        if (omission.kind === "asphere-coefficients")
          return `The source omits aspheric coefficients for ${surfaces}: ${omission.note}`;
        if (omission.kind === "asphere-term")
          return `The source leaves individual aspheric terms blank for ${surfaces}: ${omission.note} These curves rest on taking those terms as zero.`;
        return `The source's aspheric equation is absent or ambiguous for ${surfaces}: ${omission.note} These curves rest on that documented interpretation.`;
      })
      .join(" ");
    limitations.push({
      kind: "incomplete-prescription",
      blocking,
      text: details + (blocking ? " These curves describe the modeled stand-in, not the lens itself." : ""),
    });
  }
  const sdSource = source.source.sdSource;
  if (sdSource === "heuristic" || sdSource === "figure-measured") {
    limitations.push({
      kind: "estimated-apertures",
      blocking: false,
      text:
        sdSource === "heuristic"
          ? "Off-axis curves depend on clear apertures that are estimated or reconstructed rather than listed by the source."
          : "Clear apertures measured from source figures carry measurement uncertainty; off-axis curves depend on those measurements.",
    });
  }

  if (state.traceGeometry.traversal.kind === "generalized") {
    const radius = annularStopZoneForState(state)?.blockedSemiDiameterMm;
    const disc = state.surfaces.find(
      ({ interaction, sd, innerSd }) => interaction.type === "block" && sd === radius && !(innerSd && innerSd > 0),
    );
    limitations.push({
      kind: "folded-model",
      blocking: false,
      text: [
        "Clear radii are estimates. The model excludes baffles, stray light and mirror reflectance.",
        disc
          ? `The authored ${disc.label} disc sets the central obstruction at a radius of ${disc.sd} mm.`
          : radius
            ? `The trace uses the authored blocking geometry. The annulus reference takes ${radius} mm as its inner radius.`
            : "",
      ]
        .filter(Boolean)
        .join(" "),
    });
    const traced = input.result?.geometry?.annularPlateScaleMm;
    const design = source.catalog.focalLengthMm?.design;
    const declared = typeof design === "number" ? design : design?.[Math.round(state.zoomT * (design.length - 1))];
    if (traced && declared && Math.abs(traced / declared - 1) > 0.03) {
      limitations.push({
        kind: "traced-scale",
        blocking: false,
        text: `The traced annulus-pair plate scale (${traced.toFixed(1)} mm) differs from the declared design focal length (${declared.toFixed(1)} mm) by ${(Math.abs(traced / declared - 1) * 100).toFixed(1)}%. Frequencies use the traced image scale.`,
      });
    }
  }

  if (!mtfUsesReferenceIndices(state, input.preferredSpectrum, input.wavelengthNm)) {
    const label = MTF_SPECTRUM_LABELS[input.preferredSpectrum];
    const spectral = assessMtfSpectralData(state);
    if (input.spectrum === "reference" && spectral.blocker) {
      limitations.push({
        kind: "reference-only",
        blocking: true,
        text: `${label} MTF is not available for this prescription: ${spectral.blocker}. The chart shows the ${input.referenceWavelengthNm.toFixed(1)} nm reference wavelength alone, so chromatic aberration is left out.`,
      });
    } else if (input.spectrum !== "reference") {
      // Rear plates are left out: a flat plate only shifts focus with color, and the estimate keeps its F−C span exact.
      const glasses = source.elements.filter((element) =>
        state.surfaces.some((surface) => surface.nd !== 1 && surface.elemId === element.id),
      );
      const estimatedIds = new Set(spectral.estimatedElementIds);
      const partialIds = new Set(spectral.partialLineElementIds);
      const estimated = glasses.filter((element) => {
        if (!estimatedIds.has(element.id)) return false;
        if (input.preferredSpectrum !== "single") return true;
        // The resolver fits all four native C/d/F/g, C/D/F/g or C′/e/F′/g nodes.
        // At a node only that index matters: G is authored on both estimated
        // tiers; measured-line tables also supply R/B. Away from nodes the
        // Cauchy fit depends on every node, including the estimated g index.
        const wavelengths = channelWavelengths(element.indexReference ?? "d");
        const channel = CHROMATIC_CHANNEL_ORDER.find((ch) => wavelengths[ch] === input.wavelengthNm);
        return channel === undefined || (channel !== "G" && (!partialIds.has(element.id) || channel === "V"));
      });
      // A mounted converter's elements follow the lens's; name the two parts separately.
      const converterFrom = state.lens.attachedTeleconverter?.firstElementId ?? Infinity;
      const named = (converter: boolean) =>
        estimated.filter((element) => element.id >= converterFrom === converter).map((element) => element.name);
      const [inLens, inConverter] = [named(false), named(true)];
      const names =
        converterFrom === Infinity
          ? listNames(inLens)
          : [
              inLens.length ? `${listNames(inLens)} in the lens` : "",
              inConverter.length ? `${listNames(inConverter)} in the converter` : "",
            ]
              .filter(Boolean)
              .join("; ");
      const count = estimated.length;
      const partialCount = estimated.filter((element) => partialIds.has(element.id)).length;
      const coordinates = mtfReferenceCoordinates(state);
      if (count > 0)
        limitations.push({
          kind: "estimated-dispersion",
          blocking: true,
          text:
            (partialCount > 0
              ? `${partialCount} of ${glasses.length} glasses ${partialCount === 1 ? "has" : "have"} measured red/blue indices but no measured g index; g is estimated.${count > partialCount ? ` Another ${count - partialCount === 1 ? "glass is" : `${count - partialCount} glasses are`} known only by ${coordinates}, so ${count - partialCount === 1 ? "its" : "their"} dispersion is estimated.` : ""} Estimated: ${names}.`
              : count === glasses.length
                ? `Every glass is known only by ${coordinates}, so all dispersion is estimated.`
                : `${count} of ${glasses.length} glasses (${names}) ${count === 1 ? "is" : "are"} known only by ${coordinates}, so ${count === 1 ? "its" : "their"} dispersion is estimated.`) +
            (input.preferredSpectrum === "single"
              ? " The refractive indices at the selected wavelength are estimated."
              : ` Primary color stays exact; secondary spectrum in these ${label === "Photopic" ? "photopic" : label} curves is approximate.`),
        });
    }
  }

  const focus = input.result?.focus;
  const usesAuthoredPlane = focus?.mode === "design" || (focus?.mode === "held" && focus.appliedShiftMm === 0);
  // Automatic refocus is disclosed because the applied plane differs from the requested design policy.
  const automaticallyRefocused = focus?.mode === "best-axial" && focus.requestedMode === "auto";
  if (
    focus?.imagePlaneInconsistent &&
    focus.imagePlaneOffsetMm !== null &&
    (usesAuthoredPlane || automaticallyRefocused)
  ) {
    const offset = focus.imagePlaneOffsetMm;
    limitations.push({
      kind: "image-plane",
      blocking: true,
      text:
        `The authored image plane sits ${Math.abs(offset).toFixed(2)} mm ${offset > 0 ? "in front of" : "behind"} this prescription's paraxial focus, so the back focus in the lens data disagrees with its surfaces. ` +
        (automaticallyRefocused
          ? "These curves are refocused to best axial focus instead of the design plane."
          : "These curves are taken at the authored plane and are out of focus."),
    });
  }

  const geometry = input.result?.geometry;
  const fields = input.result?.fields ?? [];
  // Match the target resolver's edge tolerance so numerical rim noise is not a data gap.
  const edgeTolerance = geometry ? geometry.modeledEdgeHeightMm * 1e-9 + 1e-9 : 0;
  const uncharted =
    geometry && input.fieldFractions
      ? input.fieldFractions.filter(
          (fraction) => fraction * geometry.referenceHeightMm > geometry.modeledEdgeHeightMm + edgeTolerance,
        ).length
      : fields.filter((field) => field.reason === "outside-modeled-field").length;
  const fieldCount = input.fieldFractions?.length ?? fields.length;
  if (geometry && uncharted > 0) {
    const mm = formatHeights(geometry.referenceHeightMm - geometry.modeledEdgeHeightMm);
    const edgeReason =
      geometry.annularPlateScaleMm !== undefined
        ? "The modeled field ends where the annulus reference pair ceases to be whole"
        : "The modeled clear apertures end the field";
    limitations.push({
      kind: "short-field",
      blocking: true,
      text: `${edgeReason} at ${mm(geometry.modeledEdgeHeightMm)} mm, short of the ${mm(geometry.referenceHeightMm)} mm format corner. ${uncharted} of ${fieldCount} field positions ${uncharted === 1 ? "lies beyond it and is" : "lie beyond it and are"} not charted.`,
    });
  }

  const scale = mtfPrescriptionScale(
    {
      focalLengthDesign: source.catalog.focalLengthMm?.design,
      focalLengthMarketing: source.catalog.focalLengthMm?.marketing,
    },
    state.zoomT,
  );
  if (mtfScaleNeedsNote(scale)) {
    limitations.push({
      kind: "scale",
      blocking: true,
      text: `The prescription's focal length (${scale.designMm.toFixed(1)} mm) differs from the marketed ${scale.marketingMm} mm by ${Math.round(
        scale.fraction * 100,
      )}%, so frequencies in lp/mm are at the prescription's scale, not the production lens's.`,
    });
  }

  // Authored errata describe the prescription itself, so they qualify every chart of the lens without hiding it.
  const errata = source.source.errata ?? [];
  const corrected = errata.filter((erratum) => erratum.status === "corrected");
  if (corrected.length > 0) {
    const values = corrected.map((erratum) => `surface ${erratum.surface}, ${erratum.field}`).join("; ");
    limitations.push({
      kind: "source-erratum",
      blocking: false,
      text:
        corrected.length === 1
          ? `A printed value (${values}) contradicts the source's own data and is corrected here: the source prints ${erratumValue(corrected[0].printed)}, this prescription uses ${erratumValue(corrected[0].applied)}.`
          : `${corrected.length} printed values (${values}) contradict the source's own data and are corrected here.`,
    });
  }
  const unresolved = errata.filter((erratum) => erratum.status === "unresolved");
  if (unresolved.length > 0) {
    limitations.push({
      kind: "source-inconsistent",
      blocking: false,
      text: `The source prescription contradicts itself and the cause is not isolated, so these curves describe the printed table: ${unresolved.map((erratum) => erratum.note).join(" ")}`,
    });
  }

  return limitations;
}

/** Lens files author a plane as a huge radius; name the plane instead of printing that sentinel. */
function erratumValue(value: number): string {
  return Math.abs(value) >= 1e10 ? "a plane (infinite radius)" : String(value);
}
