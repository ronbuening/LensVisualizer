/** Share-link version 1, FROZEN with its codec and dictionary: base64url of a CRC-32 and the compressed text. */
import { crc32 } from "../../../utils/storedZip.js";
import type { ShareCodec } from "../shareLink.js";
import { compress, decompress } from "./codec.js";
import dictionaryText from "./dictionary.txt?raw";

const CHECKSUM_BYTES = 4;
const dictionary = new TextEncoder().encode(dictionaryText);

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}

const fromBase64Url = (text: string): Uint8Array =>
  Uint8Array.from(atob(text.replaceAll("-", "+").replaceAll("_", "/")), (char) => char.charCodeAt(0));

const codec: ShareCodec = {
  encode(text) {
    const bytes = new TextEncoder().encode(text);
    const data = compress(bytes, dictionary);
    const payload = new Uint8Array(CHECKSUM_BYTES + data.length);
    new DataView(payload.buffer).setUint32(0, crc32(bytes));
    payload.set(data, CHECKSUM_BYTES);
    return toBase64Url(payload);
  },
  decode(payload) {
    const bytes = fromBase64Url(payload);
    const checksum = new DataView(bytes.buffer).getUint32(0);
    const text = decompress(bytes.subarray(CHECKSUM_BYTES), dictionary);
    if (crc32(text) !== checksum) throw new Error("Checksum mismatch");
    return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(text);
  },
};

export default codec;
