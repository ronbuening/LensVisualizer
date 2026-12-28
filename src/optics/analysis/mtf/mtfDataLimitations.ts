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
import { mtfImagePlaneOffset } from "./mtfFocus.js";
import {
  assessMtfSpectralData,
  mtfReferenceLines,
  mtfUsesReferenceIndices,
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
    limitations.push({ kind: "incomplete-prescription", blocking, omissions });
  }
  const sdSource = source.source.sdSource;
  if (sdSource === "heuristic" || sdSource === "figure-measured") {
    limitations.push({ kind: "estimated-apertures", blocking: false, measured: sdSource === "figure-measured" });
  }

  if (state.traceGeometry.traversal.kind === "generalized") {
    const radius = annularStopZoneForState(state)?.blockedSemiDiameterMm;
    const disc = state.surfaces.find(
      ({ interaction, sd, innerSd }) => interaction.type === "block" && sd === radius && !(innerSd && innerSd > 0),
    );
    limitations.push({
      kind: "folded-model",
      blocking: false,
      disc: disc ? { label: disc.label, radiusMm: disc.sd } : null,
      innerRadiusMm: radius || null,
    });
    const traced = input.result?.geometry?.annularPlateScaleMm;
    const design = source.catalog.focalLengthMm?.design;
    const declared = typeof design === "number" ? design : design?.[Math.round(state.zoomT * (design.length - 1))];
    if (traced && declared && Math.abs(traced / declared - 1) > 0.03) {
      limitations.push({ kind: "traced-scale", blocking: false, tracedMm: traced, declaredMm: declared });
    }
  }

  if (!mtfUsesReferenceIndices(state, input.preferredSpectrum, input.wavelengthNm)) {
    const spectral = assessMtfSpectralData(state);
    if (input.spectrum === "reference" && spectral.blocker) {
      limitations.push({
        kind: "reference-only",
        blocking: true,
        spectrum: input.preferredSpectrum,
        gap: spectral.blocker,
        referenceWavelengthNm: input.referenceWavelengthNm,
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
      if (estimated.length > 0)
        limitations.push({
          kind: "estimated-dispersion",
          blocking: true,
          spectrum: input.preferredSpectrum,
          lensElements: named(false),
          converterElements: named(true),
          converterMounted: converterFrom !== Infinity,
          partialLine: estimated.filter((element) => partialIds.has(element.id)).length,
          glasses: glasses.length,
          references: mtfReferenceLines(state),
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
    /* Glass a reader put behind the lens moves focus on purpose; only the rest of the offset is the data's. */
    const simulatedMm = state.lens.sensorStackSimulation?.focusShiftMm ?? 0;
    const offsetMm = focus.imagePlaneOffsetMm - simulatedMm;
    const limitMm = simulatedMm === 0 ? 0 : (mtfImagePlaneOffset(state, input.result!.support)?.limitMm ?? 0);
    if (Math.abs(offsetMm) > limitMm) {
      limitations.push({ kind: "image-plane", blocking: true, offsetMm, refocused: automaticallyRefocused });
    }
  }

  const geometry = input.result?.geometry;
  const fields = input.result?.fields ?? [];
  // Match the target resolver's edge tolerance so numerical rim noise is not a data gap.
  const edgeTolerance = geometry ? geometry.modeledEdgeHeightMm * 1e-9 + 1e-9 : 0;
  const sensor = input.result?.support.shiftedSensor;
  const uncharted =
    geometry && input.fieldFractions
      ? input.fieldFractions.filter(
          (fraction) =>
            (sensor
              ? Math.abs(fraction * sensor.halfHeightMm + sensor.shiftMm)
              : fraction * geometry.referenceHeightMm) >
            geometry.modeledEdgeHeightMm + edgeTolerance,
        ).length
      : fields.filter((field) => field.reason === "outside-modeled-field").length;
  const fieldCount = input.fieldFractions?.length ?? fields.length;
  if (geometry && uncharted > 0) {
    limitations.push({
      kind: "short-field",
      ...(sensor || input.result?.support.fieldMap ? { physicalFrame: true } : {}),
      blocking: true,
      edgeHeightMm: geometry.modeledEdgeHeightMm,
      referenceHeightMm: geometry.referenceHeightMm,
      uncharted,
      fields: fieldCount,
      annular: geometry.annularPlateScaleMm !== undefined,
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
    limitations.push({ kind: "scale", blocking: true, designMm: scale.designMm, marketingMm: scale.marketingMm });
  }

  // Authored errata describe the prescription itself, so they qualify every chart of the lens without hiding it.
  const errata = source.source.errata ?? [];
  const corrected = errata.filter((erratum) => erratum.status === "corrected");
  if (corrected.length > 0) limitations.push({ kind: "source-erratum", blocking: false, errata: corrected });
  const unresolved = errata.filter((erratum) => erratum.status === "unresolved");
  if (unresolved.length > 0)
    limitations.push({ kind: "source-inconsistent", blocking: false, notes: unresolved.map(({ note }) => note) });

  return limitations;
}
