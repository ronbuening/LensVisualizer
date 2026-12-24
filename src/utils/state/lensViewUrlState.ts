/**
 * lensViewUrlState — single source of truth for parsing and building the
 * shareable lens-view query string.
 *
 * Stable params (`focus`, `aberration`, `aperture`, `zoom`, `shift`, `tilt`) are parsed regardless of the
 * `v` version param. v1-gated params (selection, overlay open-state,
 * analysis tab) are only honored when `v=1`; unknown versions silently
 * drop them so older clients do not misread future schemas.
 * Explicit MTF preference sharing is owned by mtfUrlState; it stays outside reducer
 * hydration so an absent override always leaves stored preferences in charge.
 */

import { isAnalysisTabId, type AnalysisPresentation, type LensState, type URLState } from "../../types/state.js";
import { isGroupMovementMode } from "../../types/groupMovement.js";
import { isImageSurfaceSection } from "../../types/imageSurfaceSection.js";
import { MOVEMENT_SHIFT_ENVELOPE_MM, MOVEMENT_TILT_ENVELOPE_DEG } from "../../optics/perspective.js";
import { LENS_KEY_PATTERN } from "../../optics/validation.js";
import { parseSensorStackToken, sensorStackToken } from "./sensorStackToken.js";

type LensViewQueryKey =
  | "focus"
  | "aberration"
  | "aperture"
  | "zoom"
  | "shift"
  | "tilt"
  | "configurationKey"
  | "teleconverterKey"
  | "teleconverterKeyA"
  | "teleconverterKeyB"
  | "sensorStack"
  | "sensorStackA"
  | "sensorStackB"
  | "selectedElementId"
  | "selectedElementIdA"
  | "selectedElementIdB"
  | "glassMapOpen"
  | "chromaticOverlayOpen"
  | "petzvalOverlayOpen"
  | "imageSection"
  | "analysisDrawerOpen"
  | "analysisDrawerTab"
  | "analysisPresentation"
  | "groupMovementOpen"
  | "groupMovementMode"
  | "patentPositions";
type NullableLensViewQueryKey = "focus" | "aberration" | "aperture" | "zoom" | "shift" | "tilt";

export type LensViewQueryState = Partial<
  Omit<Pick<URLState, LensViewQueryKey>, NullableLensViewQueryKey> & {
    [K in NullableLensViewQueryKey]: URLState[K] | null;
  }
>;

export interface BuildLensViewQueryOptions extends LensViewQueryState {
  comparing?: boolean;
}

/** `cmp` values; side by side is the default and is never written. */
const PRESENTATION_BY_PARAM: Record<string, AnalysisPresentation | undefined> = { ov: "overlay" };

/**
 * Canonical list of v1 view-state fields shared by parsing, hydration, and
 * the reducer. To add a new shareable field: extend this list, add the
 * matching `URLState` / `PanelsSlice` entry, and wire build/parse keys.
 */
export const VIEW_STATE_FIELDS = [
  { key: "selectedElementId", default: null as number | null },
  { key: "selectedElementIdA", default: null as number | null },
  { key: "selectedElementIdB", default: null as number | null },
  { key: "glassMapOpen", default: false },
  { key: "chromaticOverlayOpen", default: false },
  { key: "petzvalOverlayOpen", default: false },
  { key: "analysisDrawerOpen", default: false },
  { key: "groupMovementOpen", default: false },
] as const;

export type ViewStateField = (typeof VIEW_STATE_FIELDS)[number];
export type ViewStateFieldKey = ViewStateField["key"];

const DEFAULT_URL_STATE: Partial<URLState> = {
  focus: 0,
  aberration: 0,
  aperture: 0,
  zoom: 0,
  shift: 0,
  tilt: 0,
  selectedElementId: null,
  selectedElementIdA: null,
  selectedElementIdB: null,
  glassMapOpen: false,
  chromaticOverlayOpen: false,
  petzvalOverlayOpen: false,
  imageSection: "long",
  analysisDrawerOpen: false,
  analysisDrawerTab: "aberrations",
  analysisPresentation: "side",
  groupMovementOpen: false,
  groupMovementMode: "focus",
};

function parseNumberParam(params: URLSearchParams, key: string): number | null {
  const value = params.get(key);
  if (value == null || value.trim() === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function parseUnitParam(params: URLSearchParams, key: string): number | null {
  const parsed = parseNumberParam(params, key);
  if (parsed == null) return null;
  return Math.max(0, Math.min(1, parsed));
}

function parseClampedParam(params: URLSearchParams, key: string, [min, max]: [number, number]): number | null {
  const parsed = parseNumberParam(params, key);
  if (parsed == null) return null;
  return Math.max(min, Math.min(max, parsed));
}

function parseZoomParam(params: URLSearchParams): number | null {
  const parsed = parseNumberParam(params, "zoom");
  return parsed != null && parsed > 0 ? parsed : null;
}

function parseElementId(params: URLSearchParams, key: string): number | null {
  const parsed = parseNumberParam(params, key);
  if (parsed == null || !Number.isInteger(parsed) || parsed <= 0) return null;
  return parsed;
}

function parseBooleanParam(params: URLSearchParams, key: string): boolean | undefined {
  const value = params.get(key);
  if (value === "1") return true;
  if (value === "0" || value == null) return false;
  return undefined;
}

/* Syntactic bound only — catalog-aware validation happens at the lens-aware
   boundaries. The shape is the validator's LENS_KEY_PATTERN, which lens and
   teleconverter keys share, so every key the validators accept is
   representable as a `cfg` or `tc` value. */
const CATALOG_KEY_MAX_LENGTH = 128;

function parseCatalogKeyParam(params: URLSearchParams, name: "cfg" | "tc" | "a_tc" | "b_tc"): string | undefined {
  const key = params.get(name);
  if (!key || key.length > CATALOG_KEY_MAX_LENGTH || !LENS_KEY_PATTERN.test(key)) return undefined;
  return key;
}

/** A well-formed camera choice, respelled canonically. Whether the lens can honour it is decided on resolution. */
function parseSensorStackParam(params: URLSearchParams, name: "ss" | "a_ss" | "b_ss"): string | undefined {
  const selection = parseSensorStackToken(params.get(name));
  return selection ? sensorStackToken(selection) : undefined;
}

export function parseLensViewQuery(search: string): LensViewQueryState {
  const params = new URLSearchParams(search);
  const state: LensViewQueryState = {
    focus: parseUnitParam(params, "focus"),
    aberration: parseClampedParam(params, "aberration", [-1, 1]),
    aperture: parseUnitParam(params, "aperture"),
    zoom: parseZoomParam(params),
  };
  const shift = parseClampedParam(params, "shift", MOVEMENT_SHIFT_ENVELOPE_MM);
  const tilt = parseClampedParam(params, "tilt", MOVEMENT_TILT_ENVELOPE_DEG);
  if (shift != null) state.shift = shift;
  if (tilt != null) state.tilt = tilt;

  const version = params.get("v");
  if (version != null && version !== "1") return state;

  const selectedElementId = parseElementId(params, "el");
  const selectedElementIdA = parseElementId(params, "a_el");
  const selectedElementIdB = parseElementId(params, "b_el");
  const glassMapOpen = parseBooleanParam(params, "gm");
  const chromaticOverlayOpen = parseBooleanParam(params, "chr");
  const petzvalOverlayOpen = parseBooleanParam(params, "ptz");
  const imageSection = params.get("ims");
  const analysisDrawerOpen = parseBooleanParam(params, "ad");
  const movementMode = params.get("mv");
  const tab = params.get("tab");
  const presentation = version === "1" ? PRESENTATION_BY_PARAM[params.get("cmp") ?? ""] : undefined;
  const configurationKey = version === "1" ? parseCatalogKeyParam(params, "cfg") : undefined;
  const teleconverterKey = version === "1" ? parseCatalogKeyParam(params, "tc") : undefined;
  const teleconverterKeyA = version === "1" ? parseCatalogKeyParam(params, "a_tc") : undefined;
  const teleconverterKeyB = version === "1" ? parseCatalogKeyParam(params, "b_tc") : undefined;
  const sensorStack = version === "1" ? parseSensorStackParam(params, "ss") : undefined;
  const sensorStackA = version === "1" ? parseSensorStackParam(params, "a_ss") : undefined;
  const sensorStackB = version === "1" ? parseSensorStackParam(params, "b_ss") : undefined;

  if (selectedElementId != null) state.selectedElementId = selectedElementId;
  if (selectedElementIdA != null) state.selectedElementIdA = selectedElementIdA;
  if (selectedElementIdB != null) state.selectedElementIdB = selectedElementIdB;
  if (glassMapOpen !== undefined) state.glassMapOpen = glassMapOpen;
  if (chromaticOverlayOpen !== undefined) state.chromaticOverlayOpen = chromaticOverlayOpen;
  if (petzvalOverlayOpen !== undefined) state.petzvalOverlayOpen = petzvalOverlayOpen;
  if (isImageSurfaceSection(imageSection)) state.imageSection = imageSection;
  if (analysisDrawerOpen !== undefined) state.analysisDrawerOpen = analysisDrawerOpen;
  if (configurationKey) state.configurationKey = configurationKey;
  if (teleconverterKey) state.teleconverterKey = teleconverterKey;
  if (teleconverterKeyA) state.teleconverterKeyA = teleconverterKeyA;
  if (teleconverterKeyB) state.teleconverterKeyB = teleconverterKeyB;
  if (sensorStack) state.sensorStack = sensorStack;
  if (sensorStackA) state.sensorStackA = sensorStackA;
  if (sensorStackB) state.sensorStackB = sensorStackB;
  if (isAnalysisTabId(tab)) state.analysisDrawerTab = tab;
  if (presentation) state.analysisPresentation = presentation;
  if (isGroupMovementMode(movementMode)) {
    state.groupMovementOpen = true;
    state.groupMovementMode = movementMode;
  }
  /* `pp` changes how the slider params are read, so it needs an explicit v=1. It is tri-state: an absent or
     malformed value leaves the key unset and the stored preference in charge. */
  const patentPositions = version === "1" ? params.get("pp") : null;
  if (patentPositions === "1") state.patentPositions = true;
  else if (patentPositions === "0") state.patentPositions = false;

  return state;
}

export function buildLensViewQuery({
  comparing = false,
  zoom,
  focus,
  aperture,
  aberration,
  shift,
  tilt,
  configurationKey,
  teleconverterKey,
  teleconverterKeyA,
  teleconverterKeyB,
  sensorStack,
  sensorStackA,
  sensorStackB,
  selectedElementId,
  selectedElementIdA,
  selectedElementIdB,
  glassMapOpen,
  chromaticOverlayOpen,
  petzvalOverlayOpen,
  imageSection,
  analysisDrawerOpen,
  analysisDrawerTab,
  analysisPresentation,
  groupMovementOpen,
  groupMovementMode,
  patentPositions,
}: BuildLensViewQueryOptions): URLSearchParams {
  const usesV1ViewState =
    (comparing ? selectedElementIdA != null || selectedElementIdB != null : selectedElementId != null) ||
    Boolean(glassMapOpen) ||
    Boolean(chromaticOverlayOpen) ||
    Boolean(petzvalOverlayOpen) ||
    (!comparing && imageSection !== undefined && imageSection !== "long") ||
    Boolean(analysisDrawerOpen) ||
    Boolean(groupMovementOpen) ||
    (!comparing && Boolean(patentPositions)) ||
    (!comparing && Boolean(configurationKey)) ||
    (comparing ? Boolean(teleconverterKeyA) || Boolean(teleconverterKeyB) : Boolean(teleconverterKey)) ||
    (comparing ? Boolean(sensorStackA) || Boolean(sensorStackB) : Boolean(sensorStack));

  const params = new URLSearchParams();
  if (usesV1ViewState) params.set("v", "1");
  if (zoom != null && zoom > 0) params.set("zoom", String(zoom));
  // Preserve exact slider state: rounding normalized values changes restored distances and f-numbers.
  if (focus != null && focus > 0) params.set("focus", String(focus));
  if (!comparing && aberration != null && Math.abs(aberration) > 1e-9) params.set("aberration", String(aberration));
  if (aperture != null && aperture > 0) params.set("aperture", String(aperture));
  if (shift != null && Math.abs(shift) > 1e-9) params.set("shift", String(shift));
  if (tilt != null && Math.abs(tilt) > 1e-9) params.set("tilt", String(tilt));
  if (!comparing && configurationKey) params.set("cfg", configurationKey);
  /* A converter is per-pane identity. A composed system is not a catalog key, so it cannot live in the
     /compare/:slugA/:slugB path the way an optical-configuration variant does. */
  if (!comparing && teleconverterKey) params.set("tc", teleconverterKey);
  if (comparing && teleconverterKeyA) params.set("a_tc", teleconverterKeyA);
  if (comparing && teleconverterKeyB) params.set("b_tc", teleconverterKeyB);
  if (!comparing && sensorStack) params.set("ss", sensorStack);
  if (comparing && sensorStackA) params.set("a_ss", sensorStackA);
  if (comparing && sensorStackB) params.set("b_ss", sensorStackB);

  if (comparing) {
    if (selectedElementIdA != null) params.set("a_el", String(selectedElementIdA));
    if (selectedElementIdB != null) params.set("b_el", String(selectedElementIdB));
  } else if (selectedElementId != null) {
    params.set("el", String(selectedElementId));
  }

  if (glassMapOpen) params.set("gm", "1");
  if (chromaticOverlayOpen) params.set("chr", "1");
  if (petzvalOverlayOpen) params.set("ptz", "1");
  if (!comparing && imageSection && imageSection !== "long") params.set("ims", imageSection);
  if (analysisDrawerOpen) params.set("ad", "1");
  if (analysisDrawerOpen && analysisDrawerTab && analysisDrawerTab !== "aberrations") {
    params.set("tab", analysisDrawerTab);
  }
  /* The presentation belongs to the comparison analysis workspace, so it is written only where that can be open. */
  if (comparing && analysisDrawerOpen && analysisPresentation === "overlay") params.set("cmp", "ov");
  if (groupMovementOpen) params.set("mv", groupMovementMode ?? "focus");
  if (!comparing && patentPositions) params.set("pp", "1");

  return params;
}

export function buildLensViewQueryFromState(state: LensState, zoom: number | null | undefined): URLSearchParams {
  const { comparing } = state.lens;
  const sliders = comparing
    ? {
        focus: state.sharedSliders.sharedFocusT,
        aperture: state.sharedSliders.sharedStopdownT,
        shift: state.sharedSliders.sharedShiftMm,
        tilt: state.sharedSliders.sharedTiltDeg,
      }
    : {
        focus: state.sliders.focusT,
        aberration: state.sliders.aberrationT,
        aperture: state.sliders.stopdownT,
        shift: state.sliders.shiftMm,
        tilt: state.sliders.tiltDeg,
      };

  return buildLensViewQuery({
    comparing,
    ...sliders,
    zoom,
    configurationKey:
      !comparing && state.lens.selectedConfigurationKey !== state.lens.lensKeyA
        ? state.lens.selectedConfigurationKey
        : undefined,
    teleconverterKey: comparing ? undefined : state.lens.teleconverterKeyA,
    teleconverterKeyA: comparing ? state.lens.teleconverterKeyA : undefined,
    teleconverterKeyB: comparing ? state.lens.teleconverterKeyB : undefined,
    sensorStack: comparing ? undefined : state.lens.sensorStackA,
    sensorStackA: comparing ? state.lens.sensorStackA : undefined,
    sensorStackB: comparing ? state.lens.sensorStackB : undefined,
    selectedElementId: state.panels.selectedElementId,
    selectedElementIdA: state.panels.selectedElementIdA,
    selectedElementIdB: state.panels.selectedElementIdB,
    glassMapOpen: state.panels.glassMapOpen,
    chromaticOverlayOpen: state.panels.chromaticOverlayOpen,
    petzvalOverlayOpen: state.panels.petzvalOverlayOpen,
    imageSection: state.panels.imageSection,
    analysisDrawerOpen: state.panels.analysisDrawerOpen,
    analysisDrawerTab: state.panels.analysisDrawerTab,
    analysisPresentation: state.panels.analysisPresentation,
    groupMovementOpen: state.panels.groupMovementOpen,
    groupMovementMode: state.panels.groupMovementMode,
    patentPositions: comparing ? undefined : state.panels.patentPositions,
  });
}

export function lensViewQueryToUrlState(state: LensViewQueryState, includeViewDefaults = false): Partial<URLState> {
  const urlState: Partial<URLState> = includeViewDefaults ? { ...DEFAULT_URL_STATE } : {};
  if (state.focus != null) urlState.focus = state.focus;
  if (state.aberration != null) urlState.aberration = state.aberration;
  if (state.aperture != null) urlState.aperture = state.aperture;
  if (state.zoom != null) urlState.zoom = state.zoom;
  if (state.shift != null) urlState.shift = state.shift;
  if (state.tilt != null) urlState.tilt = state.tilt;
  if (state.configurationKey) urlState.configurationKey = state.configurationKey;
  if (state.teleconverterKey) urlState.teleconverterKey = state.teleconverterKey;
  if (state.teleconverterKeyA) urlState.teleconverterKeyA = state.teleconverterKeyA;
  if (state.teleconverterKeyB) urlState.teleconverterKeyB = state.teleconverterKeyB;
  if (state.sensorStack) urlState.sensorStack = state.sensorStack;
  if (state.sensorStackA) urlState.sensorStackA = state.sensorStackA;
  if (state.sensorStackB) urlState.sensorStackB = state.sensorStackB;
  for (const { key, default: fallback } of VIEW_STATE_FIELDS) {
    if (includeViewDefaults || key in state) {
      (urlState as Record<string, unknown>)[key] = state[key] ?? fallback;
    }
  }
  if (state.analysisDrawerTab) urlState.analysisDrawerTab = state.analysisDrawerTab;
  if (state.groupMovementMode) urlState.groupMovementMode = state.groupMovementMode;
  if (state.imageSection) urlState.imageSection = state.imageSection;
  if (state.analysisPresentation) urlState.analysisPresentation = state.analysisPresentation;
  /* No view default: a preference-backed flag must survive a URL that does not mention it. */
  if (state.patentPositions !== undefined) urlState.patentPositions = state.patentPositions;
  return urlState;
}
