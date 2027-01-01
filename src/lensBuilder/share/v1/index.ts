/** Share-link version 1, FROZEN with everything in this folder: base64url of a CRC-32 and the packed, compressed text. */
import { crc32 } from "../../../utils/storedZip.js";
import type { ShareCodec } from "../shareLink.js";
import { compress, decompress } from "./codec.js";
import dictionaryText from "./dictionary.txt?raw";
import glassText from "./glasses.txt?raw";
import { pack, readGlassTable, unpack } from "./pack.js";

const CHECKSUM_BYTES = 4;
const dictionary = new TextEncoder().encode(dictionaryText);
const glasses = readGlassTable(glassText);

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}

const fromBase64Url = (text: string): Uint8Array =>
  Uint8Array.from(atob(text.replaceAll("-", "+").replaceAll("_", "/")), (char) => char.charCodeAt(0));

const codec: ShareCodec = {
  encode(text) {
    const encoder = new TextEncoder();
    const data = compress(encoder.encode(pack(text, glasses)), dictionary);
    const payload = new Uint8Array(CHECKSUM_BYTES + data.length);
    new DataView(payload.buffer).setUint32(0, crc32(encoder.encode(text)));
    payload.set(data, CHECKSUM_BYTES);
    return toBase64Url(payload);
  },
  decode(payload) {
    const bytes = fromBase64Url(payload);
    const checksum = new DataView(bytes.buffer).getUint32(0);
    const packed = decompress(bytes.subarray(CHECKSUM_BYTES), dictionary);
    const text = unpack(new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(packed), glasses);
    if (crc32(new TextEncoder().encode(text)) !== checksum) throw new Error("Checksum mismatch");
    return text;
  },
};

export default codec;
