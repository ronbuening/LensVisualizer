/**
 * Export types — the request, result and neutral lens model shared by the prescription file writers.
 *
 * Reason and note codes cross to the interface, which words them in the page's language. The file text itself is
 * English on every page.
 */

import type { SurfaceInteractionType } from "../../types/optics.js";
import type { PreparedGeometry } from "../types.js";

/** A file format a prescription can be written in. */
export type ExportFormat = "zemax" | "codev" | "oslo" | "csv";

/** Why a format cannot hold a state. Nothing is approximated: a state with a problem has no file in that format. */
export type ExportProblem =
  | "folded-path"
  | "diffractive-surface"
  | "curved-image"
  | "mixed-index-reference"
  | "codev-odd-asphere";

/** Something the file leaves out or states on weaker evidence; the file's own header says the same in English. */
export type ExportNote =
  | "movement-not-written"
  /** No source certifies the object distance: it is the focus slider's, or infinite where the slider's is unusable. */
  | "estimated-object-distance"
  | "field-capped-at-89"
  | "air-aperture-not-written";

/** The state on screen: focus, zoom and aberration control are in `state`, the iris and its f-number beside it. */
export interface ExportRequest {
  state: PreparedGeometry;
  /** Current physical stop radius in mm, stopped down or wide open. */
  stopSemiDiameterMm: number;
  /** Marked f-number of that stop, for the header. */
  fNumber: number;
}

export type ExportResult =
  | { ok: true; text: string; extension: "zmx" | "seq" | "len" | "csv"; notes: readonly ExportNote[] }
  | { ok: false; problems: readonly ExportProblem[] };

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
}

/** One surface in listed order, light travelling toward +z, millimetres. */
export interface ExportSurface {
  label: string;
  /** Signed radius, positive with its centre toward the image; null when flat. */
  radius: number | null;
  conic: number;
  /** Nonzero polynomial terms in ascending power. */
  terms: readonly ExportAsphereTerm[];
  /** Axial step to the next surface, or from the last one to the image. */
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

/** Everything a writer needs, in no format's terms. */
export interface ExportModel {
  request: ExportRequest;
  name: string;
  /** Written wavelengths in nm. The first is the line the source states its indices for. */
  wavelengthsNm: readonly number[];
  /** Name of the first wavelength's line; null when elements state different lines. */
  primaryLine: string | null;
  surfaces: readonly ExportSurface[];
  /** Object plane to first vertex in mm; null for an object at infinity. */
  objectDistanceMm: number | null;
  /** Paraxial focal length of the state, in mm. */
  focalLengthMm: number;
  /** Declared half field at this zoom position in degrees, uncapped. */
  halfFieldDeg: number;
  notes: readonly ExportNote[];
}
