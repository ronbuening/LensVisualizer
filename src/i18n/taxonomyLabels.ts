/**
 * Mount, image-format and patent-authority names in the page's language.
 *
 * The catalog modules keep the English labels, because the optics engine reads them in workers, where `msg` cannot be
 * used. Most mount names are proper names that every language writes alike; the descriptive ones have a `taxonomy.*`
 * message.
 */

import {
  IMAGE_FORMAT_BY_ID,
  LENS_MOUNT_BY_ID,
  type ImageFormatId,
  type LensMountId,
} from "../utils/catalog/lensTaxonomy.js";
import type { PatentJurisdiction } from "../utils/catalog/patentRecords.js";
import { taxonomy } from "./messages/en/taxonomy.js";
import { msg } from "./msg.js";

const hasMessage = (key: string): key is keyof typeof taxonomy => Object.hasOwn(taxonomy, key);

export function mountLabel(id: LensMountId): string {
  const key = `taxonomy.mount.${id}`;
  return hasMessage(key) ? msg(key) : LENS_MOUNT_BY_ID[id].label;
}

export function imageFormatLabel(id: ImageFormatId): string {
  const key = `taxonomy.format.${id}`;
  return hasMessage(key) ? msg(key) : IMAGE_FORMAT_BY_ID[id].label;
}

export function jurisdictionLabel({ code, label }: PatentJurisdiction): string {
  const key = `taxonomy.jurisdiction.${code}`;
  return hasMessage(key) ? msg(key) : label;
}
