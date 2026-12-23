/**
 * Lens index catalog helpers — catalog-derived filter bounds, grouping, and
 * formatting logic for the /lenses route.
 *
 * The route and filter UI both depend on the same catalog semantics. Keeping
 * those pure helpers here makes the page component read like composition
 * instead of a 1000-line mix of SEO, state, and grouping math.
 */

import {
  ALL_SUMMARY_KEYS,
  SUMMARY_KEYS,
  DEBUG_SUMMARY_KEYS,
  LENS_SUMMARIES,
} from "../../utils/catalog/lensSummaries.js";
import { deriveMaker } from "../../utils/catalog/lensMetadata.js";
import { sourceDocumentKind } from "../../utils/catalog/lensPatentMetadata.js";
import {
  IMAGE_FORMAT_BY_ID,
  LENS_MOUNT_BY_ID,
  imageFormatMetadata,
  lensMountMetadata,
} from "../../utils/catalog/lensTaxonomy.js";
import type {
  CatalogLensEntry,
  CustomFilterState,
  FilterBounds,
  FocalSubGroup,
  ImageFormatGroup,
  ImageFormatOption,
  LensSourceKind,
  SourceKindOption,
  LensIndexViewMode,
  MakerGroup,
  MakerOption,
  MountGroup,
  MountOption,
  NumericFilterField,
  PatentPartyGroup,
  PrimeZoomSection,
  YearGroup,
} from "./types.js";
import type { LensSummary } from "../../utils/catalog/lensSummaries.js";
import type { ImageFormatId, LensMountId } from "../../utils/catalog/lensTaxonomy.js";
import { decadeGroup } from "./patentDecades.js";
import { catalogCollator } from "../../utils/catalog/collation.js";
import { groupByNamedParty } from "../../utils/catalog/groupByNamedParty.js";
import { hasProductionMatch } from "../../utils/catalog/lensProductionMatch.js";
import { msg } from "../../i18n/msg.js";
import { imageFormatLabel, mountLabel } from "../../i18n/taxonomyLabels.js";

/* Ids are part of public `#group-focal-…` links and spell the English labels; keep them when a label changes. */
const FOCAL_BUCKETS: ReadonlyArray<{ id: string; label: string; maxFl: number }> = [
  { id: "ultrawide-24mm", label: msg("library.focal.ultrawide"), maxFl: 24 },
  { id: "wide-25-39mm", label: msg("library.focal.wide"), maxFl: 39 },
  { id: "normal-40-60mm", label: msg("library.focal.normal"), maxFl: 60 },
  { id: "short-tele-61-99mm", label: msg("library.focal.shortTele"), maxFl: 99 },
  { id: "mid-tele-100-199mm", label: msg("library.focal.midTele"), maxFl: 199 },
  { id: "ultra-tele-200mm", label: msg("library.focal.ultraTele"), maxFl: Infinity },
];

const UNKNOWN_FOCAL_BUCKET = { id: "unknown-focal-length", label: msg("library.focal.unknown") };

function focalBucketId(fl: number): string {
  // The labels name whole millimetres, so a 24.2 mm lens belongs with 24 mm.
  const rounded = Math.round(fl);
  for (const { id, maxFl } of FOCAL_BUCKETS) {
    if (rounded <= maxFl) return id;
  }
  return FOCAL_BUCKETS[FOCAL_BUCKETS.length - 1].id;
}

function lensFocalRange(data: LensSummary): [number, number] | null {
  const fl = data.focalLengthMarketing;
  if (fl === undefined || fl === null) return null;
  if (Array.isArray(fl)) return [Math.min(fl[0], fl[1]), Math.max(fl[0], fl[1])];
  return [fl, fl];
}

function isZoomLens(data: LensSummary): boolean {
  return Array.isArray(data.focalLengthMarketing);
}

function groupingFocalLength(data: LensSummary): number | null {
  const range = lensFocalRange(data);
  return range ? range[0] : null;
}

function lensAperture(data: LensSummary): number | null {
  if (data.apertureMarketing !== undefined) return data.apertureMarketing;
  if (data.apertureDesign !== undefined) return data.apertureDesign;
  if (Array.isArray(data.nominalFno)) return Math.min(...data.nominalFno);
  return data.nominalFno ?? null;
}

/** Source kinds in filter order, with their chip labels. */
export const SOURCE_KIND_LABELS: Readonly<Record<LensSourceKind, string>> = {
  patent: msg("library.source.patent"),
  "maker-document": msg("library.source.makerDocument"),
  literature: msg("library.source.literature"),
};
export const SOURCE_KIND_ORDER = Object.keys(SOURCE_KIND_LABELS) as LensSourceKind[];

/** Whether a string names a lens source kind. */
export function isLensSourceKind(value: string): value is LensSourceKind {
  return Object.hasOwn(SOURCE_KIND_LABELS, value);
}

/** The kind of document a lens comes from: a patent, its maker's own document, or published literature. */
export function lensSourceKind(data: LensSummary): LensSourceKind | null {
  return sourceDocumentKind({
    patentNumber: data.patentNumber,
    issuer: data.sourceIssuer,
    literature: data.sourceLiterature,
  });
}

function buildCatalogEntries(keys: readonly string[]): CatalogLensEntry[] {
  return keys.map((key) => {
    const data = LENS_SUMMARIES[key];
    /* Summaries are read from source files without validation; an id outside the taxonomy is left out. */
    const lensMounts = (data.lensMounts ?? []).flatMap((mountId) => lensMountMetadata(mountId) ?? []);
    const imageFormat = imageFormatMetadata(data.imageFormat) ?? null;
    return {
      key,
      data,
      maker: deriveMaker(data.name, data.maker),
      focalRange: lensFocalRange(data),
      aperture: lensAperture(data),
      patentYear: data.patentYear ?? null,
      sourceKind: lensSourceKind(data),
      productionMatch: hasProductionMatch(data),
      lensMounts,
      imageFormat,
    };
  });
}

function numericBounds(values: number[]): [number, number] {
  return [Math.min(...values), Math.max(...values)];
}

/**
 * Derive the numeric filter bounds from the current catalog contents.
 *
 * @param entries - normalized catalog entries for the lens index page
 * @returns inclusive min/max bounds for each numeric filter
 */
export function buildFilterBounds(entries: CatalogLensEntry[]): FilterBounds {
  const focalValues = entries.flatMap((entry) => (entry.focalRange ? [entry.focalRange[0], entry.focalRange[1]] : []));
  const apertureValues = entries.flatMap((entry) => (entry.aperture !== null ? [entry.aperture] : []));
  const patentYears = entries.flatMap((entry) => (entry.patentYear !== null ? [entry.patentYear] : []));
  const [focalMin, focalMax] = numericBounds(focalValues);
  const [apertureMin, apertureMax] = numericBounds(apertureValues);
  const [patentYearMin, patentYearMax] = numericBounds(patentYears);

  return {
    focalMin,
    focalMax,
    apertureMin,
    apertureMax,
    patentYearMin,
    patentYearMax,
  };
}

/**
 * Build the default "show everything" custom filter state.
 *
 * @param bounds - catalog-derived numeric bounds
 * @returns filter state that leaves all lenses visible
 */
export function defaultCustomFilter(bounds: FilterBounds): CustomFilterState {
  return {
    ...bounds,
    makerSlugs: [],
    lensMountIds: [],
    imageFormatIds: [],
    sourceKinds: [],
    productionMatch: "all",
  };
}

export function buildMakerOptions(entries: CatalogLensEntry[]): MakerOption[] {
  const counts = new Map<string, MakerOption>();
  for (const entry of entries) {
    const existing = counts.get(entry.maker.slug);
    if (existing) {
      existing.count++;
    } else {
      counts.set(entry.maker.slug, { display: entry.maker.display, slug: entry.maker.slug, count: 1 });
    }
  }
  return Array.from(counts.values()).sort((a, b) => catalogCollator.compare(a.display, b.display));
}

export function buildMountOptions(entries: CatalogLensEntry[]): MountOption[] {
  const counts = new Map<LensMountId, MountOption>();
  for (const entry of entries) {
    for (const entryMount of entry.lensMounts) {
      const mount = lensMountMetadata(entryMount?.id);
      if (!mount) continue;
      const existing = counts.get(mount.id);
      if (existing) {
        existing.count++;
      } else {
        counts.set(mount.id, { id: mount.id, label: mountLabel(mount.id), count: 1 });
      }
    }
  }
  return Array.from(counts.values()).sort(
    (a, b) =>
      LENS_MOUNT_BY_ID[a.id].sortOrder - LENS_MOUNT_BY_ID[b.id].sortOrder || catalogCollator.compare(a.label, b.label),
  );
}

export function buildImageFormatOptions(entries: CatalogLensEntry[]): ImageFormatOption[] {
  const counts = new Map<ImageFormatId, ImageFormatOption>();
  for (const entry of entries) {
    const format = imageFormatMetadata(entry.imageFormat?.id);
    if (!format) continue;
    const existing = counts.get(format.id);
    if (existing) {
      existing.count++;
    } else {
      counts.set(format.id, { id: format.id, label: imageFormatLabel(format.id), count: 1 });
    }
  }
  return Array.from(counts.values()).sort(
    (a, b) =>
      IMAGE_FORMAT_BY_ID[a.id].sortOrder - IMAGE_FORMAT_BY_ID[b.id].sortOrder ||
      catalogCollator.compare(a.label, b.label),
  );
}

export function buildSourceKindOptions(entries: CatalogLensEntry[]): SourceKindOption[] {
  const counts = new Map<LensSourceKind, number>();
  for (const entry of entries) {
    if (entry.sourceKind) counts.set(entry.sourceKind, (counts.get(entry.sourceKind) ?? 0) + 1);
  }
  return SOURCE_KIND_ORDER.flatMap((id) => {
    const count = counts.get(id);
    return count ? [{ id, label: SOURCE_KIND_LABELS[id], count }] : [];
  });
}

/**
 * Test whether a catalog entry survives the active custom-filter state.
 *
 * Zoom focal lengths are treated as inclusive ranges so a 24–70 mm lens still
 * matches a 35–50 mm query instead of disappearing outside its wide endpoint.
 *
 * @param entry - normalized lens catalog entry
 * @param filter - current filter state
 * @param bounds - default bounds used to interpret missing values
 * @returns true when the entry should remain visible
 */
export function matchesCustomFilter(entry: CatalogLensEntry, filter: CustomFilterState, bounds: FilterBounds): boolean {
  const makerMatch = filter.makerSlugs.length === 0 || filter.makerSlugs.includes(entry.maker.slug);
  const mountMatch =
    filter.lensMountIds.length === 0 || entry.lensMounts.some((mount) => filter.lensMountIds.includes(mount.id));
  const imageFormatMatch =
    filter.imageFormatIds.length === 0 ||
    (entry.imageFormat !== null && filter.imageFormatIds.includes(entry.imageFormat.id));
  const sourceMatch =
    filter.sourceKinds.length === 0 || (entry.sourceKind !== null && filter.sourceKinds.includes(entry.sourceKind));
  const productionMatch =
    filter.productionMatch === "all" || entry.productionMatch === (filter.productionMatch === "matched");
  const focalMatch =
    entry.focalRange === null
      ? filter.focalMin === bounds.focalMin && filter.focalMax === bounds.focalMax
      : entry.focalRange[0] <= filter.focalMax && entry.focalRange[1] >= filter.focalMin;
  const apertureMatch =
    entry.aperture === null
      ? filter.apertureMin === bounds.apertureMin && filter.apertureMax === bounds.apertureMax
      : entry.aperture >= filter.apertureMin && entry.aperture <= filter.apertureMax;
  const patentYearMatch =
    entry.patentYear === null
      ? filter.patentYearMin === bounds.patentYearMin && filter.patentYearMax === bounds.patentYearMax
      : entry.patentYear >= filter.patentYearMin && entry.patentYear <= filter.patentYearMax;

  return (
    makerMatch &&
    mountMatch &&
    imageFormatMatch &&
    sourceMatch &&
    productionMatch &&
    focalMatch &&
    apertureMatch &&
    patentYearMatch
  );
}

/**
 * Determine whether the custom filter differs from the default "show all" state.
 *
 * @param filter - current filter state
 * @param bounds - default bounds derived from the full catalog
 * @returns true when any filter constraint is active
 */
export function hasActiveCustomFilters(filter: CustomFilterState, bounds: FilterBounds): boolean {
  return filter.sourceKinds.length > 0 || filter.productionMatch !== "all" || hasActivePanelFilters(filter, bounds);
}

/** These filters need the custom panel to display their active selections. */
export function hasActivePanelFilters(filter: CustomFilterState, bounds: FilterBounds): boolean {
  return (
    // The toolbar shows one source by name; only the panel shows which sources a multiple selection holds.
    filter.sourceKinds.length > 1 ||
    filter.focalMin !== bounds.focalMin ||
    filter.focalMax !== bounds.focalMax ||
    filter.apertureMin !== bounds.apertureMin ||
    filter.apertureMax !== bounds.apertureMax ||
    filter.patentYearMin !== bounds.patentYearMin ||
    filter.patentYearMax !== bounds.patentYearMax ||
    filter.makerSlugs.length > 0 ||
    filter.lensMountIds.length > 0 ||
    filter.imageFormatIds.length > 0
  );
}

/**
 * Group filtered entries by maker for the default lens-index view.
 *
 * @param entries - filtered catalog entries
 * @returns maker sections sorted by display name
 */
export function groupByMaker(entries: CatalogLensEntry[]): MakerGroup[] {
  const groups = new Map<string, MakerGroup>();
  for (const entry of entries) {
    if (!groups.has(entry.maker.slug)) {
      groups.set(entry.maker.slug, { display: entry.maker.display, slug: entry.maker.slug, lenses: [] });
    }
    groups.get(entry.maker.slug)!.lenses.push(entry);
  }
  return Array.from(groups.values()).sort((a, b) => catalogCollator.compare(a.display, b.display));
}

function groupByPatentParty(
  entries: CatalogLensEntry[],
  field: "patentAuthors" | "patentAssignees",
  unnamedLabel: string,
): PatentPartyGroup[] {
  return groupByNamedParty(entries, (entry) => entry.data[field], {
    fallbackId: "unnamed",
    fallbackLabel: unnamedLabel,
    missingLabel: msg("common.noPatentMetadata"),
  }).map(({ id, label, items }) => ({ id, label, lenses: items }));
}

/**
 * Group entries by every inventor named on their source patent.
 *
 * A lens with multiple inventors is intentionally included once in each
 * inventor group. Source-confirmed empty arrays and absent fixture metadata
 * remain distinguishable in their own trailing groups.
 */
export function groupByInventor(entries: CatalogLensEntry[]): PatentPartyGroup[] {
  return groupByPatentParty(entries, "patentAuthors", msg("common.noNamedInventor"));
}

/**
 * Group entries by every assignee or applicant named on their source patent.
 *
 * A lens with multiple assignees is intentionally included once in each
 * assignee group.
 */
export function groupByAssignee(entries: CatalogLensEntry[]): PatentPartyGroup[] {
  return groupByPatentParty(entries, "patentAssignees", msg("common.noNamedAssignee"));
}

/**
 * Group entries into prime/zoom sections and focal-length buckets.
 *
 * @param entries - filtered catalog entries
 * @returns ordered prime and zoom sections with empty buckets removed
 */
export function groupByFocalLength(entries: CatalogLensEntry[]): PrimeZoomSection[] {
  const primeBuckets = new Map<string, CatalogLensEntry[]>();
  const zoomBuckets = new Map<string, CatalogLensEntry[]>();

  for (const entry of entries) {
    const fl = groupingFocalLength(entry.data);
    const id = fl !== null ? focalBucketId(fl) : UNKNOWN_FOCAL_BUCKET.id;
    const buckets = isZoomLens(entry.data) ? zoomBuckets : primeBuckets;
    if (!buckets.has(id)) buckets.set(id, []);
    buckets.get(id)!.push(entry);
  }

  const toSections = (buckets: Map<string, CatalogLensEntry[]>): FocalSubGroup[] =>
    [...FOCAL_BUCKETS, UNKNOWN_FOCAL_BUCKET]
      .map(({ id, label }) => ({ id, label, lenses: buckets.get(id) ?? [] }))
      .filter((group) => group.lenses.length > 0);

  const sections: PrimeZoomSection[] = [];
  const primeSections = toSections(primeBuckets);
  if (primeSections.length > 0)
    sections.push({ id: "primes", label: msg("library.focal.primes"), subGroups: primeSections });
  const zoomSections = toSections(zoomBuckets);
  if (zoomSections.length > 0)
    sections.push({ id: "zooms", label: msg("library.focal.zooms"), subGroups: zoomSections });
  return sections;
}

/**
 * Group entries by patent decade in ascending or descending year order.
 *
 * @param entries - filtered catalog entries
 * @param direction - chronological ordering direction
 * @returns decade sections preserving the requested year ordering
 */
export function groupByPatentYear(entries: CatalogLensEntry[], direction: "asc" | "desc"): YearGroup[] {
  const sorted = [...entries].sort((a, b) => {
    const yearA = a.patentYear ?? (direction === "asc" ? Infinity : -Infinity);
    const yearB = b.patentYear ?? (direction === "asc" ? Infinity : -Infinity);
    if (yearA !== yearB) return direction === "asc" ? yearA - yearB : yearB - yearA;
    return catalogCollator.compare(a.data.name, b.data.name);
  });

  const groups = new Map<string, YearGroup>();
  for (const entry of sorted) {
    const { id, label } = decadeGroup(entry.patentYear);
    if (!groups.has(id)) groups.set(id, { id, label, lenses: [] });
    groups.get(id)!.lenses.push(entry);
  }

  return Array.from(groups.values());
}

/**
 * Group entries by declared lens mount.
 *
 * Multi-mount lenses are intentionally included once in each matching mount
 * group. Untagged entries are grouped last.
 *
 * @param entries - filtered catalog entries
 * @returns mount sections sorted by canonical mount order, with Unknown last
 */
export function groupByMount(entries: CatalogLensEntry[]): MountGroup[] {
  const groups = new Map<LensMountId, CatalogLensEntry[]>();
  const unknown: CatalogLensEntry[] = [];

  for (const entry of entries) {
    if (entry.lensMounts.length === 0) {
      unknown.push(entry);
      continue;
    }
    for (const mount of entry.lensMounts) {
      if (!groups.has(mount.id)) groups.set(mount.id, []);
      groups.get(mount.id)!.push(entry);
    }
  }

  const knownGroups: MountGroup[] = Array.from(groups.entries())
    .sort(([a], [b]) => LENS_MOUNT_BY_ID[a].sortOrder - LENS_MOUNT_BY_ID[b].sortOrder)
    .map(([id, lenses]) => ({ id, label: mountLabel(id), lenses }));

  if (unknown.length > 0) knownGroups.push({ id: "unknown", label: msg("common.unknownMount"), lenses: unknown });
  return knownGroups;
}

/**
 * Group entries by declared image format.
 *
 * Each lens belongs to at most one image-format group. Untagged entries are
 * grouped last.
 *
 * @param entries - filtered catalog entries
 * @returns image-format sections sorted by canonical format order, with Unknown last
 */
export function groupByImageFormat(entries: CatalogLensEntry[]): ImageFormatGroup[] {
  const groups = new Map<ImageFormatId, CatalogLensEntry[]>();
  const unknown: CatalogLensEntry[] = [];

  for (const entry of entries) {
    if (!entry.imageFormat) {
      unknown.push(entry);
      continue;
    }
    if (!groups.has(entry.imageFormat.id)) groups.set(entry.imageFormat.id, []);
    groups.get(entry.imageFormat.id)!.push(entry);
  }

  const knownGroups: ImageFormatGroup[] = Array.from(groups.entries())
    .sort(([a], [b]) => IMAGE_FORMAT_BY_ID[a].sortOrder - IMAGE_FORMAT_BY_ID[b].sortOrder)
    .map(([id, lenses]) => ({ id, label: imageFormatLabel(id), lenses }));

  if (unknown.length > 0) knownGroups.push({ id: "unknown", label: msg("common.unknownFormat"), lenses: unknown });
  return knownGroups;
}

export function lensesForMount(mountId: LensMountId): CatalogLensEntry[] {
  return CATALOG_ENTRIES.filter((entry) => entry.lensMounts.some((mount) => mount.id === mountId)).sort((a, b) =>
    catalogCollator.compare(a.data.name, b.data.name),
  );
}

export function lensesForImageFormat(formatId: ImageFormatId): CatalogLensEntry[] {
  return CATALOG_ENTRIES.filter((entry) => entry.imageFormat?.id === formatId).sort((a, b) =>
    catalogCollator.compare(a.data.name, b.data.name),
  );
}

/**
 * Format a numeric filter value for a text input or readout label.
 *
 * @param value - raw numeric filter value
 * @returns compact decimal string with trailing zeros removed
 */
export function formatFilterValue(value: number): string {
  return Number.isInteger(value) ? value.toString() : value.toFixed(2).replace(/\.?0+$/, "");
}

/**
 * Convert committed numeric filter state into text-input draft values.
 *
 * @param filter - committed filter state
 * @returns string versions of each numeric field
 */
export function numericFilterInputValues(filter: CustomFilterState): Record<NumericFilterField, string> {
  return {
    focalMin: formatFilterValue(filter.focalMin),
    focalMax: formatFilterValue(filter.focalMax),
    apertureMin: formatFilterValue(filter.apertureMin),
    apertureMax: formatFilterValue(filter.apertureMax),
    patentYearMin: filter.patentYearMin.toString(),
    patentYearMax: filter.patentYearMax.toString(),
  };
}

export function catalogEntriesForView(viewMode: LensIndexViewMode): CatalogLensEntry[] {
  switch (viewMode) {
    case "all":
      return ALL_CATALOG_ENTRIES;
    case "debug":
      return DEBUG_CATALOG_ENTRIES;
    case "visible":
      return CATALOG_ENTRIES;
  }
}

function countStepDecimals(step: number): number {
  const [, decimals = ""] = step.toString().split(".");
  return decimals.length;
}

/**
 * Clamp and snap a typed numeric input value back onto the slider grid.
 *
 * This keeps keyboard edits and range-slider drags aligned to the same
 * canonical value so the UI never drifts between representations.
 *
 * @param value - parsed numeric input value
 * @param min - inclusive lower bound
 * @param max - inclusive upper bound
 * @param step - slider step used for snapping
 * @returns canonical numeric value within bounds
 */
export function clampNumericFilterValue(value: number, min: number, max: number, step: number): number {
  const clamped = Math.min(max, Math.max(min, value));
  if (step >= 1) return Math.round(clamped);
  const precision = countStepDecimals(step);
  const snapped = Math.round((clamped - min) / step) * step + min;
  return Number(snapped.toFixed(precision));
}

export const CATALOG_ENTRIES = buildCatalogEntries(SUMMARY_KEYS);
export const ALL_CATALOG_ENTRIES = buildCatalogEntries(ALL_SUMMARY_KEYS);
export const DEBUG_CATALOG_ENTRIES = buildCatalogEntries(DEBUG_SUMMARY_KEYS);
export const FILTER_BOUNDS = buildFilterBounds(CATALOG_ENTRIES);
export const MAKER_OPTIONS = buildMakerOptions(CATALOG_ENTRIES);
export const MOUNT_OPTIONS = buildMountOptions(CATALOG_ENTRIES);
export const IMAGE_FORMAT_OPTIONS = buildImageFormatOptions(CATALOG_ENTRIES);
export const SOURCE_KIND_OPTIONS = buildSourceKindOptions(CATALOG_ENTRIES);
