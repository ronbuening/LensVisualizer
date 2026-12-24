/**
 * Round-trip audit of every exported prescription: this site writes each catalog lens as .zmx, .seq, .len and .csv,
 * optiland reads the files back, and rays traced there must land where ours do.
 *
 * On demand only: it needs Python 3.11+ with optiland, which CI does not install.
 *
 *   python3.11 -m venv /tmp/optiland
 *   /tmp/optiland/bin/pip install "git+https://github.com/optiland/optiland@a9e544a2"
 *   npm run audit:prescription-export -- --python=/tmp/optiland/bin/python
 *
 * --state=wide,tele,close,ring picks positions: infinity at the first zoom station, infinity at the last one (zooms),
 * close focus at the first, and the aberration-control ring at its far end (lenses that have one). --jobs=n sets the
 * number of processes, --out=dir keeps the files, --json prints the full report, and lens keys narrow the catalog.
 * Exits 1 on any failure and 2 when optiland is missing, which means the audit did not run.
 *
 * What it cannot show: that OpticStudio, CODE V or OSLO opens the files.
 */

import { execFile } from "node:child_process";
import console from "node:console";
import { mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { availableParallelism, tmpdir } from "node:os";
import { join, resolve } from "node:path";
import process from "node:process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { promisify } from "node:util";
import { buildLens } from "../src/optics/buildLens.js";
import { LINE_NM, anchoredIndexAtWavelength } from "../src/optics/chromatic.js";
import { entrancePupilAtState } from "../src/optics/fieldGeometry.js";
import {
  fopenAtZoomClamped,
  prepareRuntimeState,
  stopSemiDiameterForFNumber,
  traceEngineRay,
} from "../src/optics/optics.js";
import { buildExportModel, exportPrescription } from "../src/optics/prescriptionExport.js";

const run = promisify(execFile);
const MAX_OUTPUT_BYTES = 256 * 1024 * 1024;
const OPTILAND = "git+https://github.com/optiland/optiland@a9e544a2";
const FORMATS = ["zemax", "codev", "oslo", "csv"];
const STATES = {
  wide: { controls: { focusT: 0, zoomT: 0, aberrationT: 0 }, applies: () => true },
  tele: { controls: { focusT: 0, zoomT: 1, aberrationT: 0 }, applies: (lens) => lens.isZoom },
  close: { controls: { focusT: 1, zoomT: 0, aberrationT: 0 }, applies: () => true },
  ring: { controls: { focusT: 0, zoomT: 0, aberrationT: 1 }, applies: (lens) => Boolean(lens.aberrationControl) },
};

const args = process.argv.slice(2);
const option = (name) => args.find((arg) => arg.startsWith(`--${name}=`))?.slice(name.length + 3);
const keys = args.filter((arg) => !arg.startsWith("--"));
const states = (option("state") ?? Object.keys(STATES).join(",")).split(",");
const unknown = states.filter((state) => !STATES[state]);
if (unknown.length) throw new Error(`Unknown --state ${unknown.join(", ")}; use ${Object.keys(STATES).join(", ")}.`);

const worker = option("worker");
if (worker) {
  const [shard, shards] = worker.split("/").map(Number);
  console.log(JSON.stringify(await writeShard(option("out"), shard, shards)));
} else await main();

/* ── Runner ── */

async function main() {
  const python = option("python") ?? process.env.OPTILAND_PYTHON ?? "python3";
  try {
    await run(python, ["-c", "import optiland"]);
  } catch {
    console.error(`The audit did not run: ${python} cannot import optiland.`);
    console.error(`Install it in a virtual environment (Python 3.11 or later) and pass --python=<its python>:`);
    console.error(`  pip install "${OPTILAND}"`);
    process.exitCode = 2;
    return;
  }
  const jobs = Number(option("jobs") ?? Math.min(availableParallelism(), 8));
  const kept = option("out");
  const out = kept ? resolve(kept) : mkdtempSync(join(tmpdir(), "prescription-export-"));
  const shards = Array.from({ length: jobs }, (_, i) => `${i}/${jobs}`);
  try {
    for (const state of states) mkdirSync(join(out, state), { recursive: true });
    const written = await inParallel(jobs, shards, (shard) =>
      runJson(process.execPath, [
        ...process.execArgv,
        fileURLToPath(import.meta.url),
        `--worker=${shard}`,
        `--out=${out}`,
        `--state=${states.join(",")}`,
        ...keys,
      ]),
    );
    const checker = fileURLToPath(new URL("audit-prescription-export.py", import.meta.url));
    const tasks = states.flatMap((state) => shards.map((shard) => ({ state, shard })));
    const read = await inParallel(jobs, tasks, async ({ state, shard }) => ({
      state,
      formats: await runJson(python, [checker, join(out, state), `--shard=${shard}`, ...keys]),
    }));
    report(written, read);
  } finally {
    if (!kept) rmSync(out, { recursive: true, force: true });
  }
}

async function runJson(command, commandArgs) {
  const { stdout } = await run(command, commandArgs, { maxBuffer: MAX_OUTPUT_BYTES });
  return JSON.parse(stdout);
}

async function inParallel(limit, tasks, perform) {
  const results = [];
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(limit, tasks.length) }, async () => {
      while (next < tasks.length) {
        const index = next++;
        results[index] = await perform(tasks[index]);
      }
    }),
  );
  return results;
}

function report(written, read) {
  const summary = {};
  for (const state of states) {
    summary[state] = {};
    for (const { formats } of read.filter((entry) => entry.state === state)) {
      for (const [format, entry] of Object.entries(formats)) {
        const total = (summary[state][format] ??= { files: 0, withoutRays: 0, worst: {}, failed: {} });
        total.files += entry.files;
        total.withoutRays += entry.withoutRays;
        Object.assign(total.failed, entry.failed);
        for (const [quantity, value] of Object.entries(entry.worst))
          total.worst[quantity] = Math.max(total.worst[quantity] ?? 0, value);
      }
    }
  }
  const refused = Object.assign({}, ...written.map((shard) => shard.refused));
  const errors = written.flatMap((shard) => shard.errors);
  const notes = {};
  for (const shard of written)
    for (const [note, count] of Object.entries(shard.notes)) notes[note] = (notes[note] ?? 0) + count;
  const failures =
    errors.length +
    Object.values(summary)
      .flatMap((formats) => Object.values(formats))
      .reduce((total, { failed }) => total + Object.keys(failed).length, 0);

  if (args.includes("--json")) console.log(JSON.stringify({ summary, refused, notes, errors }, null, 1));
  else {
    console.log("state  format  files  no rays  failed  largest differences");
    for (const [state, formats] of Object.entries(summary))
      for (const [format, { files, withoutRays, failed, worst }] of Object.entries(formats)) {
        const differences = Object.entries(worst).map(([quantity, value]) => `${quantity} ${value.toExponential(1)}`);
        console.log(
          `${state.padEnd(6)} ${format.padEnd(6)} ${String(files).padStart(6)} ${String(withoutRays).padStart(8)} ${String(
            Object.keys(failed).length,
          ).padStart(7)}  ${differences.join(", ")}`,
        );
        for (const [key, reason] of Object.entries(failed)) console.log(`  FAILED ${key}: ${JSON.stringify(reason)}`);
      }
    for (const error of errors) console.log(`  FAILED ${error}`);
    console.log(`\nNotes on written files, by state: ${JSON.stringify(notes)}`);
    console.log("\nRefused for the lens formats (hidden lenses in brackets):");
    const byProblem = {};
    for (const [key, { problems, visible }] of Object.entries(refused).sort())
      (byProblem[problems.join(" + ")] ??= []).push(visible ? key : `[${key}]`);
    for (const [problem, lenses] of Object.entries(byProblem))
      console.log(`  ${problem} (${lenses.length}): ${lenses.join(" ")}`);
  }
  console.log(failures ? `\n${failures} failures.` : "\n0 failures.");
  if (failures) process.exitCode = 1;
}

/* ── Worker: files and reference rays ── */

async function writeShard(out, shard, shards) {
  const wanted = new Set(keys);
  const result = { refused: {}, notes: {}, errors: [] };
  const files = readdirSync("src/lens-data", { recursive: true })
    .filter((file) => file.endsWith(".data.ts"))
    .sort()
    .filter((_, i) => i % shards === shard)
    .map((file) => resolve("src/lens-data", file));
  for (const file of files) {
    const data = (await import(pathToFileURL(file))).default;
    if (wanted.size && !wanted.has(data.key)) continue;
    const lens = buildLens(data);
    for (const state of states) {
      if (!STATES[state].applies(lens)) continue;
      try {
        writeState(join(out, state), data, lens, STATES[state].controls, state, result);
      } catch (error) {
        result.errors.push(`${data.key} at ${state}: ${error.message}`);
      }
    }
  }
  return result;
}

function writeState(folder, data, lens, { focusT, zoomT, aberrationT }, stateName, result) {
  const { key } = data;
  const fNumber = fopenAtZoomClamped(zoomT, lens);
  const stopSemiDiameterMm = stopSemiDiameterForFNumber(fNumber, zoomT, lens);
  const state = prepareRuntimeState(lens, focusT, zoomT, aberrationT);
  const request = { state, stopSemiDiameterMm, fNumber };
  for (const format of FORMATS) {
    const exported = exportPrescription(request, format);
    if (!exported.ok) {
      const known = result.refused[key]?.problems ?? [];
      result.refused[key] = {
        problems: [...new Set([...known, ...exported.problems])],
        visible: data.visible !== false,
      };
      continue;
    }
    for (const note of exported.notes) {
      const id = `${stateName} ${exported.extension} ${note}`;
      result.notes[id] = (result.notes[id] ?? 0) + 1;
    }
    if (/(^|[^\r])\n|\r(?!\n)/.test(exported.text)) throw new Error(`${format} has a line end other than CRLF`);
    if (format !== "csv" && /[^\x20-\x7e\r\n]/.test(exported.text)) throw new Error(`${format} is not ASCII`);
    writeFileSync(join(folder, `${key}.${exported.extension}`), exported.text);
  }
  const model = buildExportModel(request);
  const sequential = !lens.isFoldedOptics && model.primaryLine !== null;
  const pupil = sequential
    ? entrancePupilAtState(stopSemiDiameterMm, focusT, zoomT, lens, undefined, aberrationT)
    : null;
  writeFileSync(
    join(folder, `${key}.ref.json`),
    JSON.stringify({
      key,
      surfaces: model.surfaces,
      linesNm: model.wavelengthsNm,
      objectDistanceMm: model.objectDistanceMm,
      focalLengthMm: model.focalLengthMm,
      entrancePupilDiameterMm: pupil && 2 * pupil.epSD,
      halfFieldDeg: model.halfFieldDeg,
      rays: pupil ? referenceRays(model, pupil.epSD, model.wavelengthsNm[0]) : [],
      raysD: pupil ? referenceRays(model, pupil.epSD, LINE_NM.d) : [],
    }),
  );
}

/** Skew rays across the pupil on axis and at a moderate slope, and from the axial object point when it is finite. */
function referenceRays({ request, halfFieldDeg, objectDistanceMm }, pupilRadius, wavelengthNm) {
  const { state } = request;
  const z0 = -50;
  const reach = Math.min(pupilRadius, state.surfaces[0].sd);
  const slope = 0.3 * Math.tan((Math.min(halfFieldDeg, 60) * Math.PI) / 180);
  const launches = [0, slope].flatMap((uy) =>
    [-0.9, -0.5, 0.001, 0.5, 0.9].map((share) => ({ x: 0.1 * reach, y: share * reach, ux: 0, uy })),
  );
  if (objectDistanceMm !== null)
    for (const share of [-0.7, 0.3, 0.8]) {
      const [x, y] = [0.1 * reach, share * reach];
      launches.push({ x, y, ux: x / objectDistanceMm, uy: y / objectDistanceMm });
    }
  return launches.flatMap(({ x, y, ux, uy }) => {
    const norm = Math.hypot(ux, uy, 1);
    const ray = { origin: [x + ux * z0, y + uy * z0, z0], direction: [ux / norm, uy / norm, 1 / norm] };
    const trace = traceEngineRay(state, ray, {
      checkSemiDiameter: false,
      indexAtSurface: (index) => anchoredIndexAtWavelength(state, index, wavelengthNm),
    });
    if (trace.status !== "ok") return [];
    const [px, py, pz] = trace.terminalPoint;
    const [dx, dy, dz] = trace.terminalDirection;
    const t = (state.imgZ - pz) / dz;
    return [{ ...ray, image: [px + dx * t, py + dy * t] }];
  });
}
