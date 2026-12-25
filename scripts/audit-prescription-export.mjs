/**
 * Round-trip audit of every exported prescription: this site writes each published position of each catalog lens as
 * .zmx, .seq and .len, the .zmx also with its glass catalog, and each lens as .csv; optiland reads the files back, and
 * rays traced there must land where ours do, at every written wavelength where the file states or computes it exactly.
 *
 * On demand only: it needs Python 3.11+ with optiland, which CI does not install.
 *
 *   python3.11 -m venv /tmp/optiland
 *   /tmp/optiland/bin/pip install "git+https://github.com/optiland/optiland@a9e544a2"
 *   npm run audit:prescription-export -- --python=/tmp/optiland/bin/python
 *
 * --jobs=n sets the number of processes, --out=dir keeps the files, --json prints the full report, and lens keys narrow
 * the catalog. Exits 1 on any failure and 2 when optiland is missing, which means the audit did not run.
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
import { traceEngineRay } from "../src/optics/optics.js";
import {
  buildExportModel,
  exportGlassCatalog,
  exportPositions,
  exportPrescription,
  exportPrescriptionTable,
  exportProblems,
} from "../src/optics/prescriptionExport.js";
import { publishedFocusStations, publishedZoomStations } from "../src/optics/publishedStations.js";

const run = promisify(execFile);
const MAX_OUTPUT_BYTES = 256 * 1024 * 1024;
const OPTILAND = "git+https://github.com/optiland/optiland@a9e544a2";
const FORMATS = ["zemax", "codev", "oslo"];

const args = process.argv.slice(2);
const option = (name) => args.find((arg) => arg.startsWith(`--${name}=`))?.slice(name.length + 3);
const keys = args.filter((arg) => !arg.startsWith("--"));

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
    mkdirSync(out, { recursive: true });
    const written = await Promise.all(
      shards.map((shard) =>
        runJson(process.execPath, [
          ...process.execArgv,
          fileURLToPath(import.meta.url),
          `--worker=${shard}`,
          `--out=${out}`,
          ...keys,
        ]),
      ),
    );
    const checker = fileURLToPath(new URL("audit-prescription-export.py", import.meta.url));
    const read = await Promise.all(shards.map((shard) => runJson(python, [checker, out, `--shard=${shard}`, ...keys])));
    report(written, read);
  } finally {
    if (!kept) rmSync(out, { recursive: true, force: true });
  }
}

async function runJson(command, commandArgs) {
  const { stdout } = await run(command, commandArgs, { maxBuffer: MAX_OUTPUT_BYTES });
  return JSON.parse(stdout);
}

function report(written, read) {
  const summary = {};
  for (const groups of read)
    for (const [group, formats] of Object.entries(groups))
      for (const [format, entry] of Object.entries(formats)) {
        const total = ((summary[group] ??= {})[format] ??= { files: 0, withoutRays: 0, worst: {}, failed: {} });
        total.files += entry.files;
        total.withoutRays += entry.withoutRays;
        Object.assign(total.failed, entry.failed);
        for (const [quantity, value] of Object.entries(entry.worst))
          total.worst[quantity] = Math.max(total.worst[quantity] ?? 0, value);
      }
  const lenses = Object.assign({}, ...written.map((shard) => shard.lenses));
  const errors = written.flatMap((shard) => shard.errors);
  const leftOut = written.flatMap((shard) => shard.leftOut);
  const notes = {};
  for (const shard of written)
    for (const [note, count] of Object.entries(shard.notes)) notes[note] = (notes[note] ?? 0) + count;
  const failures =
    errors.length +
    Object.values(summary)
      .flatMap((formats) => Object.values(formats))
      .reduce((total, { failed }) => total + Object.keys(failed).length, 0);

  if (args.includes("--json")) console.log(JSON.stringify({ summary, lenses, leftOut, notes, errors }, null, 1));
  else printReport({ summary, lenses, leftOut, notes, errors });
  console.log(failures ? `\n${failures} failures.` : "\n0 failures.");
  if (failures) process.exitCode = 1;
}

function printReport({ summary, lenses, leftOut, notes, errors }) {
  const all = Object.values(lenses);
  const positions = all.reduce((total, lens) => total + lens.positions, 0);
  console.log(`${all.length} lenses, ${positions} published positions\n`);
  console.log("positions    format   files  no rays  failed  largest differences");
  for (const [group, formats] of Object.entries(summary))
    for (const [format, { files, withoutRays, failed, worst }] of Object.entries(formats)) {
      const differences = Object.entries(worst).map(([quantity, value]) => `${quantity} ${value.toExponential(1)}`);
      console.log(
        `${group.padEnd(12)} ${format.padEnd(7)} ${String(files).padStart(6)} ${String(withoutRays).padStart(8)} ${String(
          Object.keys(failed).length,
        ).padStart(7)}  ${differences.join(", ")}`,
      );
      for (const [name, reason] of Object.entries(failed)) console.log(`  FAILED ${name}: ${JSON.stringify(reason)}`);
    }
  for (const error of errors) console.log(`  FAILED ${error}`);
  console.log(`\nNotes on written files: ${JSON.stringify(notes)}`);
  console.log(`\nPublished positions left out for want of an object distance: ${leftOut.join(", ") || "none"}`);
  console.log("\nRefused for the lens formats (hidden lenses in brackets):");
  const byProblem = {};
  for (const [key, { problems, visible }] of Object.entries(lenses).sort())
    if (problems.length) (byProblem[problems.join(" + ")] ??= []).push(visible ? key : `[${key}]`);
  for (const [problem, refused] of Object.entries(byProblem))
    console.log(`  ${problem} (${refused.length}): ${refused.join(" ")}`);
}

/* ── Worker: files and reference rays ── */

async function writeShard(out, shard, shards) {
  const wanted = new Set(keys);
  const result = { lenses: {}, leftOut: [], notes: {}, errors: [] };
  const files = readdirSync("src/lens-data", { recursive: true })
    .filter((file) => file.endsWith(".data.ts"))
    .sort()
    .filter((_, i) => i % shards === shard)
    .map((file) => resolve("src/lens-data", file));
  for (const file of files) {
    const data = (await import(pathToFileURL(file))).default;
    if (wanted.size && !wanted.has(data.key)) continue;
    try {
      writeLens(out, buildLens(data), data, result);
    } catch (error) {
      result.errors.push(`${data.key}: ${error.message}`);
    }
  }
  return result;
}

function writeLens(out, lens, { key, visible }, result) {
  const positions = exportPositions(lens);
  const problems = [...new Set(FORMATS.flatMap((format) => exportProblems(lens, format)))];
  result.lenses[key] = { positions: positions.length, problems, visible: visible !== false };
  const listed = new Set(positions.map(({ zoomIndex, focusIndex }) => `${zoomIndex}/${focusIndex}`));
  for (const zoom of publishedZoomStations(lens))
    for (const focus of publishedFocusStations(lens, zoom.index))
      if (!listed.has(`${zoom.index}/${focus.index}`)) result.leftOut.push(`${key} ${zoom.index}/${focus.index}`);

  const names = new Set();
  const write = ({ fileName, text, notes }, folder = out) => {
    const path = join(folder, fileName);
    if (names.has(path)) throw new Error(`two files are named ${fileName}`);
    names.add(path);
    const extension = fileName.slice(fileName.lastIndexOf(".") + 1);
    for (const note of notes) {
      const id = `${extension} ${note}`;
      result.notes[id] = (result.notes[id] ?? 0) + 1;
    }
    if (/(^|[^\r])\n|\r(?!\n)/.test(text)) throw new Error(`${fileName} has a line end other than CRLF`);
    if (extension !== "csv" && /[^\x20-\x7e\r\n]/.test(text)) throw new Error(`${fileName} is not ASCII`);
    writeFileSync(path, text);
    return fileName;
  };
  write(exportPrescriptionTable(lens));
  // A folder of its own for each catalog: optiland lists the whole folder for every file it reads.
  const exact = join(out, `${key}.exact`);
  const withCatalog = positions.length > 0 && !exportProblems(lens, "zemax").length;
  if (withCatalog) {
    mkdirSync(exact, { recursive: true });
    for (const file of exportGlassCatalog(lens)) write(file, exact);
  }
  const reference = {
    key,
    table: positions.map((position) => referencePosition(buildExportModel(lens, position, "all"))),
    positions: positions.map((position) => {
      const exported = FORMATS.map((format) => exportPrescription(lens, position, format)).filter(({ ok }) => ok);
      const model = buildExportModel(lens, position);
      checkPublishedGaps(lens, model);
      const catalogFile =
        withCatalog && write(exportPrescription(lens, position, "zemax", { glassCatalog: true }), exact);
      return {
        files: exported.map((file) => write(file)),
        ...(withCatalog && { catalogFile: `${key}.exact/${catalogFile}` }),
        ...referencePosition(model),
        ...(exported.length && traced(lens, model)),
      };
    }),
  };
  writeFileSync(join(out, `${key}.ref.json`), JSON.stringify(reference));
}

function referencePosition({ position, surfaces, wavelengthsNm, focalLengthMm, halfFieldDeg, stopSemiDiameterMm }) {
  return { position, surfaces, linesNm: wavelengthsNm, focalLengthMm, halfFieldDeg, stopSemiDiameterMm };
}

/** A position must hold the gaps the lens data lists for its stations, not a blend of two rows. */
function checkPublishedGaps(lens, { position: { name, zoomIndex, focusIndex }, surfaces }) {
  for (const { surface, values } of lens.source.gaps) {
    const index = surfaces.findIndex(({ label }) => label === surface);
    // An extra aperture splits its gap in two rows.
    const isSplit = lens.source.surfaces.some(({ label, airAperture }) => label === surface && airAperture);
    if (isSplit) continue;
    if (index < 0) throw new Error(`no surface ${surface} for a listed gap`);
    const listed = Number(values[zoomIndex][focusIndex].toPrecision(13));
    if (surfaces[index].thickness !== listed)
      throw new Error(`the gap after ${surface} at ${name} is ${surfaces[index].thickness}, not ${listed}`);
  }
}

/** What optiland must find in a lens file beyond its rows: the pupil, and rays at every written line and the d line. */
function traced(lens, model) {
  const { position, stopSemiDiameterMm, wavelengthsNm } = model;
  const { epSD } = entrancePupilAtState(stopSemiDiameterMm, position.focusT, position.zoomT, lens);
  return {
    entrancePupilDiameterMm: 2 * epSD,
    raysByLine: wavelengthsNm.map((nm) => referenceRays(model, epSD, nm)),
    raysD: referenceRays(model, epSD, LINE_NM.d),
  };
}

/** Skew rays across the pupil on axis and at a moderate slope, and from the axial object point when it is finite. */
function referenceRays({ state, halfFieldDeg, position: { objectDistanceMm } }, pupilRadius, wavelengthNm) {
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
