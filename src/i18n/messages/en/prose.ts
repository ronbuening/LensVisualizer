/**
 * The English of the catalog's longer descriptions, in the form of a translation's files (`messages/ja/prose/`) and
 * under the same keys. For tools and tests: a page reads the English from the catalog itself.
 */

import { IMAGE_FORMAT_DETAILS } from "../../../utils/catalog/imageFormatDetails.js";
import { MAKER_DETAILS } from "../../../utils/catalog/makerDetails.js";
import { MOUNT_DETAILS } from "../../../utils/catalog/mountDetails.js";

function proseFile(fields: Readonly<Record<string, string | undefined>>, text: string): string {
  const lines = Object.entries(fields).flatMap(([name, value]) => (value ? [`${name}: ${value}\n`] : []));
  return `---\n${lines.join("")}---\n\n${text}\n`;
}

const keyed = <Details>(kind: string, all: Readonly<Record<string, Details>>, file: (of: Details) => string) =>
  Object.fromEntries(Object.entries(all).map(([id, details]) => [`${kind}.${id}`, file(details)]));

export const prose: Readonly<Record<string, string>> = {
  ...keyed("maker", MAKER_DETAILS, ({ notableDesigns, history }) => proseFile({ notableDesigns }, history)),
  ...keyed("mount", MOUNT_DETAILS, ({ era, formatNotes, description }) => proseFile({ era, formatNotes }, description)),
  ...keyed("format", IMAGE_FORMAT_DETAILS, ({ commonUses, coverageNotes, description }) =>
    proseFile({ commonUses, coverageNotes }, description),
  ),
};
