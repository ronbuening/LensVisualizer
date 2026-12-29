/**
 * The English of the catalog's one-line descriptions, under the keys a translation uses. For tools and tests: a page
 * reads the English from the catalog itself.
 */

import { IMAGE_FORMAT_DETAILS } from "../../../utils/catalog/imageFormatDetails.js";
import { MAKER_DETAILS } from "../../../utils/catalog/makerDetails.js";
import { MOUNT_DETAILS } from "../../../utils/catalog/mountDetails.js";
import type { CatalogSummaries, CatalogTextKind } from "../../catalogText.js";

const keyed = <Details>(kind: CatalogTextKind, all: Readonly<Record<string, Details>>, text: (of: Details) => string) =>
  Object.fromEntries(Object.entries(all).map(([id, details]) => [`${kind}.${id}`, text(details)]));

export const summaries: CatalogSummaries = {
  ...keyed("maker", MAKER_DETAILS, (details) => details.summary),
  ...keyed("place", MAKER_DETAILS, (details) => details.headquarters),
  ...keyed("mount", MOUNT_DETAILS, (details) => details.summary),
  ...keyed("format", IMAGE_FORMAT_DETAILS, (details) => details.summary),
};
