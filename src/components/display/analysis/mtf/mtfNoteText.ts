/**
 * Sentences for what the MTF engine reports: notes, data limitations and errors.
 *
 * The engine returns codes and values because it runs in a worker, which cannot see the page's language. Every function
 * takes the words of a language, the page's by default; exported data files pass `ENGLISH_WORDS`.
 */
import type { MessageKey } from "../../../../i18n/types.js";
import { PAGE_WORDS, type Words } from "../../../../i18n/viewerMsg.js";
import { formatMtfTolerance, MTF_CONVERGENCE_BAND_LPMM } from "../../../../optics/mtf.js";
import {
  MTF_MAX_WAVELENGTH_NM,
  MTF_MIN_WAVELENGTH_NM,
  type MtfAimFailure,
  type MtfDataLimitation,
  type MtfErrorCode,
  type MtfGlassGap,
  type MtfNote,
  type MtfPlainNoteCode,
  type MtfSpectrum,
} from "../../../../types/mtf.js";
import type { RefractiveIndexReferenceLine } from "../../../../types/optics.js";

/** Messages whose only values are the engine's fixed limits. */
const PLAIN = {
  "fisheye-projection": "mtfNotes.fisheye",
  "folded-path": "mtfNotes.folded",
  "annular-aperture": "mtfNotes.annular",
  "diffractive-surface": "mtfNotes.diffractive",
  "blocking-surface": "mtfNotes.blocking",
  "tilted-image-plane": "mtfNotes.tiltedPlane",
  "non-forward-image-plane": "mtfNotes.backwardPlane",
  "physical-frame": "mtfNotes.physicalFrame",
  "active-movement": "mtfNotes.movement",
  "tilt-diffraction": "mtf.tilt",
  "tilt-map": "fieldMap.tilt",
  "target-unreachable": "mtf.target.unreachable",
  "target-undefined": "mtf.target.undefined",
  "folded-diffraction": "mtfNotes.foldedDiffraction",
  "obstructed-diffraction": "mtfNotes.obstructedDiffraction",
  "both-geometric": "mtfNotes.bothGeometric",
  "folded-finite-distance": "mtfNotes.foldedDistance",
  "finite-station-required": "mtfNotes.finiteStation",
  "documented-station-required": "mtfNotes.documentedStation",
  "invalid-wavelength": "mtfNotes.wavelength",
  "invalid-request": "mtfNotes.request",
  "focus-mode-required": "mtfNotes.focusMode",
  "unknown-method": "mtfNotes.method",
  "unverified-scale": "mtfNotes.unverifiedScale",
  "mixed-references": "mtfNotes.mixedReferences",
  "authored-simulation": "mtfNotes.simulation",
  "circular-iris": "mtfNotes.circularIris",
  "excluded-effects": "mtfNotes.excluded",
  "convergence-scope": "mtfNotes.convergenceScope",
  "isotropic-point": "mtfNotes.isotropicPoint",
  "references-converted": "mtfNotes.referencesConverted",
  "cdf-estimate": "mtfNotes.cdfEstimate",
  "photopic-estimate": "mtfNotes.photopicEstimate",
  "catalog-proxies": "mtfNotes.catalogProxies",
  "folded-shift-sign": "mtfNotes.shiftSign",
  "geometric-method": "mtfNotes.geometric",
  "diffraction-method": "mtfNotes.diffraction",
  waiting: "mtfNotes.waiting",
  converged: "mtfNotes.converged",
  unconverged: "mtfNotes.unconverged",
  "no-frequency-in-band": "mtfNotes.noBand",
  "phase-unresolved": "mtfNotes.phaseUnresolved",
  "second-comparison-needed": "mtfNotes.secondComparison",
  "no-chief-ray": "mtfNotes.noChief",
  "no-field-reference": "mtfNotes.noReference",
  "no-chief-ray-at-height": "mtfNotes.noChiefAtHeight",
  "no-rays-at-height": "mtfNotes.noRays",
  "too-little-pupil": "mtfNotes.littlePupil",
  "launch-plane-sampling": "mtfNotes.launchPlane",
  "chief-ray-clipped": "mtfNotes.clippedChief",
  "open-border": "mtfNotes.openBorder",
} as const satisfies Record<MtfPlainNoteCode, MessageKey>;

const LIMITS = {
  min: MTF_MIN_WAVELENGTH_NM,
  max: MTF_MAX_WAVELENGTH_NM,
  tolerance: formatMtfTolerance(),
  band: MTF_CONVERGENCE_BAND_LPMM,
};

const SPECTRUM = {
  reference: "mtfNotes.spectrum.reference",
  single: "mtfNotes.spectrum.single",
  cdf: "mtfNotes.spectrum.cdf",
  photopic: "mtfNotes.spectrum.photopic",
} as const satisfies Record<MtfSpectrum, MessageKey>;

const AIM_FAILURE = {
  "aim-not-converged": "diagram.zone.notConverged",
  "stop-unreachable": "diagram.zone.unreachable",
  "trace-failed": "diagram.zone.traceFailed",
} as const satisfies Record<MtfAimFailure, MessageKey>;

const ERROR = {
  "held-plane-not-finite": "mtfNotes.error.heldNotFinite",
  "held-plane-outside-legs": "mtfNotes.error.heldOutside",
  "held-plane-before-last-surface": "mtfNotes.error.heldBefore",
  "worker-failed": "mtfNotes.error.worker",
} as const satisfies Record<MtfErrorCode, MessageKey>;

/** Element names listed before the rest are counted. */
const MAX_LISTED_ELEMENTS = 6;

/** Lens files author a plane as a huge radius; name the plane instead of printing that sentinel. */
const PLANE_RADIUS_MM = 1e10;

const percent = (share: number, digits: number) => (share * 100).toFixed(digits);
const isPlain = (note: MtfNote): note is { code: MtfPlainNoteCode } => note.code in PLAIN;

/**
 * Word one note of a request or a field.
 *
 * @param note - code and values from the engine
 * @param words - language to word it in
 * @returns one or more whole sentences
 */
export function mtfNoteText(note: MtfNote, words: Words = PAGE_WORDS): string {
  const { msg, sentences, displayList } = words;
  if (isPlain(note)) return msg(PLAIN[note.code], LIMITS);
  switch (note.code) {
    case "spectrum-unavailable":
    case "spectrum-fallback":
      return msg(note.code === "spectrum-fallback" ? "mtfNotes.spectrumFallback" : "mtfNotes.spectrumUnavailable", {
        spectrum: msg(SPECTRUM[note.spectrum]),
        gap: gapText(note.gap, words),
      });
    case "dispersion-estimated": {
      const { glasses: count, partialLine } = note;
      const references = referencesText(note.references, words);
      if (partialLine === 0) return msg("mtfNotes.dispersion.reference", { count, references });
      if (partialLine === count) return msg("mtfNotes.dispersion.partial", { count });
      return msg("mtfNotes.dispersion.both", {
        total: msg("mtfNotes.dispersion.glasses", { count }),
        references,
        some: msg("mtfNotes.dispersion.glasses", { count: count - partialLine }),
        rest: msg("mtfNotes.dispersion.glasses", { count: partialLine }),
      });
    }
    case "glasses-estimated": {
      const rest = note.glasses - note.partialLine;
      return sentences([
        rest > 0 &&
          msg("mtfNotes.glasses.reference", { count: rest, references: referencesText(note.references, words) }),
        note.partialLine > 0 && msg("mtfNotes.glasses.partial", { count: note.partialLine }),
        msg("mtfNotes.glasses.effect"),
      ]);
    }
    case "cylindrical-image":
      return msg("mtfNotes.cylindricalImage", { radius: note.radiusMm });
    case "curved-image":
      return msg("mtfNotes.curvedImage", { radius: note.radiusMm });
    case "scale":
      return msg("mtfNotes.scale", scaleValues(note));
    case "single-line-estimate":
      return msg("mtfNotes.singleEstimate", { wavelength: note.wavelengthNm });
    case "aim-failed":
      return sentences([
        msg("mtfNotes.aimFailed", {
          cells: note.cells,
          wavelength: note.wavelengthNm.toFixed(1),
          reasons: displayList(
            Object.entries(note.samples).map(([reason, count]) =>
              msg("mtfNotes.aimCount", { count, reason: msg(AIM_FAILURE[reason as MtfAimFailure]) }),
            ),
          ),
        }),
        note.chief && msg("mtfNotes.aimChief", { reason: msg(AIM_FAILURE[note.chief]) }),
      ]);
    case "outside-model":
      return msg("mtfNotes.outsideModel", { height: note.edgeHeightMm.toFixed(1) });
    case "outside-annulus":
      return msg("mtfNotes.outsideAnnulus", { height: note.edgeHeightMm.toFixed(1) });
    case "unresolved-samples": {
      const away = note.samples - note.inBeam;
      const inBeam = { count: note.inBeam, share: percent(note.fluxFraction, 2) };
      return msg("mtfNotes.unresolved", {
        count: note.samples,
        details: sentences([
          note.inBeam > 0 &&
            (note.errorBound === null
              ? msg("mtfNotes.unresolvedDiffraction", inBeam)
              : msg(note.folded ? "mtfNotes.unresolvedFoldedBound" : "mtfNotes.unresolvedBound", {
                  ...inBeam,
                  bound: note.errorBound.toFixed(3),
                })),
          away > 0 && msg("mtfNotes.unresolvedAway", { count: away }),
        ]),
      });
    }
    case "too-much-unresolved":
      return msg("mtfNotes.tooMuchUnresolved", { count: note.inBeam, share: percent(note.fluxFraction, 1) });
    case "samples-off-beam":
      return msg("mtfNotes.moreAway", { count: note.samples });
    case "off-path":
      return msg("mtfNotes.offPath", { count: note.samples });
    case "straddling-pairs":
      return msg("mtfNotes.straddling", { share: percent(note.share, 1) });
    case "phase-undersampled":
      return msg("mtfNotes.undersampled", { frequency: note.frequency });
    case "phase-unconfirmed":
      return msg("mtfNotes.unconfirmed", { frequency: note.frequency });
    case "no-finer-curve":
      return msg("mtfNotes.noFiner", {
        size: note.gridSize,
        failed: note.failedSize,
        failure: mtfNotesText(note.failure, words),
      });
  }
}

/**
 * Word several notes that are read together, such as a support message.
 *
 * @param notes - notes in reading order
 * @param words - language to word them in
 * @returns their sentences as one text, empty without notes
 */
export function mtfNotesText(notes: readonly MtfNote[], words: Words = PAGE_WORDS): string {
  return words.sentences(notes.map((note) => mtfNoteText(note, words)));
}

/**
 * Word one data limitation, led by its station in a sweep.
 *
 * @param limitation - kind and facts from `assessMtfDataLimitations`
 * @param words - language to word it in
 * @returns one or more whole sentences
 */
export function mtfLimitationText(limitation: MtfDataLimitation, words: Words = PAGE_WORDS): string {
  const text = limitationFactsText(limitation, words);
  return limitation.station ? words.msg("mtfData.atStation", { station: limitation.station, text }) : text;
}

/**
 * Word the error a calculation ended with.
 *
 * @param error - an `MtfErrorCode`, or the text of an unexpected failure, which is shown as it is
 * @param words - language to word it in
 * @returns error text
 */
export function mtfErrorText(error: string, words: Words = PAGE_WORDS): string {
  return error in ERROR ? words.msg(ERROR[error as MtfErrorCode]) : error;
}

function limitationFactsText(limitation: MtfDataLimitation, words: Words): string {
  const { msg, sentences, displayList } = words;
  switch (limitation.kind) {
    case "reference-only":
      return msg("mtfData.referenceOnly", {
        spectrum: msg(SPECTRUM[limitation.spectrum]),
        gap: gapText(limitation.gap, words),
        wavelength: limitation.referenceWavelengthNm.toFixed(1),
      });
    case "estimated-dispersion":
      return estimatedDispersionText(limitation, words);
    case "image-plane":
      return sentences([
        msg(limitation.offsetMm > 0 ? "mtfData.planeInFront" : "mtfData.planeBehind", {
          offset: Math.abs(limitation.offsetMm).toFixed(2),
        }),
        msg(limitation.refocused ? "mtfData.planeRefocused" : "mtfData.planeOutOfFocus"),
      ]);
    case "short-field": {
      const height = heightFormat(limitation.referenceHeightMm - limitation.edgeHeightMm);
      return sentences([
        msg(
          limitation.physicalFrame
            ? "mtf.extent"
            : limitation.annular
              ? "mtfData.fieldEndsAnnulus"
              : "mtfData.fieldEndsAperture",
          {
            edge: height(limitation.edgeHeightMm),
            corner: height(limitation.referenceHeightMm),
          },
        ),
        msg("mtfData.uncharted", { count: limitation.uncharted, total: limitation.fields }),
      ]);
    }
    case "scale":
      return msg("mtfData.scale", scaleValues(limitation));
    case "incomplete-prescription":
      return sentences([
        ...limitation.omissions.flatMap(({ kind, surfaces, note }) => {
          const values = { count: surfaces.length, surfaces: displayList(surfaces), note };
          if (kind === "asphere-coefficients") return [msg("mtfData.omittedCoefficients", values)];
          if (kind === "asphere-term") return [msg("mtfData.omittedTerms", values), msg("mtfData.omittedTermsZero")];
          return [msg("mtfData.omittedEquation", values), msg("mtfData.omittedEquationRead")];
        }),
        limitation.blocking && msg("mtfData.standIn"),
      ]);
    case "estimated-apertures":
      return msg(limitation.measured ? "mtfData.aperturesMeasured" : "mtfData.aperturesEstimated");
    case "source-erratum": {
      const [first, ...others] = limitation.errata;
      const value = (printed: number) =>
        Math.abs(printed) >= PLANE_RADIUS_MM ? msg("mtfData.erratumPlane") : String(printed);
      return others.length === 0
        ? msg("mtfData.erratumOne", {
            surface: first.surface,
            field: first.field,
            printed: value(first.printed),
            applied: value(first.applied),
          })
        : msg("mtfData.erratumMany", {
            count: limitation.errata.length,
            values: limitation.errata
              .map(({ surface, field }) => msg("mtfData.erratumValue", { surface, field }))
              .join("; "),
          });
    }
    case "source-inconsistent":
      /* The notes are English lens data. */
      return msg("mtfData.inconsistent", { notes: limitation.notes.join(" ") });
    case "folded-model":
      return sentences([
        msg("mtfData.foldedModel"),
        limitation.disc
          ? msg("mtfData.foldedDisc", { label: limitation.disc.label, radius: limitation.disc.radiusMm })
          : limitation.innerRadiusMm !== null && msg("mtfData.foldedAnnulus", { radius: limitation.innerRadiusMm }),
      ]);
    case "traced-scale":
      return msg("mtfData.tracedScale", {
        traced: limitation.tracedMm.toFixed(1),
        declared: limitation.declaredMm.toFixed(1),
        percent: percent(Math.abs(limitation.tracedMm / limitation.declaredMm - 1), 1),
      });
  }
}

function estimatedDispersionText(
  limitation: Extract<MtfDataLimitation, { kind: "estimated-dispersion" }>,
  words: Words,
): string {
  const { msg, sentences, displayList } = words;
  const { lensElements, converterElements, converterMounted, partialLine, glasses: total, spectrum } = limitation;
  const references = referencesText(limitation.references, words);
  const list = (elements: readonly string[]) => {
    const names = displayList(elements.slice(0, MAX_LISTED_ELEMENTS));
    const more = elements.length - MAX_LISTED_ELEMENTS;
    return more > 0 ? msg("mtfData.namesMore", { names, count: more }) : names;
  };
  const names = converterMounted
    ? [
        lensElements.length > 0 && msg("mtfData.namesInLens", { names: list(lensElements) }),
        converterElements.length > 0 && msg("mtfData.namesInConverter", { names: list(converterElements) }),
      ]
        .filter(Boolean)
        .join("; ")
    : list(lensElements);
  const count = lensElements.length + converterElements.length;
  return sentences([
    ...(partialLine > 0
      ? [
          msg("mtfData.partialLine", { count: partialLine, total }),
          count > partialLine && msg("mtfData.partialLineOthers", { count: count - partialLine, references }),
          msg("mtfData.partialLineNames", { names }),
        ]
      : [
          count === total
            ? msg("mtfData.everyGlass", { references })
            : msg("mtfData.someGlasses", { count, total, names, references }),
        ]),
    msg(
      spectrum === "single"
        ? "mtfData.estimatedLine"
        : spectrum === "photopic"
          ? "mtfData.estimatedPhotopic"
          : "mtfData.estimatedCdf",
    ),
  ]);
}

function gapText(gap: MtfGlassGap, { msg }: Words): string {
  switch (gap.class) {
    case "high-vd-no-partial":
      return msg("mtfNotes.gap.partialDispersion", { line: gap.reference, vd: gap.vd.toFixed(1) });
    case "e-line-no-catalog":
      return msg("mtfNotes.gap.eLine");
    case "no-abbe":
      return msg("mtfNotes.gap.abbe");
    case "unusable-measured-span":
      return msg("mtfNotes.gap.span");
  }
}

function referencesText(references: readonly RefractiveIndexReferenceLine[], { msg }: Words): string {
  return references.map((line) => msg("mtfNotes.reference", { line })).join(" / ");
}

function scaleValues({ designMm, marketingMm }: { designMm: number; marketingMm: number }) {
  return {
    design: designMm.toFixed(1),
    marketed: marketingMm,
    percent: Math.round(Math.abs(designMm / marketingMm - 1) * 100),
  };
}

/** Millimetres with enough decimals to tell two heights `gapMm` apart. */
function heightFormat(gapMm: number): (heightMm: number) => string {
  const digits = gapMm >= 0.1 ? 1 : gapMm >= 0.01 ? 2 : 3;
  return (heightMm) => heightMm.toFixed(digits);
}
