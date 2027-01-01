/**
 * Rewrites a draft's JSON into a shorter JSON before `codec.ts` compresses it. FROZEN with the rest of version 1.
 *
 * - A glass picked from the catalog, `"nd":…,"vd":…,"glass":"…"`, becomes `"g":"xY"`, its place in `glasses.txt`. That
 *   list is a copy made for this version, so a later catalog correction never changes an old link.
 * - Zoom tables change smoothly from station to station. Each column is stored as whole numbers in the table's last
 *   decimal place, as differences from a straight or curved continuation of the rows above.
 */

type Json = null | boolean | number | string | Json[] | JsonObject;
interface JsonObject {
  [key: string]: Json;
}

const isObject = (value: Json | undefined): value is JsonObject =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const isNumbers = (values: Json[]): values is number[] => values.every((value) => typeof value === "number");

/** Marks text that is carried as it is, because packing would not restore it exactly. Packed JSON never starts so. */
const VERBATIM = "=";

const LETTERS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
const GLASS = /"nd":[\d.]+,"vd":[\d.]+,"glass":"(?:[^"\\]|\\.)*"/g;
const GLASS_CODE = /"g":"([A-Za-z]{2})"/g;

export interface GlassTable {
  codes: ReadonlyMap<string, string>;
  fields: ReadonlyMap<string, string>;
}

/** @param text - one `name<tab>nd<tab>vd` line per glass; a glass's line number is its code */
export function readGlassTable(text: string): GlassTable {
  const rows = text
    .trimEnd()
    .split("\n")
    .map((line, i) => {
      const [name, nd, vd] = line.split("\t");
      const code = LETTERS[Math.floor(i / LETTERS.length)] + LETTERS[i % LETTERS.length];
      return [code, `"nd":${nd},"vd":${vd},"glass":${JSON.stringify(name)}`] as const;
    });
  return { codes: new Map(rows.map(([code, fields]) => [fields, code])), fields: new Map(rows) };
}

const MAX_DECIMALS = 9;
/** Far enough below 2^53 that no prediction or difference rounds. */
const MAX_WHOLE = 2 ** 48;

/** Continuation of a column from the three values above: none, the last one, a line or a parabola. */
const PREDICTORS = [
  () => 0,
  (a: number) => a,
  (a: number, b: number) => 2 * a - b,
  (a: number, b: number, c: number) => 3 * a - 3 * b + c,
] as const;
/** A column's first rows have fewer values above them, so they use a simpler continuation. */
const predict = (column: readonly number[], row: number, order: number): number =>
  PREDICTORS[Math.min(order, row)](column[row - 1], column[row - 2], column[row - 3]);

function decimals(value: number): number {
  const text = String(value);
  if (text.includes("e")) return Infinity;
  const point = text.indexOf(".");
  return point < 0 ? 0 : text.length - point - 1;
}

/**
 * @param columns - equally long columns of one table
 * @returns `[decimals, [mode, …differences], …]`, or null for a table this form cannot hold. `mode` is the predictor's
 *   order, plus 4 when the column is taken relative to the one before it
 */
function packColumns(columns: readonly number[][]): Json[] | null {
  const places = Math.max(...columns.flat().map(decimals));
  if (places > MAX_DECIMALS) return null;
  const scale = 10 ** places;
  const whole = columns.map((column) => column.map((value) => Math.round(value * scale)));
  if (whole.flat().some((value) => Math.abs(value) > MAX_WHOLE)) return null;
  const packed = whole.map((column, i) => {
    let best: number[] = [];
    let bestLength = Infinity;
    for (const relative of i > 0 ? [0, 4] : [0]) {
      const base = relative ? column.map((value, row) => value - whole[i - 1][row]) : column;
      for (let order = 0; order < PREDICTORS.length; order++) {
        const differences = base.map((value, row) => value - predict(base, row, order));
        const length = String(differences).length;
        if (length < bestLength) {
          best = [relative + order, ...differences];
          bestLength = length;
        }
      }
    }
    return best;
  });
  return [places, ...packed];
}

function unpackColumns([places, ...packed]: Json[]): number[][] {
  const scale = 10 ** (places as number);
  const whole: number[][] = [];
  for (const [mode, ...differences] of packed as number[][]) {
    const base: number[] = [];
    for (const difference of differences) base.push(difference + predict(base, base.length, mode & 3));
    const before = whole.at(-1);
    whole.push(mode & 4 ? base.map((value, row) => value + before![row]) : base);
  }
  return whole.map((column) => column.map((value) => value / scale));
}

const transpose = <T>(rows: readonly (readonly T[])[]): T[][] => rows[0].map((_, i) => rows.map((row) => row[i]));

/** A spacing table: one row per zoom station, one number per focus position. */
function packTable(values: Json): Json {
  if (!Array.isArray(values) || values.length < 2) return values;
  const rows = values as Json[][];
  const width = Array.isArray(rows[0]) ? rows[0].length : 0;
  if (width === 0 || !rows.every((row) => Array.isArray(row) && row.length === width && isNumbers(row))) return values;
  return packColumns(transpose(rows as number[][])) ?? values;
}
const unpackTable = (values: Json): Json =>
  Array.isArray(values) && typeof values[0] === "number" ? transpose(unpackColumns(values)) : values;

/** Station records with equal fields become one list per field: packed numbers, or `{ "r": [...] }` as they are. */
function packStations(stations: Json): Json {
  if (!Array.isArray(stations) || stations.length < 2 || !stations.every(isObject)) return stations;
  const keys = Object.keys(stations[0]);
  if (keys.length === 0 || !stations.every((station) => String(Object.keys(station)) === String(keys))) return stations;
  return Object.fromEntries(
    keys.map((key) => {
      const column = stations.map((station) => station[key]);
      return [key, (isNumbers(column) && packColumns([column])) || { r: column }];
    }),
  );
}
function unpackStations(stations: Json): Json {
  if (!isObject(stations)) return stations;
  const columns = Object.entries(stations).map(
    ([key, column]) => [key, isObject(column) ? (column.r as Json[]) : unpackColumns(column as Json[])[0]] as const,
  );
  return columns[0][1].map((_, row) => Object.fromEntries(columns.map(([key, column]) => [key, column[row]])));
}

function mapTables(draft: Json, table: (values: Json) => Json, stations: (stations: Json) => Json): Json {
  if (!isObject(draft)) return draft;
  const { gaps, zoom } = draft;
  const next = { ...draft };
  if (isObject(gaps))
    next.gaps = Object.fromEntries(
      Object.entries(gaps).map(([surface, gap]) => [
        surface,
        isObject(gap) && gap.values !== undefined ? { ...gap, values: table(gap.values) } : gap,
      ]),
    );
  if (isObject(zoom) && zoom.stations !== undefined) next.zoom = { ...zoom, stations: stations(zoom.stations) };
  return next;
}

/** @returns text for `codec.ts`, which `unpack` turns back into exactly `text` */
export function pack(text: string, glasses: GlassTable): string {
  try {
    const tables = JSON.stringify(mapTables(JSON.parse(text) as Json, packTable, packStations));
    const packed = tables.replace(GLASS, (fields) => {
      const code = glasses.codes.get(fields);
      return code ? `"g":"${code}"` : fields;
    });
    if (!packed.startsWith(VERBATIM) && unpack(packed, glasses) === text) return packed;
  } catch {
    /* Not a draft's JSON: carried as it is. */
  }
  return VERBATIM + text;
}

/** Reverses `pack`. Text that `pack` did not write may throw or come out wrong; the caller checks a checksum. */
export function unpack(packed: string, glasses: GlassTable): string {
  if (packed.startsWith(VERBATIM)) return packed.slice(VERBATIM.length);
  const tables = packed.replace(GLASS_CODE, (field, code: string) => glasses.fields.get(code) ?? field);
  return JSON.stringify(mapTables(JSON.parse(tables) as Json, unpackTable, unpackStations));
}
