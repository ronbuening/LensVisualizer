/**
 * Type definitions for the theme system.
 */

import type { ElementData } from "./optics.js";

/** Internal color tokens consumed by createTheme closure functions */
export interface ThemeInternalTokens {
  _gridOdd: string;
  _gridEven: string;
  _elemNumApd: string;
  _elemNumStd: string;
  _fillOnApd: string;
  _fillOnStd: string;
  _fillPatent: string;
  _fillInfer: string;
  _fillHighNd: string;
  _fillMidNd: string;
  _fillLowNd: string;
  _strokeOn: string;
  _strokePatent: string;
  _strokeInfer: string;
  _strokeDefault: string;
}

/** Public color tokens exposed on every theme */
/** One field map palette: its ramp for unsigned measures and its diverging ramp for signed ones. */
export interface FieldMapPaletteRamps {
  /** Lowest to highest value. */
  ramp: [string, string, string, string, string];
  /** Negative, neutral at zero, positive. */
  diverging: [string, string, string, string, string];
}

export interface ThemeColorTokens extends ThemeInternalTokens {
  /** Invalid editable fields and authoring errors. */
  error: string;
  bg: string;
  headerBgColor: string;
  headerBgImage: string;
  headerBorder: string;
  panelBg: string;
  panelBorder: string;
  panelDivider: string;
  infoBgActive: string;
  infoBgIdle: string;
  title: string;
  subtitle: string;
  specs: string;
  body: string;
  label: string;
  muted: string;
  value: string;
  propLabel: string;
  focusDist: string;
  focusEndpoint: string;
  sliderTrack: string;
  sliderAccent: string;
  spacingVal: string;
  desc: string;
  apdPatentBg: string;
  apdPatentText: string;
  apdInferBg: string;
  apdInferText: string;
  cementBg: string;
  cementText: string;
  apdNote: string;
  role: string;
  elemType: string;
  legendText: string;
  axis: string;
  rayWarm: string;
  rayCool: string;
  rayOffWarm: string;
  rayOffCool: string;
  rayOffDash: string;
  rayChromR: string;
  rayChromG: string;
  rayChromB: string;
  rayChromV: string;
  chromDispHigh: string;
  chromDispMid: string;
  chromDispLow: string;
  stop: string;
  stopLabel: string;
  pupilEntrance: string;
  pupilExit: string;
  imgLine: string;
  imgLabel: string;
  groupLabel: string;
  doubletLabel: string;
  elemNumActive: string;
  toggleBg: string;
  toggleBorder: string;
  toggleText: string;
  toggleIcon: string;
  toggleActiveBg: string;
  toggleActiveBorder: string;
  toggleActiveText: string;
  toggleInactiveText: string;
  /** Fill, outline and what the swatch stands for, in legend order. */
  legendSwatches: [fill: string, outline: string, id: LegendSwatchId][];
  /**
   * Categorical chart series in fixed slot order (blue, orange, green, violet, magenta), e.g. MTF frequencies.
   * Validated for color-vision separation and 3:1 contrast against `panelBg`; see agent_docs/theme_tokens.md.
   */
  chartSeries: [string, string, string, string, string];
  /** Lens A and lens B wherever a comparison marks or draws the two lenses. */
  compareSeries: [string, string];
  /** Field map colour fill for unsigned measures, lowest to highest value. */
  fieldMapRamp: [string, string, string, string, string];
  /** Field map colour fill for signed measures: negative, neutral at zero, positive. */
  fieldMapDivergingRamp: [string, string, string, string, string];
  /** Alternative field map palettes the reader can pick in place of the two ramps above. */
  fieldMapPalettes: Record<"viridis" | "heat" | "gray", FieldMapPaletteRamps>;
  asphStroke: string;
  asphLabel: string;
  asphStrokeWidth: number;
  asphDiamondFill: string;
  silveredSurfaceStroke: string;
  silveredSurfaceHalo: string;
  silveredSurfaceLabel: string;
  silveredSurfaceStrokeWidth: number;
  silveredSurfaceHaloWidth: number;
  rayWidthScale: number;
  elemStrokeIdle: number;
  elemStrokeActive: number;
  imgLineWidth: number;
  gridStrokeWidth: number;
  selectorBg: string;
  selectorBorder: string;
  selectorText: string;
  selectorHover: string;
  selectorBlur: boolean;
  descBg: string;
  descBorder: string;
  descCodeBg: string;
  descLinkColor: string;
  descH1: string;
  descH2: string;
  descText: string;
  descTableBorder: string;
  descTableHeaderBg: string;
}

/** What a color swatch in the diagram legend stands for; `DiagramLegend` holds the words. */
export type LegendSwatchId = "apdPatent" | "apdInferred" | "highIndex" | "midIndex" | "lowIndex";

/** Complete theme: color tokens + closure-based computed functions */
export interface Theme extends ThemeColorTokens {
  gridDash: (i: number) => string;
  grid: (i: number) => string;
  elemNum: (e: Pick<ElementData, "apd">) => string;
  elemFill: (e: Pick<ElementData, "apd" | "nd">, on: boolean) => string;
  elemStroke: (e: Pick<ElementData, "apd">, on: boolean) => string;
}

export type ThemeVariant = "dark" | "light" | "darkHC" | "lightHC";
