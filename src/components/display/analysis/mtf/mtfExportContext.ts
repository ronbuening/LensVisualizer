/**
 * Reproducible metadata and readable captions for MTF downloads. The metadata is in English on every page, like the CSV
 * files it heads; the caption is drawn into a picture beside the chart's own labels, so it follows the page's language.
 *
 * Each context CSV record is one field: decode optional CSV quoting, strip the
 * leading `# `, then split `key: value` at the first `: `. Embedded newlines stay
 * inside quoted fields. Keys use snake_case, dates are UTC, and measurements name
 * their units. Data starts at the first decoded non-comment record.
 */
import type { RuntimeLens } from "../../../../types/optics.js";
import type { MtfDataLimitation, MtfNote, MtfResult, MtfSweepSample } from "../../../../types/mtf.js";
import { displayList } from "../../../../i18n/lists.js";
import { ENGLISH_WORDS, msg } from "../../../../i18n/viewerMsg.js";
import type { MtfPreferences } from "../../../../utils/state/mtfPreferences.js";
import { mtfErrorText, mtfLimitationText, mtfNoteText, mtfNotesText } from "./mtfNoteText.js";
import {
  mtfTiltLabel,
  mtfTargetLabel,
  mtfShiftLabel,
  mtfSweepCaption,
  mtfSweepLabel,
  type MtfSweepPolicy,
} from "./mtfPresentation.js";
import type { SensorStackSimulation } from "../../../../types/sensorStack.js";
import { SITE_NAME } from "../../../../utils/catalog/lensMetadata.js";
import { literatureCitation } from "../../../../utils/catalog/lensPatentMetadata.js";
import { fopenAtZoomClamped, formatFNumber, isFiniteOnlyFocus } from "../../../../optics/optics.js";

/** Shown under every MTF chart. */
export const MTF_DISCLAIMER = msg("mtf.disclaimer");

export type MtfExportContext = Readonly<Record<string, string>>;

/** Readable lines of an exported picture; the renderer fits them to its width. */
export interface MtfExportCaption {
  title: string;
  lines: string[];
  link: string;
  date: string;
}

/** Everything a download says about the chart it was made from. */
export interface MtfExportInfo {
  context: MtfExportContext;
  caption: MtfExportCaption;
}

export interface MtfExportInput {
  lens: RuntimeLens;
  result: MtfResult;
  preferences: MtfPreferences;
  focalLengthMm: number;
  fNumber?: number;
  zoomT: number;
  focusT: number;
  spectrumNote?: MtfNote | null;
  limitations?: readonly MtfDataLimitation[];
  diffractionUnavailable?: MtfNote | null;
  link: string;
  date: Date;
  partial?: boolean;
  diagnostic?: boolean;
  comparison?: MtfResult | null;
  comparisonFNumber?: number;
  comparisonRequested?: boolean;
  sweepSamples?: readonly MtfSweepSample[];
  sweep?: MtfSweepPolicy;
}

function marketedFNumberAtZoom(value: number | readonly number[] | undefined, zoomT: number): number | undefined {
  if (typeof value === "number" || value === undefined) return value;
  // Marketed values are discrete, with midpoint ties going wider as for focal lengths.
  const index = Math.max(0, Math.min(value.length - 1, Math.ceil(zoomT * (value.length - 1) - 0.5)));
  return value[index];
}

/** The simulated camera glass a chart was traced through, which its source does not list. */
function simulatedGlass(simulation: SensorStackSimulation): string {
  const { profileId, profile, glassMm, imagePlane, focusShiftMm, imagePlaneShiftMm } = simulation;
  const plane =
    imagePlane === "refocused"
      ? `image plane moved ${imagePlaneShiftMm} mm to hold paraxial focus`
      : `image plane kept, paraxial focus ${focusShiftMm} mm from it`;
  return `simulated, ${profile.name} (${profileId}, ${profile.kind}); ${glassMm} mm in ${profile.layers.length} layer(s); ${plane}`;
}

/** Facts of the charted state that both the metadata and the caption name. */
function exportFacts(input: MtfExportInput) {
  const { lens, result, preferences, comparison } = input;
  const { patentNumber, example, issuer, literature } = lens.source.source;
  const aperture = lens.source.catalog.fNumber;
  const design = lens.isZoom ? fopenAtZoomClamped(input.zoomT, lens) : (aperture?.design ?? lens.FOPEN);
  const marketed = marketedFNumberAtZoom(aperture?.marketing, input.zoomT);
  return {
    source: [patentNumber, example?.label, issuer, literature ? literatureCitation(literature) : undefined].filter(
      (part) => !!part,
    ),
    designFNumber: design,
    /** Named only where it differs from the design value. */
    marketedFNumber: marketed === design ? undefined : marketed,
    marketedWholeRange: lens.isZoom && typeof aperture?.marketing === "number",
    comparisonAperture: `f/${input.comparisonFNumber ?? preferences.comparisonFNumber}`,
    zoomSweep: preferences.view === "zoom" && !isFiniteOnlyFocus(lens),
    placementWavelengthNm:
      lens.isFoldedOptics && (result.spectrum === "photopic" || result.spectrum === "cdf")
        ? result.support.referenceWavelengthNm
        : null,
    diffractionLimit: preferences.diffractionLimit && result.method === "diffraction",
    pixelPitchUm: preferences.view === "frequency" ? preferences.pixelPitchUm : null,
    partial: input.partial || [result, comparison].some((r) => r?.fields.some((f) => f.status === "pending")),
    date: input.date.toISOString().slice(0, 10),
  };
}

/**
 * Describe the result actually displayed, including an incomplete worker result.
 * @param input - optical station, displayed results, settings and explicit generation time
 * @returns ordered machine-readable keys shared by CSV and SVG descriptions, in English
 */
export function buildMtfExportContext(input: MtfExportInput): MtfExportContext {
  const { lens, result, preferences, comparison } = input;
  const facts = exportFacts(input);
  const { comparisonAperture, designFNumber, marketedFNumber } = facts;
  const marketedLabel = facts.marketedWholeRange ? "catalog marketed" : "marketed wide-open";
  const sweepCaption = input.sweep && mtfSweepCaption(input.sweep, ENGLISH_WORDS);
  const tiltContext = (scan?: MtfResult | null, prefix = ""): Record<string, string> => {
    if (!scan?.support.tilt || !scan.tiltedScan) return {};
    const { target, axisHeightMm } = scan.tiltedScan;
    const { mode, tiltDeg, pivotOffsetMm } = scan.support.tilt;
    const geometry = {
      lens_tilt_deg: tiltDeg,
      pivot_offset_from_sensor_mm: pivotOffsetMm,
      axis_height_mm: axisHeightMm,
      target_mode: mode,
      target_geometry: target.kind,
      ...(target.kind === "plane"
        ? {
            target_angle_deg: target.angleDeg,
            target_perpendicular_distance_from_original_sensor_center_mm: target.distanceMm,
            target_normal_y: target.normalY,
            target_normal_z: target.normalZ,
          }
        : {}),
    };
    return Object.fromEntries(Object.entries(geometry).map(([key, value]) => [prefix + key, String(value)]));
  };
  const conjugate = result.support.conjugate;
  const finiteOnly = isFiniteOnlyFocus(lens);
  const stationDistance = conjugate
    ? `${conjugate.objectDistanceMm} mm from ${conjugate.distanceReference}`
    : !finiteOnly && input.focusT === 0
      ? "infinity"
      : "focus distance not established";
  const focus = (value: MtfResult) =>
    value.focus
      ? `${value.focus.mode}; shift ${value.focus.appliedShiftMm} mm from authored plane (requested ${value.focus.requestedMode})`
      : `not yet available (requested ${preferences.focus})`;
  const sampleState = ({ result, blocked, error }: MtfSweepSample) =>
    blocked
      ? "withheld pending data acknowledgement"
      : error
        ? mtfErrorText(error, ENGLISH_WORDS)
        : result
          ? focus(result)
          : "pending";
  return {
    site_name: SITE_NAME,
    lens_name: lens.source.name,
    lens_key: lens.source.key,
    source: facts.source.join("; ") || "not recorded",
    ...tiltContext(result),
    ...tiltContext(comparison, "comparison_"),
    ...(result.support.shiftedSensor
      ? {
          lens_shift_mm: String(result.support.shiftedSensor.shiftMm),
          sensor_half_height_mm: String(result.support.shiftedSensor.halfHeightMm),
        }
      : {}),
    ...(result.support.fieldMap
      ? {
          lens_shift_mm: String(result.support.fieldMap.shiftMm),
          frame_mm: `${result.support.fieldMap.widthMm} x ${result.support.fieldMap.heightMm}`,
          ...(result.support.fieldMap.shiftMm
            ? { shift_along: result.support.fieldMap.shiftSide === "long" ? "long side" : "short side" }
            : {}),
        }
      : {}),
    ...(lens.sensorStackSimulation ? { sensor_glass: simulatedGlass(lens.sensorStackSimulation) } : {}),
    station: `${input.focalLengthMm} mm; ${stationDistance}; zoom ${input.zoomT}; focus ${input.focusT}`,
    aperture: [
      input.fNumber ? `selected f/${input.fNumber}` : "selected f-number not recorded",
      `design wide-open f/${designFNumber}`,
      ...(marketedFNumber !== undefined ? [`${marketedLabel} f/${marketedFNumber}`] : []),
    ].join("; "),
    working_f_number: result.workingFNumber === null ? "unavailable" : String(result.workingFNumber),
    ...(result.conjugate?.kind === "finite"
      ? {
          magnification: result.magnification === null ? "unavailable" : String(result.magnification),
          object_distance: `${result.conjugate.objectDistanceMm} mm from ${result.conjugate.distanceReference}`,
        }
      : {}),
    method: result.method === "diffraction" ? "Diffraction-corrected" : "Geometric",
    spectrum: `${result.spectrum}; ${result.support.spectralLines.map((line) => `${line.wavelengthNm} nm (weight ${line.weight})`).join("; ")}`,
    ...(facts.placementWavelengthNm !== null
      ? { field_placement_wavelength: `${facts.placementWavelengthNm} nm` }
      : {}),
    ...(result.spectrum !== preferences.spectrum
      ? {
          preferred_spectrum:
            preferences.spectrum === "single" ? `single; ${preferences.wavelengthNm} nm` : preferences.spectrum,
          spectrum_fallback_reason: input.spectrumNote
            ? mtfNoteText(input.spectrumNote, ENGLISH_WORDS)
            : "not recorded",
        }
      : {}),
    ...(input.diffractionUnavailable
      ? { diffraction_unavailable: mtfNoteText(input.diffractionUnavailable, ENGLISH_WORDS) }
      : {}),
    ...(input.limitations?.length
      ? { model_limits: input.limitations.map((item) => mtfLimitationText(item, ENGLISH_WORDS)).join(" ") }
      : {}),
    ...(lens.isFoldedOptics
      ? {
          shift_sign: "Positive follows the +z image-plane normal and shortens the final leg of a returning beam.",
        }
      : {}),
    focus: focus(result),
    grid_cap: `${preferences.maxGridSize} cells across pupil`,
    reference_image_height: result.geometry
      ? `${result.geometry.referenceHeightMm} mm; ${result.geometry.basis}`
      : "not yet available",
    view:
      preferences.view === "zoom"
        ? "zoom"
        : preferences.view === "aperture"
          ? "aperture"
          : preferences.view === "field"
            ? result.support.fieldMap
              ? "field map"
              : result.support.shiftedSensor
                ? "sensor height"
                : "image height"
            : "spatial frequency",
    ...(preferences.view === "aperture"
      ? {
          aperture_sweep: sweepCaption ?? preferences.comparisonFocus,
          aperture_planes: (input.sweepSamples ?? [])
            .map((sample) => `f/${sample.fNumber}: ${sampleState(sample)}`)
            .join("; "),
        }
      : {}),
    ...(facts.zoomSweep
      ? {
          station: `${(input.sweepSamples ?? []).map((sample) => `${sample.focalLengthMm} mm`).join(" / ")}; infinity`,
          aperture: "each station's own wide-open aperture",
          focus: "selected image-plane policy independently per station",
          working_f_number: "per station",
          reference_image_height: "per station; see sampled image heights",
          zoom_sweep: sweepCaption ?? "Published infinity stations, each wide open; focus independently per station.",
          zoom_stations: (input.sweepSamples ?? [])
            .map((sample) =>
              [
                mtfSweepLabel(sample),
                `zoom ${sample.zoomT}`,
                `f/${sample.fNumber}`,
                sampleState(sample),
                mtfNotesText(sample.result?.support.message ?? [], ENGLISH_WORDS),
                [
                  ...(sample.limitations ?? []).map((item) => mtfLimitationText(item, ENGLISH_WORDS)),
                  ...(sample.notes ?? []).map((note) => mtfNoteText(note, ENGLISH_WORDS)),
                ].join("; "),
              ].join("; "),
            )
            .join(" | "),
        }
      : {}),
    values: input.diagnostic ? "diagnostic estimates included" : "converged band only",
    diffraction_limit: facts.diffractionLimit ? "shown" : "off",
    pixel_pitch: facts.pixelPitchUm ? `${facts.pixelPitchUm} µm` : "off",
    comparison: comparison
      ? `${comparisonAperture}; ${focus(comparison)}`
      : input.comparisonRequested
        ? `${comparisonAperture} not available`
        : "off",
    shared_link: input.link,
    generation_date: facts.date,
    status: facts.partial ? "partial" : "complete",
    disclaimer: ENGLISH_WORDS.msg("mtf.disclaimer"),
  };
}

function captionPlane(focus: MtfResult["focus"]): string {
  if (!focus) return msg("mtfImage.noPlane");
  if (focus.mode === "design") return msg("mtfImage.designPlane");
  return msg(focus.mode === "held" ? "mtfImage.heldPlane" : "mtfImage.bestPlane", {
    shift: mtfShiftLabel(focus.appliedShiftMm),
  });
}

function captionSpectrum({ spectrum, support }: MtfResult): string {
  const wavelengths = support.spectralLines.map(({ wavelengthNm }) => wavelengthNm);
  switch (spectrum) {
    case "reference":
      return msg("mtfImage.reference", { wavelength: wavelengths[0].toFixed(1) });
    case "single":
      return msg("mtfImage.single", { wavelength: wavelengths[0] });
    case "cdf":
      return msg("mtfImage.cdf", {
        lines: wavelengths.length,
        min: Math.min(...wavelengths).toFixed(0),
        max: Math.max(...wavelengths).toFixed(0),
      });
    case "photopic":
      /* The integration range, which its outermost samples lie inside. */
      return msg("mtfImage.photopic", { lines: wavelengths.length, min: 470, max: 650 });
  }
}

/** What a picture's caption says about the aperture, the focal length, the object and the image height. */
function captionStation(input: MtfExportInput, facts: ReturnType<typeof exportFacts>): string[] {
  if (facts.zoomSweep)
    return [
      msg("mtfImage.zoomAperture"),
      (input.sweepSamples ?? []).map((sample) => `${sample.focalLengthMm} mm`).join(" / "),
      msg("mtfImage.infinity"),
    ];
  const { conjugate } = input.result.support;
  const marketed = facts.marketedFNumber;
  return [
    msg("mtfImage.aperture", {
      aperture: input.fNumber ? `f/${formatFNumber(input.fNumber)}` : msg("mtfImage.noAperture"),
      details: displayList([
        msg("mtfImage.designAperture", { fNumber: formatFNumber(facts.designFNumber) }),
        ...(marketed !== undefined
          ? [
              msg(facts.marketedWholeRange ? "mtfImage.catalogAperture" : "mtfImage.marketedAperture", {
                fNumber: formatFNumber(marketed),
              }),
            ]
          : []),
      ]),
    }),
    `${input.focalLengthMm.toFixed(1)} mm`,
    input.result.support.tilt && input.result.tiltedScan
      ? [mtfTiltLabel(input.result.support.tilt), mtfTargetLabel(input.result.tiltedScan.target)].join(" · ")
      : conjugate
        ? msg(conjugate.distanceReference === "image-plane" ? "mtfImage.fromImagePlane" : "mtfImage.fromFirstSurface", {
            distance: conjugate.objectDistanceMm.toFixed(1),
          })
        : msg(!isFiniteOnlyFocus(input.lens) && input.focusT === 0 ? "mtfImage.infinity" : "mtfImage.noDistance"),
    ...(input.result.support.shiftedSensor
      ? [msg("mtf.centerline", { shift: String(input.result.support.shiftedSensor.shiftMm) })]
      : input.result.geometry
        ? [msg("mtfImage.referenceHeight", { height: input.result.geometry.referenceHeightMm.toFixed(2) })]
        : []),
  ];
}

/**
 * Summarize the charted state for a picture, without metadata keys or spectral weights.
 * @param input - same values as `buildMtfExportContext`
 * @returns short logical lines in the page's language
 */
export function buildMtfExportCaption(input: MtfExportInput): MtfExportCaption {
  const { lens, result, preferences, comparison } = input;
  const facts = exportFacts(input);
  const options = [
    facts.placementWavelengthNm !== null && msg("mtfImage.placement", { wavelength: facts.placementWavelengthNm }),
    input.sweep && mtfSweepCaption(input.sweep),
    comparison
      ? msg("mtfImage.compared", { aperture: facts.comparisonAperture, plane: captionPlane(comparison.focus) })
      : input.comparisonRequested && msg("mtfImage.notCompared", { aperture: facts.comparisonAperture }),
    facts.diffractionLimit && msg("mtfImage.limit"),
    !!facts.pixelPitchUm && msg("mtfImage.nyquist", { pitch: facts.pixelPitchUm }),
    input.diagnostic && msg("mtfImage.diagnostic"),
    facts.partial && msg("mtfImage.partial"),
  ].filter((option) => !!option);
  return {
    title: msg("mtfImage.title", { lens: lens.source.name }),
    lines: [
      `${lens.source.name} — ${facts.source.join(", ") || msg("mtfImage.noSource")}`,
      captionStation(input, facts).join(" · "),
      [
        msg(result.method === "diffraction" ? "mtf.method.diffraction" : "mtf.method.geometric"),
        captionSpectrum(result),
        facts.zoomSweep ? msg("mtfImage.zoomPlane") : captionPlane(result.focus),
        msg("mtfImage.gridCap", { cells: preferences.maxGridSize }),
      ].join(" · "),
      ...(options.length ? [options.join(" · ")] : []),
    ],
    link: input.link,
    date: facts.date,
  };
}

/**
 * Describe a chart once for every kind of download.
 * @param input - optical station, displayed results, settings and explicit generation time
 * @returns English metadata, and a caption in the page's language
 */
export function buildMtfExportInfo(input: MtfExportInput): MtfExportInfo {
  return { context: buildMtfExportContext(input), caption: buildMtfExportCaption(input) };
}

/**
 * Keep each context record in one CSV cell so punctuation cannot create formula cells.
 * @param context - ordered export metadata
 * @returns newline-separated single-cell CSV records, without a trailing newline
 */
export function mtfContextBlock(context: MtfExportContext): string {
  return Object.entries(context)
    .map(([key, value]) => {
      // Round only measured context fields; names, links and spectral weights stay verbatim.
      const text = [
        "station",
        "object_distance",
        "spectrum",
        "focus",
        "reference_image_height",
        "comparison",
        "pixel_pitch",
      ].includes(key)
        ? value.replace(
            /(-?\d+(?:\.\d+)?(?:e[+-]?\d+)?) (mm|nm|µm)/gi,
            (_, number: string, unit: string) => `${Number(Number(number).toFixed(6))} ${unit}`,
          )
        : value;
      const line = `# ${key}: ${text}`;
      return /[",\r\n]/.test(line) ? `"${line.replaceAll('"', '""')}"` : line;
    })
    .join("\n");
}
