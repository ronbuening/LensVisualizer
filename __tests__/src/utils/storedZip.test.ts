import { describe, expect, it } from "vitest";
import { crc32, storedZip } from "../../../src/utils/storedZip.js";

const text = (bytes: Uint8Array) => new TextDecoder().decode(bytes);

/** Read an archive back the way unzip tools do: from the end record, through the central directory, to each file. */
function readZip(archive: Uint8Array) {
  const view = new DataView(archive.buffer);
  const end = archive.length - 22;
  expect(view.getUint32(end, true)).toBe(0x06054b50);
  const count = view.getUint16(end + 10, true);
  const directorySize = view.getUint32(end + 12, true);
  let at = view.getUint32(end + 16, true);
  expect(at + directorySize).toBe(end);
  return Array.from({ length: count }, () => {
    expect(view.getUint32(at, true)).toBe(0x02014b50);
    const [crc, stored, size] = [16, 20, 24].map((offset) => view.getUint32(at + offset, true));
    const nameLength = view.getUint16(at + 28, true);
    const name = text(archive.subarray(at + 46, at + 46 + nameLength));
    const local = view.getUint32(at + 42, true);
    expect(view.getUint32(local, true)).toBe(0x04034b50);
    expect(text(archive.subarray(local + 30, local + 30 + nameLength))).toBe(name);
    /* From the version needed to the name length, both headers say the same. */
    expect(archive.subarray(local + 4, local + 28)).toEqual(archive.subarray(at + 6, at + 30));
    const data = archive.subarray(local + 30 + nameLength, local + 30 + nameLength + size);
    expect(stored).toBe(size);
    expect(crc32(data)).toBe(crc);
    const entry = { name, text: text(data), time: view.getUint16(at + 12, true), day: view.getUint16(at + 14, true) };
    at += 46 + nameLength;
    return entry;
  });
}

describe("storedZip", () => {
  it("computes the standard CRC-32 check value", () => {
    expect(crc32(new TextEncoder().encode("123456789"))).toBe(0xcbf43926);
    expect(crc32(new Uint8Array())).toBe(0);
  });

  it("stores every file with its name, contents and time", () => {
    const files = [
      { name: "lens-24mm-inf.zmx", text: "VERS\r\nMODE SEQ\r\n" },
      { name: "lens-24mm-0.38m.zmx", text: "" },
      { name: "é.csv", text: "\ufeffVoigtländer" },
    ];
    const read = readZip(storedZip(files, new Date(2026, 11, 24, 13, 45, 31)));
    expect(read.map(({ name, text: content }) => ({ name, text: content }))).toEqual([
      files[0],
      files[1],
      { name: "é.csv", text: "Voigtländer" }, // the decoder drops the byte-order mark; the checksum covers it
    ]);
    expect(read[0]).toMatchObject({ time: (13 << 11) | (45 << 5) | 15, day: (46 << 9) | (12 << 5) | 24 });
  });
});
