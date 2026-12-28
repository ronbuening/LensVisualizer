/**
 * A minimal zip writer: files are stored, not compressed, which every unzip tool reads and which needs no library.
 *
 * Layout per the PKWARE application note: one local header and its data per file, the central directory, then its end
 * record. Sizes are 32-bit and the entry count 16-bit; a lens's text files are far below both.
 */

export interface ZipEntry {
  /** File name inside the archive. */
  name: string;
  text: string;
}

const LOCAL_HEADER = 0x04034b50;
const CENTRAL_HEADER = 0x02014b50;
const END_OF_DIRECTORY = 0x06054b50;
/** Version 2.0, the first with everything used here. */
const VERSION = 20;
/** Bit 11: names are UTF-8. */
const UTF8_NAMES = 0x0800;

const CRC_TABLE = Uint32Array.from({ length: 256 }, (_, byte) => {
  let value = byte;
  for (let bit = 0; bit < 8; bit++) value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
  return value;
});

/**
 * CRC-32 as zip stores it.
 *
 * @param bytes - file contents
 * @returns unsigned 32-bit checksum
 */
export function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (const byte of bytes) crc = CRC_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

/** Little-endian fields as [byte count, value] pairs. */
function fields(...parts: readonly (readonly [size: 2 | 4, value: number])[]): Uint8Array {
  const view = new DataView(new ArrayBuffer(parts.reduce((total, [size]) => total + size, 0)));
  let offset = 0;
  for (const [size, value] of parts) {
    if (size === 2) view.setUint16(offset, value, true);
    else view.setUint32(offset, value, true);
    offset += size;
  }
  return new Uint8Array(view.buffer);
}

/** Local time in the MS-DOS form zip uses: two-second steps, years from 1980. */
function dosDateTime(date: Date): { time: number; day: number } {
  return {
    time: (date.getHours() << 11) | (date.getMinutes() << 5) | (date.getSeconds() >> 1),
    day: ((date.getFullYear() - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate(),
  };
}

/**
 * Put text files into one zip archive.
 *
 * @param entries - files in archive order, with unique names
 * @param modified - time stamped on every file
 * @returns archive bytes
 */
export function storedZip(entries: readonly ZipEntry[], modified: Date): Uint8Array<ArrayBuffer> {
  const encoder = new TextEncoder();
  const { time, day } = dosDateTime(modified);
  const chunks: Uint8Array[] = [];
  const directory: Uint8Array[] = [];
  let offset = 0;
  for (const entry of entries) {
    const name = encoder.encode(entry.name);
    const data = encoder.encode(entry.text);
    /* The part both headers share: version needed, flags, method 0 (stored), time, checksum, sizes, name and extra. */
    const shared = [
      [2, VERSION],
      [2, UTF8_NAMES],
      [2, 0],
      [2, time],
      [2, day],
      [4, crc32(data)],
      [4, data.length],
      [4, data.length],
      [2, name.length],
      [2, 0],
    ] as const;
    chunks.push(fields([4, LOCAL_HEADER], ...shared), name, data);
    /* Then comment length, disk number, internal and external attributes, and where the local header starts. */
    directory.push(
      fields([4, CENTRAL_HEADER], [2, VERSION], ...shared, [2, 0], [2, 0], [2, 0], [4, 0], [4, offset]),
      name,
    );
    offset += 30 + name.length + data.length;
  }
  const directorySize = directory.reduce((total, chunk) => total + chunk.length, 0);
  const end = fields(
    [4, END_OF_DIRECTORY],
    [2, 0],
    [2, 0],
    [2, entries.length],
    [2, entries.length],
    [4, directorySize],
    [4, offset],
    [2, 0],
  );
  const archive = new Uint8Array(offset + directorySize + end.length);
  let position = 0;
  for (const chunk of [...chunks, ...directory, end]) {
    archive.set(chunk, position);
    position += chunk.length;
  }
  return archive;
}
