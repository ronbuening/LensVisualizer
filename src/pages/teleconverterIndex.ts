/** Group published teleconverter summaries using the lens library's catalog ordering and anchors. */

import { catalogCollator } from "../utils/catalog/collation.js";
import { deriveMaker } from "../utils/catalog/lensMetadata.js";
import { groupByNamedParty } from "../utils/catalog/groupByNamedParty.js";
import { IMAGE_FORMATS, LENS_MOUNTS } from "../utils/catalog/lensTaxonomy.js";
import type { TeleconverterSummary } from "../utils/catalog/teleconverterSummaries.js";
import { decadeGroup } from "./lensIndex/patentDecades.js";
import {
  formatGroupAnchorId,
  makerGroupAnchorId,
  mountGroupAnchorId,
  patentPartyGroupAnchorId,
  yearGroupAnchorId,
} from "./lensIndex/groupAnchors.js";
import { msg } from "../i18n/msg.js";
import { imageFormatLabel, mountLabel } from "../i18n/taxonomyLabels.js";

export type TeleconverterGroupMode = "maker" | "author" | "assignee" | "mount" | "format" | "year-asc" | "year-desc";

export const TELECONVERTER_GROUP_OPTIONS: ReadonlyArray<{
  mode: TeleconverterGroupMode;
  label: string;
  title: string;
  jumpLabel: string;
}> = [
  {
    mode: "maker",
    label: msg("library.group.maker"),
    title: msg("nav.makers"),
    jumpLabel: msg("library.jumpTo.maker"),
  },
  {
    mode: "author",
    label: msg("library.group.author"),
    title: msg("library.groupTitle.author"),
    jumpLabel: msg("library.jumpTo.author"),
  },
  {
    mode: "assignee",
    label: msg("library.group.assignee"),
    title: msg("library.groupTitle.assignee"),
    jumpLabel: msg("library.jumpTo.assignee"),
  },
  {
    mode: "mount",
    label: msg("library.group.mount"),
    title: msg("nav.mounts"),
    jumpLabel: msg("library.jumpTo.mount"),
  },
  {
    mode: "format",
    label: msg("library.group.format"),
    title: msg("nav.formats"),
    jumpLabel: msg("library.jumpTo.format"),
  },
  {
    mode: "year-asc",
    label: msg("library.group.year"),
    title: msg("library.groupTitle.year"),
    jumpLabel: msg("library.jumpTo.year"),
  },
];

export interface TeleconverterGroup {
  id: string;
  label: string;
  items: TeleconverterSummary[];
}

export function parseTeleconverterGroupMode(value: string | null): TeleconverterGroupMode {
  return value === "year-desc" || TELECONVERTER_GROUP_OPTIONS.some((option) => option.mode === value)
    ? (value as TeleconverterGroupMode)
    : "maker";
}

export function groupTeleconverters(
  summaries: readonly TeleconverterSummary[],
  mode: TeleconverterGroupMode,
): TeleconverterGroup[] {
  const sorted = [...summaries].sort((a, b) => catalogCollator.compare(a.name, b.name));

  if (mode === "author" || mode === "assignee") {
    const field = mode === "author" ? "patentAuthors" : "patentAssignees";
    return groupByNamedParty(sorted, (item) => item[field], {
      fallbackId: "unnamed",
      fallbackLabel: mode === "author" ? msg("common.noNamedInventor") : msg("common.noNamedAssignee"),
      missingLabel: msg("common.noPatentMetadata"),
    }).map(({ id, label, items }) => ({ id: patentPartyGroupAnchorId(mode, id), label, items }));
  }

  const groups = new Map<string, TeleconverterGroup>();
  const add = (id: string, label: string, item: TeleconverterSummary) => {
    const group = groups.get(id) ?? { id, label, items: [] };
    group.items.push(item);
    groups.set(id, group);
  };

  if (mode === "maker") {
    for (const item of sorted) {
      const maker = deriveMaker(item.name, item.maker);
      add(makerGroupAnchorId(maker.slug), maker.display, item);
    }
    return [...groups.values()].sort((a, b) => catalogCollator.compare(a.label, b.label));
  }

  if (mode === "mount" || mode === "format") {
    const metadata = mode === "mount" ? LENS_MOUNTS : IMAGE_FORMATS;
    const anchorId = mode === "mount" ? mountGroupAnchorId : formatGroupAnchorId;
    for (const item of sorted) {
      const entries =
        mode === "mount"
          ? [...new Set(item.lensMounts)].map((id) => [id, mountLabel(id)])
          : item.imageFormat
            ? [[item.imageFormat, imageFormatLabel(item.imageFormat)]]
            : [];
      for (const [id, label] of entries) add(anchorId(id), label, item);
      if (entries.length === 0) {
        add(anchorId("unknown"), mode === "mount" ? msg("common.unknownMount") : msg("common.unknownFormat"), item);
      }
    }
    return [
      ...[...metadata].sort((a, b) => a.sortOrder - b.sortOrder).flatMap(({ id }) => groups.get(anchorId(id)) ?? []),
      ...(groups.get(anchorId("unknown")) ? [groups.get(anchorId("unknown"))!] : []),
    ];
  }

  const direction = mode === "year-desc" ? -1 : 1;
  sorted.sort((a, b) => {
    if (a.patentYear === undefined) return b.patentYear === undefined ? catalogCollator.compare(a.name, b.name) : 1;
    if (b.patentYear === undefined) return -1;
    return direction * (a.patentYear - b.patentYear) || catalogCollator.compare(a.name, b.name);
  });
  for (const item of sorted) {
    const { id, label } = decadeGroup(item.patentYear);
    add(yearGroupAnchorId(id), label, item);
  }
  return [...groups.values()];
}
