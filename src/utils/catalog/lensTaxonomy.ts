/**
 * Canonical lens catalog taxonomy.
 *
 * Lens data files store stable ids from this module rather than free-typed
 * display labels. That keeps catalog filters and image-field analysis working
 * from the same vocabulary.
 *
 * Mount and image-format ids also become `/mounts/:mountId` and
 * `/formats/:formatId` route params, so each id must be a single URL path
 * segment (lowercase slug, no "/"). Renaming an id needs a 301 in
 * `public/_redirects` for the old page URL.
 */

export const LENS_MOUNTS = [
  { id: "agfa-ambi-silette", label: "Agfa Ambi Silette", sortOrder: 50 },
  { id: "agfa-ambiflex", label: "Agfa Ambiflex / Agfaflex", sortOrder: 52 },
  { id: "alpa", label: "ALPA (35 mm SLR)", sortOrder: 55 },
  { id: "argus-c", label: "Argus C-series", sortOrder: 57 },
  { id: "arri-pl", label: "ARRI PL", sortOrder: 60 },
  { id: "arri-standard", label: "ARRI Standard", sortOrder: 65 },
  { id: "c-mount", label: "C-mount", sortOrder: 70 },
  { id: "d-mount", label: "D-mount", sortOrder: 75 },
  { id: "canon-ef", label: "Canon EF", sortOrder: 100 },
  { id: "canon-ef-s", label: "Canon EF-S", sortOrder: 103 },
  { id: "canon-ef-m", label: "Canon EF-M", sortOrder: 105 },
  { id: "canon-fd", label: "Canon FD", sortOrder: 110 },
  { id: "canon-fl", label: "Canon FL", sortOrder: 115 },
  { id: "canon-r", label: "Canon R", sortOrder: 120 },
  { id: "canon-rf", label: "Canon RF", sortOrder: 125 },
  { id: "canon-7-bayonet", label: "Canon 7 bayonet", sortOrder: 127 },
  { id: "contax-645", label: "Contax 645", sortOrder: 150 },
  { id: "contax-g", label: "Contax G", sortOrder: 160 },
  { id: "contax-n", label: "Contax N", sortOrder: 170 },
  { id: "contax-rf", label: "Contax RF", sortOrder: 180 },
  { id: "zeiss-contaflex", label: "Zeiss Contaflex", sortOrder: 183 },
  { id: "zeiss-contarex", label: "Zeiss Contarex", sortOrder: 185 },
  { id: "dkl", label: "DKL / Deckel", sortOrder: 190 },
  { id: "exakta", label: "Exakta", sortOrder: 195 },
  { id: "fujifilm-x", label: "Fujifilm X", sortOrder: 200 },
  { id: "fujica-x", label: "Fujica X", sortOrder: 205 },
  { id: "fujifilm-g", label: "Fujifilm G", sortOrder: 210 },
  { id: "fuji-g690", label: "Fuji G690", sortOrder: 220 },
  { id: "fuji-gx680", label: "Fuji GX680", sortOrder: 230 },
  { id: "graflex-xl", label: "Graflex XL", sortOrder: 240 },
  { id: "hasselblad-h", label: "Hasselblad H", sortOrder: 250 },
  { id: "hasselblad-v", label: "Hasselblad V", sortOrder: 260 },
  { id: "hasselblad-xcd", label: "Hasselblad XCD", sortOrder: 270 },
  { id: "xpan", label: "Hasselblad XPan / Fujifilm TX", sortOrder: 280 },
  { id: "konica-ar", label: "Konica AR", sortOrder: 285 },
  { id: "konica-f", label: "Konica F", sortOrder: 290 },
  { id: "leica-ltm", label: "Leica LTM / M39", sortOrder: 300 },
  { id: "leica-m", label: "Leica M", sortOrder: 310 },
  { id: "leica-visoflex", label: "Leica Visoflex", sortOrder: 315 },
  { id: "leica-r", label: "Leica R", sortOrder: 320 },
  { id: "leica-s", label: "Leica S", sortOrder: 330 },
  { id: "l-mount", label: "L-Mount", sortOrder: 340 },
  { id: "m42", label: "M42", sortOrder: 350 },
  { id: "mamiya-6", label: "Mamiya 6", sortOrder: 360 },
  { id: "mamiya-7", label: "Mamiya 7", sortOrder: 365 },
  { id: "mamiya-645", label: "Mamiya 645", sortOrder: 370 },
  { id: "mamiya-nc", label: "Mamiya NC", sortOrder: 375 },
  { id: "mamiya-rb67", label: "Mamiya RB67", sortOrder: 380 },
  { id: "mamiya-rz67", label: "Mamiya RZ67", sortOrder: 385 },
  { id: "mamiya-ze", label: "Mamiya ZE", sortOrder: 390 },
  { id: "minolta-sr", label: "Minolta SR", sortOrder: 400 },
  { id: "minolta-v", label: "Minolta V", sortOrder: 410 },
  { id: "miranda-bayonet", label: "Miranda Bayonet", sortOrder: 420 },
  { id: "nikon-1", label: "Nikon 1", sortOrder: 490 },
  { id: "nikon-f", label: "Nikon F", sortOrder: 500 },
  { id: "nikon-ix", label: "Nikon IX", sortOrder: 502 },
  { id: "nikonos", label: "Nikonos", sortOrder: 503 },
  { id: "nikonos-rs", label: "Nikonos RS", sortOrder: 504 },
  { id: "nikon-s", label: "Nikon S", sortOrder: 505 },
  { id: "nikon-z", label: "Nikon Z", sortOrder: 510 },
  { id: "four-thirds", label: "Four Thirds", sortOrder: 580 },
  { id: "micro-four-thirds", label: "Micro Four Thirds", sortOrder: 590 },
  { id: "olympus-om", label: "Olympus OM", sortOrder: 600 },
  { id: "olympus-pen-f", label: "Olympus Pen F", sortOrder: 610 },
  { id: "pentax-110", label: "Pentax 110", sortOrder: 700 },
  { id: "pentax-645", label: "Pentax 645", sortOrder: 705 },
  { id: "pentax-67", label: "Pentax 67", sortOrder: 708 },
  { id: "pentax-k", label: "Pentax K", sortOrder: 710 },
  { id: "pentax-q", label: "Pentax Q", sortOrder: 720 },
  { id: "pentacon-six", label: "Pentacon Six / Praktisix", sortOrder: 725 },
  { id: "pentina", label: "Pentina", sortOrder: 727 },
  { id: "petri-breech-lock", label: "Petri Breech-lock", sortOrder: 729 },
  { id: "praktina", label: "Praktina", sortOrder: 730 },
  { id: "praktica-b", label: "Praktica B", sortOrder: 735 },
  { id: "rollei-6000", label: "Rollei 6000", sortOrder: 740 },
  { id: "rollei-qbm", label: "Rollei QBM", sortOrder: 750 },
  { id: "samsung-nx", label: "Samsung NX", sortOrder: 760 },
  { id: "samsung-nx-mini", label: "Samsung NX Mini", sortOrder: 765 },
  { id: "sigma-sa", label: "Sigma SA", sortOrder: 770 },
  { id: "sony-a", label: "Sony A", sortOrder: 800 },
  { id: "sony-fe", label: "Sony E", sortOrder: 810 },
  { id: "voigtlander-prominent", label: "Voigtländer Prominent", sortOrder: 830 },
  { id: "werra", label: "Werra", sortOrder: 840 },
  { id: "wrayflex", label: "Wrayflex", sortOrder: 845 },
  { id: "bronica-etr", label: "Zenza Bronica ETR", sortOrder: 850 },
  { id: "bronica-gs", label: "Zenza Bronica GS", sortOrder: 860 },
  { id: "bronica-sq", label: "Zenza Bronica SQ", sortOrder: 870 },
  { id: "contax-yashica", label: "Contax / Yashica", sortOrder: 880 },
  { id: "large-format-lens-board", label: "Large-format Lens Board", sortOrder: 895 },
  { id: "projection-lens", label: "Projection", sortOrder: 896 },
  { id: "enlarging-lens", label: "Enlarging Lens", sortOrder: 897 },
  { id: "fixed-lens-camera", label: "Fixed-lens Camera", sortOrder: 900 },
] as const;

export type LensMountId = (typeof LENS_MOUNTS)[number]["id"];

export interface LensMountMetadata {
  id: LensMountId;
  label: string;
  sortOrder: number;
}

/**
 * Index taxonomy rows by id in a null-prototype table. Ids reach these tables from lens data and URLs, so an
 * inherited name such as `constructor` or `__proto__` must miss like any other unknown id.
 */
function idTable<Row extends { id: string }>(rows: readonly Row[]): Record<string, Row> {
  const table = Object.create(null) as Record<string, Row>;
  for (const row of rows) table[row.id] = row;
  return table;
}

export const LENS_MOUNT_BY_ID = idTable<LensMountMetadata>(LENS_MOUNTS) as Record<LensMountId, LensMountMetadata>;

export function isLensMountId(value: unknown): value is LensMountId {
  return typeof value === "string" && Object.hasOwn(LENS_MOUNT_BY_ID, value);
}

/** Mount metadata for a canonical id; undefined for anything else, so callers can skip it. */
export function lensMountMetadata(value: unknown): LensMountMetadata | undefined {
  return isLensMountId(value) ? LENS_MOUNT_BY_ID[value] : undefined;
}

export const IMAGE_FORMATS = [
  {
    id: "normal-8",
    label: "Normal 8",
    widthMm: 4.9,
    heightMm: 3.6,
    diagonalMm: Math.hypot(4.9, 3.6),
    aspectRatio: 4.9 / 3.6,
    sortOrder: 90,
  },
  {
    id: "super-8",
    label: "Super 8",
    widthMm: 5.69,
    heightMm: 4.22,
    diagonalMm: Math.hypot(5.69, 4.22),
    aspectRatio: 5.69 / 4.22,
    sortOrder: 95,
  },
  {
    id: "16mm-cinema",
    label: "16 mm cinema",
    widthMm: 10.26,
    heightMm: 7.49,
    diagonalMm: 12.7,
    aspectRatio: 10.26 / 7.49,
    sortOrder: 145,
  },
  {
    id: "35mm-cinema",
    label: "35 mm cinema (22 × 16 mm)",
    widthMm: 22,
    heightMm: 16,
    diagonalMm: 27.2,
    aspectRatio: 22 / 16,
    sortOrder: 195,
  },
  {
    id: "110",
    label: "110",
    widthMm: 17,
    heightMm: 13,
    diagonalMm: 21.4,
    aspectRatio: 17 / 13,
    sortOrder: 100,
  },
  {
    // Nominal frame dimensions and sources: LENS_MOUNT_FORMAT_OPTIONS.md.
    id: "1-2.7-inch-type",
    label: "1/2.7-inch type",
    widthMm: 5.371,
    heightMm: 4.035,
    diagonalMm: Math.hypot(5.371, 4.035),
    aspectRatio: 5.371 / 4.035,
    sortOrder: 105,
  },
  {
    // Nominal active area: 4032 × 3024 pixels at 1.4 µm (Galaxy S9).
    // Sources and derivation: LENS_MOUNT_FORMAT_OPTIONS.md.
    id: "1-2.55-inch-type",
    label: "1/2.55-inch type",
    widthMm: 5.6448,
    heightMm: 4.2336,
    diagonalMm: 7.056,
    aspectRatio: 4 / 3,
    sortOrder: 110,
  },
  {
    id: "1-2.3-inch-type",
    label: "1/2.3-inch type",
    widthMm: 6.17,
    heightMm: 4.55,
    diagonalMm: 7.67,
    aspectRatio: 6.17 / 4.55,
    sortOrder: 120,
  },
  {
    // Nominal frame dimensions and sources: LENS_MOUNT_FORMAT_OPTIONS.md.
    id: "1-1.8-inch-type",
    label: "1/1.8-inch type",
    widthMm: 7.176,
    heightMm: 5.319,
    diagonalMm: Math.hypot(7.176, 5.319),
    aspectRatio: 7.176 / 5.319,
    sortOrder: 125,
  },
  {
    id: "1-1.7-inch-type",
    label: "1/1.7-inch type",
    widthMm: 7.44,
    heightMm: 5.58,
    diagonalMm: 9.3,
    aspectRatio: 4 / 3,
    sortOrder: 130,
  },
  {
    // Nominal frame dimensions and sources: LENS_MOUNT_FORMAT_OPTIONS.md.
    id: "2-3-inch-type",
    label: "2/3-inch type",
    widthMm: 8.8,
    heightMm: 6.6,
    diagonalMm: Math.hypot(8.8, 6.6),
    aspectRatio: 8.8 / 6.6,
    sortOrder: 140,
  },
  {
    id: "1-inch-type",
    label: "1-inch type / Nikon CX",
    widthMm: 13.2,
    heightMm: 8.8,
    diagonalMm: 15.86,
    aspectRatio: 3 / 2,
    sortOrder: 150,
  },
  {
    // Nominal frame dimensions and sources: LENS_MOUNT_FORMAT_OPTIONS.md.
    id: "1.25-inch-tube",
    label: "1¼-inch television tube",
    widthMm: 16,
    heightMm: 12,
    diagonalMm: Math.hypot(16, 12),
    aspectRatio: 16 / 12,
    sortOrder: 170,
  },
  {
    id: "four-thirds",
    label: "Four Thirds",
    widthMm: 17.3,
    heightMm: 13,
    diagonalMm: 21.64,
    aspectRatio: 4 / 3,
    sortOrder: 180,
  },
  {
    // Nominal frame dimensions and sources: LENS_MOUNT_FORMAT_OPTIONS.md.
    id: "1.5-inch-type",
    label: "1.5-inch type",
    widthMm: 18.7,
    heightMm: 14,
    diagonalMm: Math.hypot(18.7, 14),
    aspectRatio: 18.7 / 14,
    sortOrder: 190,
  },
  {
    // Nominal frame dimensions and sources: LENS_MOUNT_FORMAT_OPTIONS.md.
    id: "super-35-cinema",
    label: "Super 35 cinema (24.9 × 18.7 mm)",
    widthMm: 24.9,
    heightMm: 18.7,
    diagonalMm: Math.hypot(24.9, 18.7),
    aspectRatio: 24.9 / 18.7,
    sortOrder: 196,
  },
  {
    // Nominal frame dimensions and sources: LENS_MOUNT_FORMAT_OPTIONS.md.
    id: "super-35-1.9",
    label: "Super 35 digital (26.2 × 13.8 mm)",
    widthMm: 26.2,
    heightMm: 13.8,
    diagonalMm: Math.hypot(26.2, 13.8),
    aspectRatio: 26.2 / 13.8,
    sortOrder: 197,
  },
  {
    id: "aps-c",
    label: "APS-C",
    widthMm: 23.6,
    heightMm: 15.7,
    diagonalMm: 28.35,
    aspectRatio: 23.6 / 15.7,
    sortOrder: 200,
  },
  {
    id: "aps-film",
    label: "APS film",
    widthMm: 30.2,
    heightMm: 16.7,
    diagonalMm: 34.51,
    aspectRatio: 30.2 / 16.7,
    sortOrder: 220,
  },
  {
    id: "half-frame-135",
    label: "Half-frame 135",
    widthMm: 24,
    heightMm: 18,
    diagonalMm: 30,
    aspectRatio: 4 / 3,
    sortOrder: 250,
  },
  {
    // Reference frame 26.5 × 26.5 mm, the size printed on Petri's optical data sheet for a 34 mm f/2.8 lens.
    id: "126",
    label: "126",
    widthMm: 26.5,
    heightMm: 26.5,
    diagonalMm: Math.hypot(26.5, 26.5),
    aspectRatio: 1,
    sortOrder: 280,
  },
  {
    id: "135-full-frame",
    label: "135 / Full-frame",
    widthMm: 36,
    heightMm: 24,
    diagonalMm: 43.3,
    aspectRatio: 3 / 2,
    sortOrder: 300,
  },
  {
    id: "135-panoramic",
    label: "135 panoramic",
    widthMm: 65,
    heightMm: 24,
    diagonalMm: 69.3,
    aspectRatio: 65 / 24,
    sortOrder: 320,
  },
  {
    id: "44x33",
    label: "44x33 digital medium format",
    widthMm: 43.8,
    heightMm: 32.9,
    diagonalMm: 54.78,
    aspectRatio: 43.8 / 32.9,
    sortOrder: 450,
  },
  {
    id: "leica-s-45x30",
    label: "Leica S 45x30",
    widthMm: 45,
    heightMm: 30,
    diagonalMm: 54.08,
    aspectRatio: 3 / 2,
    sortOrder: 470,
  },
  {
    id: "645",
    label: "6x4.5",
    widthMm: 56,
    heightMm: 41.5,
    diagonalMm: 69.7,
    aspectRatio: 56 / 41.5,
    sortOrder: 500,
  },
  {
    id: "6x6",
    label: "6x6",
    widthMm: 56,
    heightMm: 56,
    diagonalMm: 79.2,
    aspectRatio: 1,
    sortOrder: 520,
  },
  {
    id: "6x7",
    label: "6x7",
    widthMm: 70,
    heightMm: 56,
    diagonalMm: 89.6,
    aspectRatio: 70 / 56,
    sortOrder: 540,
  },
  {
    id: "6x8",
    label: "6x8",
    widthMm: 76,
    heightMm: 56,
    diagonalMm: 94.4,
    aspectRatio: 76 / 56,
    sortOrder: 550,
  },
  {
    id: "6x9",
    label: "6x9",
    widthMm: 84,
    heightMm: 56,
    diagonalMm: 101,
    aspectRatio: 84 / 56,
    sortOrder: 560,
  },
  {
    id: "quarter-plate",
    label: "Quarter-plate",
    widthMm: 107.95,
    heightMm: 82.55,
    diagonalMm: 135.9,
    aspectRatio: 17 / 13,
    sortOrder: 650,
  },
  {
    id: "4x5",
    label: "4x5",
    widthMm: 127,
    heightMm: 101.6,
    diagonalMm: 162.6,
    aspectRatio: 5 / 4,
    sortOrder: 700,
  },
  {
    id: "5x7",
    label: "5x7",
    widthMm: 177.8,
    heightMm: 127,
    diagonalMm: 218.5,
    aspectRatio: 7 / 5,
    sortOrder: 720,
  },
  {
    id: "8x10",
    label: "8x10",
    widthMm: 254,
    heightMm: 203.2,
    diagonalMm: 325.3,
    aspectRatio: 5 / 4,
    sortOrder: 740,
  },
] as const;

export type ImageFormatId = (typeof IMAGE_FORMATS)[number]["id"];

export interface ImageFormatMetadata {
  id: ImageFormatId;
  label: string;
  widthMm: number;
  heightMm: number;
  diagonalMm: number;
  aspectRatio: number;
  sortOrder: number;
}

export const IMAGE_FORMAT_BY_ID = idTable<ImageFormatMetadata>(IMAGE_FORMATS) as Record<
  ImageFormatId,
  ImageFormatMetadata
>;

export const DEFAULT_IMAGE_FORMAT_ID: ImageFormatId = "135-full-frame";

export function isImageFormatId(value: unknown): value is ImageFormatId {
  return typeof value === "string" && Object.hasOwn(IMAGE_FORMAT_BY_ID, value);
}

/** Format metadata for a canonical id; undefined for anything else, so callers can skip it. */
export function imageFormatMetadata(value: unknown): ImageFormatMetadata | undefined {
  return isImageFormatId(value) ? IMAGE_FORMAT_BY_ID[value] : undefined;
}

export function resolveImageFormatMetadata(value: unknown): ImageFormatMetadata {
  return imageFormatMetadata(value) ?? IMAGE_FORMAT_BY_ID[DEFAULT_IMAGE_FORMAT_ID];
}
