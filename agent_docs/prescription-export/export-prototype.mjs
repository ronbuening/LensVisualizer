/**
 * Prescription export prototype: one lens state -> Zemax .zmx, CODE V .seq and OSLO .len text.
 *
 * Reference for the staged work in PRESCRIPTION_EXPORT_PLAN.md, not production code. It reads the engine's prepared
 * state, never authored rows. Usage, from the repository root:
 *   node --import ./scripts/ts-js-specifier-hook-register.mjs agent_docs/prescription-export/export-prototype.mjs \
 *     <out-dir> [--zoom=t] [--focus=t] [--shard=i/n] [lens-key ...]
 * Writes <key>.zmx, <key>.seq, <key>.len and <key>.ref.json (rays traced here, for check_roundtrip.py).
 */
import console from "node:console";
import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import process from "node:process";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();
const load = (path) => import(pathToFileURL(join(ROOT, path)).href);
const { default: buildLens, prepareRuntimeState } = await load("src/optics/buildLens.ts");
const { traceEngineRay, wideOpenStopAtZoom, fopenAtZoomClamped, eflAtZoomClamped } = await load("src/optics/optics.ts");
const { LINE_NM } = await load("src/optics/chromatic.ts");
const { anchoredIndexAtWavelength } = await load("src/optics/chromatic/indexResolver.ts");
const { evaluateAperture } = await load("src/optics/trace/aperture.ts");

const FLAT_R = 1e10;
/**
 * Wavelengths written, primary first. The primary is the line the source prints its index for: an e or D
 * prescription traced at d is another lens state, off by up to 0.05 mm at the image.
 */
const LINES = {
  d: [LINE_NM.d, LINE_NM.F, LINE_NM.C, LINE_NM.g],
  D: [LINE_NM.D, LINE_NM.F, LINE_NM.C, LINE_NM.g],
  e: [LINE_NM.e, LINE_NM.FPrime, LINE_NM.CPrime, LINE_NM.g],
};
/** A Zemax model glass is defined at these lines whatever the primary wavelength is. */
const MODEL_LINES = LINES.d;

/** File text is ASCII: OSLO refuses Unicode .zmx, and every reader checked takes it. */
export const ascii = (text) =>
  String(text)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u2010-\u2015\u2212]/g, "-")
    .replace(/ß/g, "ss")
    .replace(/[^\x20-\x7e]/g, "?");
/** Shortest text that reads back as the same double. */
const num = (value) => (Object.is(value, -0) ? "0" : String(value)).replace("e", "E");

/** Nanometres to micrometres without binary noise (0.5875618, not 0.5875617999999999). */
const micron = (nm) => Number((nm / 1000).toFixed(9));

/** Why a state has no file in any sequential format, as codes the UI words. */
export function modelProblems(L, state) {
  const problems = [];
  if (L.isFoldedOptics) problems.push("folded-path");
  if (state.surfaces.some((surface) => surface.diffractive)) problems.push("diffractive-surface");
  if (L.imageSurface) problems.push("curved-image");
  return problems;
}

/** The neutral export model: everything a writer needs, in tracing order, millimetres, light travelling +z. */
export function exportModel(L, { focusT = 0, zoomT = 0 } = {}) {
  const state = prepareRuntimeState(L, focusT, zoomT);
  const problems = modelProblems(L, state);
  const references = new Set(state.lens.elements.map((element) => element.source.indexReference ?? "d"));
  if (references.size > 1) problems.push("mixed-index-reference");
  if (problems.length) return { ok: false, problems };
  const linesNm = LINES[[...references][0] ?? "d"];
  const stopRadius = wideOpenStopAtZoom(zoomT, L);
  const last = state.surfaces.length - 1;
  const elements = new Map(state.lens.elements.map((element) => [element.id, element.source]));
  const surfaces = [];
  state.surfaces.forEach((surface, index) => {
    const isStop = index === L.stopIdx;
    const thickness = index === last ? state.imgZ - state.z[index] : surface.d;
    const terms = Object.entries(surface.asphere ?? {})
      .filter(([key, value]) => key !== "K" && value)
      .map(([key, coeff]) => ({ power: Number(key.slice(1)), coeff }))
      .sort((a, b) => a.power - b.power);
    const aperture = evaluateAperture(state.traceGeometry, surface, 0, isStop ? stopRadius : undefined);
    const element = surface.nd === 1 ? undefined : elements.get(surface.elemId);
    const row = {
      label: surface.label,
      radius: Math.abs(surface.R) > FLAT_R ? null : surface.R,
      conic: surface.asphere?.K ?? 0,
      terms,
      thickness,
      semiDiameter: aperture.semiDiameter ?? surface.sd,
      clips: aperture.semiDiameter !== null,
      isStop,
      indices: surface.nd === 1 ? null : linesNm.map((nm) => anchoredIndexAtWavelength(state, index, nm)),
      modelIndices: surface.nd === 1 ? null : MODEL_LINES.map((nm) => anchoredIndexAtWavelength(state, index, nm)),
      glass: element?.glass ?? null,
    };
    const mask = surface.airAperture;
    const offset = mask && (mask.from === "current" ? mask.offsetMm : thickness + mask.offsetMm);
    if (mask && offset >= 0 && offset <= thickness) {
      surfaces.push({ ...row, thickness: offset });
      surfaces.push({
        label: mask.label,
        radius: null,
        conic: 0,
        terms: [],
        thickness: thickness - offset,
        semiDiameter: mask.sd,
        clips: true,
        isStop: false,
        indices: null,
        modelIndices: null,
        glass: null,
      });
    } else surfaces.push(row);
  });
  const fNumber = fopenAtZoomClamped(zoomT, L);
  // Prototype only: the nearer end's value. Production interpolates between zoom stations.
  const halfField = L.zoomHalfFields ? L.zoomHalfFields.at(zoomT < 0.5 ? 0 : -1) : L.halfField;
  return {
    ok: true,
    state,
    key: L.source.key ?? state.lens.key,
    name: ascii(L.source.name ?? state.lens.key),
    linesNm,
    surfaces,
    stopRadius,
    fNumber,
    entrancePupilDiameter: eflAtZoomClamped(zoomT, L) / fNumber,
    halfFieldDeg: Math.min(halfField, 89),
  };
}

/* -- Zemax .zmx -- */

const NORMAL_LINE = (vd) => 0.6438 - 0.001682 * vd;
function modelGlass([nd, nF, nC, ng]) {
  const vd = nF === nC ? 0 : (nd - 1) / (nF - nC);
  return { nd, vd, dPgF: vd ? (ng - nF) / (nF - nC) - NORMAL_LINE(vd) : 0 };
}

function zmxShape(surface) {
  const curvature = surface.radius === null ? 0 : 1 / surface.radius;
  const lines = [`  CURV ${num(curvature)} 0 0 0 0 ""`];
  if (surface.conic) lines.push(`  CONI ${num(surface.conic)}`);
  const powers = surface.terms.map((term) => term.power);
  if (!powers.length) return ["  TYPE STANDARD", ...lines];
  const odd = powers.some((power) => power % 2);
  const top = powers.at(-1);
  if (!odd && top <= 16)
    return ["  TYPE EVENASPH", ...lines, ...surface.terms.map((t) => `  PARM ${t.power / 2} ${num(t.coeff)}`)];
  // Extended types: XDAT 1 is the last term number, 2 the normalisation radius (1 mm keeps our coefficients).
  const position = (power) => (odd ? power : power / 2);
  const values = Array.from({ length: position(top) }, () => 0);
  for (const term of surface.terms) values[position(term.power) - 1] = term.coeff;
  return [
    `  TYPE ${odd ? "XOSPHERE" : "XASPHERE"}`,
    ...lines,
    ...[position(top), 1, ...values].map((value, i) => `  XDAT ${i + 1} ${num(value)} 0 0 1 0 0 ""`),
  ];
}

export function toZmx(model) {
  const fields = [0, 0.7, 1].map((f) => num(f * model.halfFieldDeg));
  const pad = (values, fill) => [...values, ...Array(12 - values.length).fill(fill)].join(" ");
  const out = [
    "VERS 140124 258 36214",
    "MODE SEQ",
    `NAME ${model.name}`,
    "UNIT MM X W X CM MR CPMM",
    "FLOA",
    "ENVD 20 1 0",
    `FTYP 0 0 3 ${model.linesNm.length} 0 0 0`,
    `XFLN ${pad([0, 0, 0], 0)}`,
    `YFLN ${pad(fields, 0)}`,
    `FWGN ${pad([1, 1, 1], 1)}`,
    ...model.linesNm.map((nm, i) => `WAVM ${i + 1} ${num(micron(nm))} 1`),
    "PWAV 1",
    "SURF 0",
    "  TYPE STANDARD",
    '  CURV 0 0 0 0 0 ""',
    "  DISZ INFINITY",
  ];
  model.surfaces.forEach((surface, i) => {
    out.push(`SURF ${i + 1}`);
    if (surface.isStop) out.push("  STOP");
    out.push(...zmxShape(surface));
    out.push(`  COMM ${ascii([surface.label, surface.glass].filter(Boolean).join(" | "))}`);
    out.push(`  DISZ ${num(surface.thickness)}`);
    if (surface.indices) {
      const glass = modelGlass(surface.modelIndices);
      out.push(`  GLAS ___BLANK 1 0 ${num(glass.nd)} ${num(glass.vd)} ${num(glass.dPgF)} 0 0 0 0 0`);
    }
    out.push(`  DIAM ${num(surface.semiDiameter)} ${surface.clips ? 1 : 0} 0 0 1 ""`);
    const airBothSides = !surface.indices && !(i > 0 && model.surfaces[i - 1].indices);
    if (surface.clips && airBothSides) out.push(`  CLAP 0 ${num(surface.semiDiameter)} 0`);
  });
  out.push(`SURF ${model.surfaces.length + 1}`, "  TYPE STANDARD", '  CURV 0 0 0 0 0 ""', "  DISZ 0");
  return out.join("\r\n") + "\r\n";
}

/** One short name per distinct set of indices, for formats that define glasses by index. */
function glassNames() {
  const glasses = new Map();
  const nameOf = (surface) => {
    const id = surface.indices.join();
    if (!glasses.has(id)) glasses.set(id, { ...surface, name: `LV${glasses.size + 1}` });
    return glasses.get(id).name;
  };
  return { glasses, nameOf };
}

/* -- CODE V .seq -- */

const CODEV_LETTERS = { 4: "A", 6: "B", 8: "C", 10: "D", 12: "E", 14: "F", 16: "G", 18: "H", 20: "J" };

export function toSeq(model) {
  if (model.surfaces.some((s) => s.terms.some((term) => !CODEV_LETTERS[term.power]))) return null;
  // CODE V sorts WL to descending order, then applies REF by position.
  const order = model.linesNm.map((nm, i) => [nm, i]).sort((a, b) => b[0] - a[0]);
  const { glasses, nameOf } = glassNames();
  const body = [];
  for (const surface of model.surfaces) {
    const glass = surface.indices ? ` '${nameOf(surface)}'` : "";
    body.push(`S ${num(surface.radius ?? 0)} ${num(surface.thickness)}${glass} ! ${ascii(surface.label)}`);
    if (surface.isStop) body.push("  STO");
    if (surface.terms.length) body.push("  ASP");
    else if (surface.conic) body.push("  CON");
    if (surface.conic) body.push(`  K ${num(surface.conic)}`);
    for (const term of surface.terms) body.push(`  ${CODEV_LETTERS[term.power]} ${num(term.coeff)}`);
    if (surface.clips) body.push(`  CIR ${num(surface.semiDiameter)}`);
  }
  const out = [
    "LEN NEW",
    "RDM Y",
    `TITLE '${model.name.replace(/['!&;]/g, " ")}'`,
    "DIM M",
    `EPD ${num(model.entrancePupilDiameter)}`,
    `WL ${order.map(([nm]) => num(nm)).join(" ")}`,
    `REF ${order.findIndex(([, i]) => i === 0) + 1}`,
    `WTW ${order.map(() => 1).join(" ")}`,
    `YAN ${[0, 0.7, 1].map((f) => num(f * model.halfFieldDeg)).join(" ")}`,
    "PRV",
    `  PWL ${order.map(([nm]) => num(nm)).join(" ")}`,
    ...[...glasses.values()].map(
      (g) => `  '${g.name}' ${order.map(([, i]) => g.indices[i].toFixed(8)).join(" ")} ! ${ascii(g.glass ?? "")}`,
    ),
    "END",
    "SO 0 1E+10",
    ...body,
    "SI 0 0",
    "GO",
  ];
  return out.join("\r\n") + "\r\n";
}

/* -- OSLO .len -- */

export function toLen(model) {
  const count = model.surfaces.length + 1;
  const lines = model.linesNm.slice(0, 3);
  const out = [
    "// OSLO 6.1 0 0 0",
    `LEN NEW "${model.name.replace(/["\\]/g, "")}" ${num(eflOf(model))} ${count}`,
    `EBR ${num(model.entrancePupilDiameter / 2)}`,
    `ANG ${num(model.halfFieldDeg)}`,
    'DES "Surface & Stop"',
    "UNI 1.0",
    `WV ${lines.map((nm) => num(micron(nm))).join(" ")}`,
    "AIR",
    "  TH 1.0E+20",
    "NXT",
  ];
  const { nameOf } = glassNames();
  model.surfaces.forEach((surface) => {
    // Model glass by index: a name, then one index per wavelength in WV order.
    const indices = surface.indices?.slice(0, 3).map((n) => n.toFixed(8));
    out.push(indices ? `GLA MOD ${nameOf(surface)} ${indices.join(" ")}` : "AIR");
    if (surface.radius !== null) out.push(`  RD ${num(surface.radius)}`);
    out.push(`  TH ${num(surface.thickness)}`);
    out.push(`  AP ${surface.clips ? "CHK " : ""}${num(surface.semiDiameter)}`);
    if (surface.isStop) out.push("  AST");
    if (surface.conic) out.push(`  CC ${num(surface.conic)}`);
    if (surface.terms.length) {
      const powers = surface.terms.map((term) => term.power);
      const odd = powers.some((power) => power % 2);
      const legacy = { 4: "AD", 6: "AE", 8: "AF", 10: "AG" };
      if (powers.every((power) => legacy[power]))
        for (const term of surface.terms) out.push(`  ${legacy[term.power]} ${num(term.coeff)}`);
      else {
        // ASR: ASi multiplies r^(2i). ARA: ASi multiplies r^i.
        const order = (power) => (odd ? power : power / 2);
        out.push(`  ASP ${odd ? "ARA" : "ASR"} ${order(powers.at(-1))}`);
        for (const term of surface.terms) out.push(`  AS${order(term.power)} ${num(term.coeff)}`);
      }
    }
    out.push("NXT");
  });
  out.push("AIR", `WV ${lines.map((nm) => num(micron(nm))).join(" ")}`, "WW 1 1 1", `END ${count}`);
  return out.join("\r\n") + "\r\n";
}
const eflOf = (model) => model.entrancePupilDiameter * model.fNumber;

/* -- Reference rays, traced here at one wavelength -- */

function referenceRays(model, wavelengthNm) {
  const { state } = model;
  const z0 = -50;
  const rays = [];
  const reach = Math.min(model.entrancePupilDiameter / 2, state.surfaces[0].sd);
  for (const slope of [0, 0.3 * Math.tan((Math.min(model.halfFieldDeg, 60) * Math.PI) / 180)])
    for (const share of [-0.9, -0.5, 0.001, 0.5, 0.9]) {
      const norm = Math.hypot(1, slope);
      const y = share * reach + slope * z0;
      const ray = { origin: [0.1 * reach, y, z0], direction: [0, slope / norm, 1 / norm] };
      const indexAtSurface = (index) => anchoredIndexAtWavelength(state, index, wavelengthNm);
      const trace = traceEngineRay(state, ray, { checkSemiDiameter: false, indexAtSurface });
      if (trace.status !== "ok") continue;
      const [px, py, pz] = trace.terminalPoint;
      const [dx, dy, dz] = trace.terminalDirection;
      const t = (state.imgZ - pz) / dz;
      rays.push({ ...ray, image: [px + dx * t, py + dy * t], out: [dx, dy, dz] });
    }
  return rays;
}

/* -- Batch run -- */

const [outDir, ...rest] = process.argv.slice(2);
if (outDir) {
  mkdirSync(outDir, { recursive: true });
  const [shard, shards] = (rest.find((a) => a.startsWith("--shard="))?.slice(8) ?? "0/1").split("/").map(Number);
  const control = (name) => Number(rest.find((a) => a.startsWith(`--${name}=`))?.split("=")[1] ?? 0);
  const at = { zoomT: control("zoom"), focusT: control("focus") };
  const wanted = new Set(rest.filter((a) => !a.startsWith("--")));
  const files = readdirSync(join(ROOT, "src/lens-data"), { recursive: true })
    .filter((f) => f.endsWith(".data.ts"))
    .sort();
  const summary = {};
  for (const [i, file] of files.entries()) {
    if (i % shards !== shard) continue;
    const data = (await load(join("src/lens-data", file))).default;
    if (wanted.size && !wanted.has(data.key)) continue;
    const L = buildLens(data);
    if (at.zoomT && !L.isZoom) continue;
    const model = exportModel(L, at);
    if (!model.ok) {
      summary[data.key] = model.problems;
      continue;
    }
    writeFileSync(join(outDir, `${data.key}.zmx`), toZmx(model));
    writeFileSync(join(outDir, `${data.key}.len`), toLen(model));
    const seq = toSeq(model);
    if (seq) writeFileSync(join(outDir, `${data.key}.seq`), seq);
    else summary[data.key] = ["codev-odd-asphere"];
    writeFileSync(
      join(outDir, `${data.key}.ref.json`),
      JSON.stringify({
        key: data.key,
        surfaces: model.surfaces.map(({ modelIndices, ...surface }) => ({
          ...surface,
          indexD: modelIndices?.[0] ?? null,
        })),
        imageZ: model.state.imgZ,
        linesNm: model.linesNm,
        rays: referenceRays(model, model.linesNm[0]),
        raysD: referenceRays(model, LINE_NM.d),
      }),
    );
  }
  console.log(JSON.stringify(summary));
}
