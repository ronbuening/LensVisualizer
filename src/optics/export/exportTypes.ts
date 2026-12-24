/**
 * Export types — the request, result and neutral lens model shared by the prescription file writers.
 *
 * Reason and note codes cross to the interface, which words them in the page's language. The file text itself is
 * English on every page.
 */

import type { SurfaceInteractionType } from "../../types/optics.js";
import type { PreparedGeometry } from "../types.js";

/** A lens-file format. It holds one position; the surface table (`exportPrescriptionTable`) holds them all. */
export type ExportFormat = "zemax" | "codev" | "oslo";

/** Why a format cannot hold a lens. Nothing is approximated: a lens with a problem has no file in that format. */
export type ExportProblem =
  | "folded-path"
  | "diffractive-surface"
  | "curved-image"
  | "mixed-index-reference"
  | "codev-odd-asphere";

/** Something the file leaves out or states on weaker evidence; the file's own header says the same in English. */
export type ExportNote =
  | "movement-not-written"
  /** The gaps are published but no source certifies the object distance, so it is the focus slider's. */
  | "estimated-object-distance"
  | "field-capped-at-89"
  | "air-aperture-not-written";

/**
 * A zoom and focus station the source publishes: wide open, with the aberration-control ring at neutral. Only these
 * can be exported. Take one from `exportPositions`; a position between stations would hold interpolated gaps.
 */
export interface ExportPosition {
  /** States the position in file names and table headings, unique within the lens: `24.8mm-inf`, or `0.38m` on a prime. */
  readonly name: string;
  /** Index into the lens's zoom stations; 0 for a prime. */
  readonly zoomIndex: number;
  /** Index into the focus keyframes; 0 is the far or fixed state. */
  readonly focusIndex: number;
  readonly zoomT: number;
  readonly focusT: number;
  /** Authored focal length of the zoom station in mm; the lens EFL for a prime. */
  readonly focalLengthMm: number;
  /** Wide-open f-number at the station. */
  readonly fNumber: number;
  /** Object-to-image distance in metres, as the viewer labels the station; null at infinity. */
  readonly distanceM: number | null;
  /** Object plane to first vertex in mm; null at infinity. */
  readonly objectDistanceMm: number | null;
  /** Whether the object distance is the source's. True at infinity; false where it is the focus slider's. */
  readonly distanceCertified: boolean;
}

/** One file to hand to the reader. */
export interface ExportedFile {
  fileName: string;
  text: string;
  notes: readonly ExportNote[];
}

export type ExportResult = ({ ok: true } & ExportedFile) | { ok: false; problems: readonly ExportProblem[] };

/* ── Neutral model ── */

/** One polynomial term A_n·r^n of a surface's sag; `coefficient` is in mm^(1−n). */
export interface ExportAsphereTerm {
  power: number;
  coefficient: number;
}

/** The medium after a surface. Air is `null` on the surface. */
export interface ExportMedium {
  /** Element name, or a plain phrase for a medium that belongs to no element, such as a cement layer. */
  name: string;
  /** Catalog name as authored: a comment, never the source of an index. */
  glass: string | null;
  /** Indices at the model's `wavelengthsNm`, in that order. */
  indices: readonly number[];
  /** Indices at the d, F, C and g lines, whatever line the source states: Zemax and the Abbe number need these. */
  modelIndices: readonly [number, number, number, number];
  /** Index at any wavelength in nm from the g to the C line, for a format that takes a dispersion formula. */
  indexAt: (nm: number) => number;
}

/** One surface at one position, in listed order, light travelling toward +z, millimetres. */
export interface ExportSurface {
  label: string;
  /** Signed radius, positive with its centre toward the image; null when flat. */
  radius: number | null;
  conic: number;
  /** Nonzero polynomial terms in ascending power. */
  terms: readonly ExportAsphereTerm[];
  /**
   * Axial step to the next surface, or from the last one to the image. Negative only on folded paths, and around an air
   * aperture whose plane lies outside its gap, which only the table holds.
   */
  thickness: number;
  /** Clear radius a ray meets; the drawn radius where `clips` is false. */
  semiDiameter: number;
  /** False on a cover plate whose rim this site generated: the file must not stop rays there. */
  clips: boolean;
  isStop: boolean;
  medium: ExportMedium | null;
  /** The source's index of the medium at its own element's line; 1 for air. */
  statedIndex: number;
  /** Spectral line of `statedIndex`; null for air. */
  statedLine: string | null;
  /** What light does here; only a CSV can hold anything but `refract`. */
  interaction: SurfaceInteractionType | "diffract";
  /** Radius of a central hole in mm; 0 without one. */
  innerSemiDiameter: number;
}

/** Everything a writer needs about one position, in no format's terms. */
export interface ExportModel {
  /** Prepared geometry of the position: published gaps, neutral aberration control. */
  state: PreparedGeometry;
  position: ExportPosition;
  /** Wide-open stop radius of the zoom station in mm. */
  stopSemiDiameterMm: number;
  name: string;
  /** Written wavelengths in nm. The first is the line the source states its indices for. */
  wavelengthsNm: readonly number[];
  /** Name of the first wavelength's line; null when elements state different lines. */
  primaryLine: string | null;
  surfaces: readonly ExportSurface[];
  /** Paraxial focal length of the state, in mm. */
  focalLengthMm: number;
  /** Declared half field at this zoom station in degrees, uncapped. */
  halfFieldDeg: number;
  notes: readonly ExportNote[];
}
