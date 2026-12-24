import type { Message } from "../../types.js";

/** Labels shared by the charts and readouts of several analysis tabs. */
export const charts = {
  "charts.calculating": "Calculating…",
  "charts.notAvailable": "n/a",
  "charts.unavailable": "unavailable",
  "charts.unavailableTile": "Unavailable",
  "charts.insufficientData": "Insufficient data",
  /* Ends a sentence that was put together from a list. */
  "charts.sentence": "{text}.",
  "charts.center": "Center",
  "charts.infinity": "Infinity",
  /* Horizontal and vertical chart axes. */
  "charts.fieldAngle": "Field angle (°)",
  "charts.fieldPosition": "Field position across current half-field",
  "charts.towardSensor": "Toward sensor",
  "charts.towardLens": "Toward lens",
  "charts.focusFromPlane": "Focus shift from image plane (mm)",
  "charts.focusFromSurface": "Focus shift from image surface (mm)",
  "charts.focusFromZone": "Annulus-zone focus shift (mm)",
  /* The zero line of a focus chart. */
  "charts.currentImagePlane": "Current image plane",
  "charts.imageSurface": "Image surface",
  "charts.axialZoneDatum": "Axial zone datum",
  /* What a curve or a ray is measured from. */
  "charts.chiefRay": "Chief ray",
  "charts.annulusReference": "Annulus reference",
  "charts.pupilCenter": "Pupil center",
  /* Short labels in capitals beside a number. */
  "charts.fields": "FIELDS",
  "charts.field": "FIELD",
  "charts.valid": "VALID",
  "charts.coverage": "Coverage",
  "charts.signedSamples": "signed samples usable",
  "charts.signedPositions": "signed sensor positions",
  /* Where a blur disk is brightest. */
  "charts.edgeBright": "edge-bright",
  "charts.centerBright": "center-bright",
  "charts.neutral": "neutral",
  /* Focal length as focus changes. */
  "charts.narrowerFov": "narrower FOV",
  "charts.widerFov": "wider FOV",
  "charts.negligible": "negligible",
  "charts.breathing": "Breathing",
  "charts.breathingNoted": "({change})",
} as const satisfies Record<`charts.${string}`, Message>;
