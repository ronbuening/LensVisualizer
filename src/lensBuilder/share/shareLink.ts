/**
 * Shares a builder draft as a link that carries the whole design, so nothing is stored on a server.
 *
 * The draft sits in the URL fragment as `#lens=<version>.<payload>`. Browsers never send a fragment, which keeps
 * drafts out of server logs and out of GoatCounter, whose script reports the query string. The version names a codec
 * folder that is never changed once released; see `agent_docs/adding_a_share_link_version.md`.
 */
import type { LensDataV2Input } from "../../types/lensDataV2.js";
import { loadChunkWithReload } from "../../utils/chunkLoadRetry.js";
import { localizedPagePath } from "../../utils/seo/siteUrls.js";
import { parseUntrustedDraft, requireUntrustedDraft } from "../untrusted.js";
import { withoutNotes } from "./notes.js";

/** One frozen encoding between a draft's JSON text and URL-safe characters (`A-Z a-z 0-9 - _`). */
export interface ShareCodec {
  /** @throws RangeError when the text is too long for a link */
  encode: (text: string) => string;
  /** @throws when the payload is cut off, altered or hostile; never returns text that differs from the encoded text */
  decode: (payload: string) => string;
}

/** Every released version, each fetched only by a link that needs it. Entries are added, never changed or removed. */
const CODECS: Readonly<Record<string, () => Promise<{ default: ShareCodec }>>> = {
  "1": () => import("./v1/index.js"),
};
const CURRENT_VERSION = "1";

const SHARE_PARAM = "lens";
/** Discord refuses messages over 2,000 characters, the tightest limit among the common chat apps. */
export const LONG_LINK_CHARACTERS = 2000;

/**
 * @param hash - location fragment, with or without its `#`
 * @returns the shared lens value, or null when the fragment carries none
 */
export function sharedLensValue(hash: string): string | null {
  return new URLSearchParams(hash.replace(/^#/, "")).get(SHARE_PARAM);
}

/**
 * @param draft - draft to share
 * @returns absolute link to the read-only preview of this draft, without its notes
 * @throws when the draft fails the input rules or is too large for a link
 */
export async function buildShareLink(draft: LensDataV2Input): Promise<string> {
  const text = JSON.stringify(withoutNotes(requireUntrustedDraft(draft)));
  const { default: codec } = await CODECS[CURRENT_VERSION]();
  let payload: string;
  try {
    payload = codec.encode(text);
  } catch (error) {
    if (error instanceof RangeError) throw new Error("This lens is too large for a link. Export JSON instead.");
    throw error;
  }
  const page = localizedPagePath("/lens-builder/");
  return `${window.location.origin}${page}#${SHARE_PARAM}=${CURRENT_VERSION}.${payload}`;
}

export type SharedLens = { ok: true; draft: LensDataV2Input } | { ok: false; message: string };

/**
 * @param value - result of `sharedLensValue`, which anyone may have written
 * @returns the validated draft, or a message for the reader
 */
export async function openSharedLens(value: string): Promise<SharedLens> {
  /* Text glued on after the link, such as a closing bracket, is not part of the payload. */
  const [, version, payload] = /^(\d{1,4})\.([\w-]+)/.exec(value) ?? [];
  if (!version)
    return { ok: false, message: "This link is incomplete. Ask for it again, or for the lens's JSON file." };
  if (!Object.hasOwn(CODECS, version))
    return { ok: false, message: "This link uses a format this page does not know. Reload the page and try again." };
  let codec: ShareCodec;
  try {
    codec = (await loadChunkWithReload(CODECS[version])).default;
  } catch {
    return { ok: false, message: "The link reader could not be loaded. Check your connection and reload the page." };
  }
  let text: string;
  try {
    text = codec.decode(payload);
  } catch {
    return {
      ok: false,
      message: "This link is damaged or was cut off on the way. Ask for it again, or for the lens's JSON file.",
    };
  }
  const parsed = parseUntrustedDraft(text);
  return parsed.ok
    ? { ok: true, draft: parsed.draft }
    : { ok: false, message: `This lens breaks the builder's input rules: ${parsed.issues.join("; ")}` };
}
