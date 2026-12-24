/**
 * Lens index types — shared catalog/filter/grouping shapes for the /lenses route.
 *
 * These types are scoped to the lens-index feature module so the page, filter
 * controller hook, and presentational sections can share a stable local
 * vocabulary without polluting the global type surface.
 */

import type { LensSummary } from "../../utils/catalog/lensSummaries.js";
import type { LensSourceKind } from "../../utils/catalog/lensPatentMetadata.js";
import type {
  ImageFormatId,
  ImageFormatMetadata,
  LensMountId,
  LensMountMetadata,
} from "../../utils/catalog/lensTaxonomy.js";
import type { PatentPartyRole } from "../../types/catalog.js";
import { msg } from "../../i18n/msg.js";

export type GroupMode = "maker" | PatentPartyRole | "focal" | "year-asc" | "year-desc" | "mount" | "format";
export type LensIndexViewMode = "visible" | "all" | "debug";

export interface CatalogLensEntry {
  key: string;
  data: LensSummary;
  maker: {
    display: string;
    slug: string;
  };
  focalRange: [number, number] | null;
  aperture: number | null;
  patentYear: number | null;
  sourceKind: LensSourceKind | null;
  productionMatch: boolean;
  lensMounts: LensMountMetadata[];
  imageFormat: ImageFormatMetadata | null;
}

export interface MakerOption {
  display: string;
  slug: string;
  count: number;
}

export interface MountOption {
  id: LensMountId;
  label: string;
  count: number;
}

export type { LensSourceKind };

export type ProductionMatchFilter = "all" | "matched" | "unmatched";

export const PRODUCTION_MATCH_OPTIONS: ReadonlyArray<readonly [ProductionMatchFilter, string]> = [
  ["all", msg("library.production.all")],
  ["matched", msg("library.production.matched")],
  ["unmatched", msg("library.production.unmatched")],
];

export interface SourceKindOption {
  id: LensSourceKind;
  label: string;
  count: number;
}

export interface ImageFormatOption {
  id: ImageFormatId;
  label: string;
  count: number;
}

export interface MakerGroup {
  display: string;
  slug: string;
  lenses: CatalogLensEntry[];
}

export interface MountGroup {
  id: LensMountId | "unknown";
  label: string;
  lenses: CatalogLensEntry[];
}

export interface ImageFormatGroup {
  id: ImageFormatId | "unknown";
  label: string;
  lenses: CatalogLensEntry[];
}

export interface PatentPartyGroup {
  id: string;
  label: string;
  lenses: CatalogLensEntry[];
}

export interface YearGroup {
  /** Stable in every language: "1980s", or "unknown-year". Anchors are built from it. */
  id: string;
  label: string;
  lenses: CatalogLensEntry[];
}

export interface FocalSubGroup {
  /** Stable in every language; anchors are built from it. */
  id: string;
  label: string;
  lenses: CatalogLensEntry[];
}

export interface PrimeZoomSection {
  /** Stable in every language; anchors are built from it. */
  id: string;
  label: string;
  subGroups: FocalSubGroup[];
}

export interface FilterBounds {
  focalMin: number;
  focalMax: number;
  apertureMin: number;
  apertureMax: number;
  patentYearMin: number;
  patentYearMax: number;
}

export interface CustomFilterState extends FilterBounds {
  makerSlugs: string[];
  lensMountIds: LensMountId[];
  imageFormatIds: ImageFormatId[];
  sourceKinds: LensSourceKind[];
  productionMatch: ProductionMatchFilter;
}

export type NumericFilterField = keyof FilterBounds;
