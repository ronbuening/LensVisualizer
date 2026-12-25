/**
 * Shared route manifest — single source of truth for all app routes.
 *
 * Consumed by both the client-side browser router (`src/router.tsx`) and the
 * SSR static renderer (`src/entry-server.tsx`) so route definitions stay in sync.
 *
 * Each entry pairs a path with a dynamic-import loader instead of an element,
 * so page components become route-level code-split chunks in the client build.
 * The client router resolves loaders lazily per navigation; the SSR entry
 * awaits every loader up front and then renders synchronously.
 *
 * A page that reads lens prescriptions, or the translated description of one
 * maker, mount or format, also names a `preload`. The browser fetches one file
 * for each, and the page reads them synchronously, so the client router awaits
 * `preload` before it commits the route. The SSR entry has them all in memory
 * and never calls it.
 *
 * A page that shows the lens viewer, a relationship map or the catalog's
 * descriptions names that `text`: its translation comes in a second script,
 * which has to be there before the page's modules run.
 */

import type { ComponentType } from "react";
import type { TextPart } from "../i18n/pageText.js";
import { ENABLE_LENS_BUILDER } from "../utils/featureFlags.js";

export interface RouteManifestEntry {
  path: string;
  load: () => Promise<{ default: ComponentType }>;
  /** The page reads text through `viewerMsg.ts` ("viewer"), `mapMsg.ts` ("maps") or `catalogText.ts` ("catalog"). */
  text?: TextPart;
  /** Fetch what the page reads synchronously for these route params and this URL. */
  preload?: (params: Readonly<Record<string, string | undefined>>, url: URL) => Promise<unknown>;
}

/* Imported on demand: the catalog module must not ride in the entry chunk every page loads. */
const lensCatalog = () => import("../utils/catalog/lensCatalog.js");
const catalogProse = () => import("../i18n/catalogProse.js");
const mountSpecs = () => import("../mounts/index.js");

const routeManifest: RouteManifestEntry[] = [
  { path: "/", load: () => import("../pages/HomePage.js") },
  ...(ENABLE_LENS_BUILDER
    ? [
        {
          path: "/lens-builder",
          load: () => import("../pages/LensBuilderPage.js"),
          text: "viewer" as const,
          /* `from` names the catalog lens a new draft is copied from. */
          preload: async (_params: unknown, url: URL) =>
            (await lensCatalog()).loadLenses(url.searchParams.getAll("from")),
        },
      ]
    : []),
  { path: "/search", load: () => import("../pages/SearchPage.js") },
  { path: "/lenses", load: () => import("../pages/LensIndexPage.js"), text: "catalog" },
  {
    path: "/lens/:slug",
    load: () => import("../pages/LensPage.js"),
    text: "viewer",
    preload: async ({ slug }) => (await lensCatalog()).loadViewerLenses([slug]),
  },
  {
    path: "/compare/:slugA/:slugB",
    load: () => import("../pages/ComparePage.js"),
    text: "viewer",
    preload: async ({ slugA, slugB }) => (await lensCatalog()).loadViewerLenses([slugA, slugB]),
  },
  { path: "/makers", load: () => import("../pages/MakersIndexPage.js"), text: "catalog" },
  {
    path: "/makers/:maker",
    load: () => import("../pages/MakerPage.js"),
    text: "catalog",
    preload: async ({ maker }) => (await catalogProse()).loadProse("maker", maker),
  },
  { path: "/authors", load: () => import("../pages/AuthorsIndexPage.js") },
  { path: "/authors/:author", load: () => import("../pages/AuthorPage.js") },
  { path: "/patents", load: () => import("../pages/PatentsIndexPage.js") },
  { path: "/mounts", load: () => import("../pages/MountsIndexPage.js"), text: "catalog" },
  {
    path: "/mounts/:mountId",
    load: () => import("../pages/MountPage.js"),
    text: "catalog",
    preload: async ({ mountId }) =>
      Promise.all([
        catalogProse().then((prose) => prose.loadProse("mount", mountId)),
        mountSpecs().then((mounts) => mounts.loadMountSpec(mountId)),
      ]),
  },
  { path: "/formats", load: () => import("../pages/FormatsIndexPage.js"), text: "catalog" },
  {
    path: "/formats/:formatId",
    load: () => import("../pages/FormatPage.js"),
    text: "catalog",
    preload: async ({ formatId }) => (await catalogProse()).loadProse("format", formatId),
  },
  { path: "/teleconverters", load: () => import("../pages/TeleconvertersIndexPage.js") },
  { path: "/teleconverters/:teleconverterKey", load: () => import("../pages/TeleconverterPage.js") },
  { path: "/articles", load: () => import("../pages/ArticlesPage.js") },
  { path: "/articles/:slug", load: () => import("../pages/ArticlePage.js") },
  { path: "/updates", load: () => import("../pages/UpdatesPage.js") },
  { path: "/updates/:month", load: () => import("../pages/UpdatesMonthPage.js") },
  { path: "/relationships", load: () => import("../pages/RelationshipMapPage.js"), text: "maps" },
  {
    path: "/relationships/universal",
    load: () => import("../pages/UniversalRelationshipMapPage.js"),
    text: "maps",
  },
  { path: "*", load: () => import("../pages/NotFoundPage.js") },
];

export default routeManifest;
