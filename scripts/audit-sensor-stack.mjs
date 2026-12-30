/**
 * Sensor-stack audit: what stands behind every lens, and what a different camera stack does to one.
 *
 * Census (`--census`): every rear plate of every lens and converter file with its reviewed identity, and whether the
 * lens can carry a simulated stack. The review itself lives in the data files (`rearPlates[].identity`,
 * `sensorStack`); this prints it, so there is no second copy to keep. With --lenses, also build a distinct
 * glass choice for each lens that offers one. The tested token is a reproducible check, not a camera recommendation.
 *
 * Impact (the default, for lens keys): the source prescription beside each camera stack that applies to the lens:
 *
 *   glass    physical glass behind the lens, mm
 *   focus    paraxial focus shift with the image plane kept, mm (positive: behind the plane)
 *   LSA      longitudinal spherical aberration, µm
 *   spot     axial RMS spot at best focus, µm
 *   LoCA     longitudinal color over the C/d/F/g channels, µm
 *   LaCA     largest lateral color, µm
 *   FCs/FCt  sagittal and tangential focus at the field edge against the axis, µm
 *   dist     distortion at the field edge, %
 *   chief    height of the chief ray at the source's edge field angle, against the source, µm
 *   illum    relative illumination at the field edge, %
 *   XP       exit pupil ahead of the image plane, mm
 *   disc     defocused-disc center-to-rim brightness ratio behind focus (bokeh character)
 *   MTF      sagittal/tangential at the listed frequencies and field fractions, best axial focus
 *   plane    the same on the axis at the source's own image plane, where the glass also defocuses
 *
 * Every column but `focus` and `plane` is measured with the image plane refocused, which separates the aberrations of
 * the glass from its focus shift. Stacks come from the registry or the lens file. Never pick or change a profile
 * because it moves these numbers toward a published chart.
 *
 * Read-only. Usage:
 *   npm run audit:sensor-stack -- --census [--lenses] [--markdown | --csv]
 *   npm run audit:sensor-stack -- --unreviewed[=<mount>,...]   missing reviews across the catalog or listed mounts
 *   npm run audit:sensor-stack -- <lens-key ...> [--stack=<token> ...] [--fno=<f-number>] [--grid=32|64|128|256] [--json]
 *     --stack   a selection token as in the URL, e.g. sony-fe.auto or l-mount.leica-sl-design-v1 (repeatable);
 *               without one, each mount's default, or every profile of a mount that has none
 *     --grid    largest MTF pupil grid; 64 by default, which keeps a stack to a few seconds
 *     --assume-assembly   treat all rear plates of an unresolved lens as sensor glass, to see what is at stake
 */

import { readdirSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { analysisJobs, createAnalysisRequest } from "../src/optics/analysis.js";
import { buildLens, ingestLens, ingestTeleconverter, prepareRuntimeState } from "../src/optics/buildLens.js";
import {
  chiefRayImageHeightAccurateForRuntimeLens,
  computeAnalysisFieldGeometryAtState,
  entrancePupilAtState,
} from "../src/optics/fieldGeometry.js";
import { computeMtf } from "../src/optics/mtf.js";
import { stopSemiDiameterForFNumber } from "../src/optics/optics.js";
import { GLASS_COMPARISONS, resolveSensorStack, sensorStackOptions } from "../src/utils/catalog/sensorStackCatalog.js";
import { GLASS_ONLY, sensorStackToken } from "../src/utils/state/sensorStackToken.js";

const ROOT = join(import.meta.dirname, "..");
const LENS_DIR = join(ROOT, "src", "lens-data");
const args = process.argv.slice(2);
const flag = (name) => args.find((arg) => arg.startsWith(`--${name}=`))?.slice(name.length + 3);
const FREQUENCIES = [10, 30, 45];
const FIELDS = [0, 0.7, 1];

async function loadAll(suffix) {
  const files = readdirSync(LENS_DIR, { recursive: true })
    .filter((file) => file.endsWith(suffix))
    .sort();
  return Promise.all(
    files.map(async (file) => ({ file, data: (await import(pathToFileURL(join(LENS_DIR, file)).href)).default })),
  );
}

/* ── Census ── */

function plateRows(kind, file, prescription, eligibility) {
  const assembly = prescription.sensorStack?.source === "assembly" ? prescription.sensorStack.plates : 0;
  const plates = prescription.rearPlates ?? [];
  return plates.map((plate, index) => ({
    kind,
    key: prescription.key,
    visible: prescription.visible !== false,
    mounts: (prescription.catalog.lensMounts ?? []).join(" | "),
    format: prescription.catalog.imageFormat ?? "",
    plate: `${index + 1}/${plates.length}`,
    label: plate.label ?? "",
    thickness_mm: plate.thicknessMm,
    nd: plate.nd,
    vd: plate.vd,
    glass: plate.glass ?? "",
    gap_after_mm: plate.gapAfterMm,
    sd_mm: plate.sd ?? "",
    role: plate.identity?.role ?? "unreviewed",
    owner: plate.identity?.owner ?? "",
    basis: plate.identity?.basis ?? "",
    in_assembly: index >= plates.length - assembly,
    source_state: prescription.sensorStack?.source ?? "",
    substitution: eligibility,
    evidence: plate.identity?.evidence ?? "",
    source: plate.source ?? "",
    file,
  }));
}

function printRows(rows, fields = ["role", "owner", "basis", "substitution"]) {
  const columns = Object.keys(rows[0]);
  if (args.includes("--csv")) {
    const cell = (value) => (/[",\n]/.test(String(value)) ? `"${String(value).replaceAll('"', '""')}"` : String(value));
    console.log(
      [columns.join(","), ...rows.map((row) => columns.map((column) => cell(row[column])).join(","))].join("\n"),
    );
  } else if (args.includes("--markdown")) {
    const cell = (value) => String(value).replaceAll("|", "\\|");
    console.log(`| ${columns.join(" | ")} |\n| ${columns.map(() => "---").join(" | ")} |`);
    for (const row of rows) console.log(`| ${columns.map((column) => cell(row[column])).join(" | ")} |`);
  } else {
    const tally = (pick) => Object.entries(Object.groupBy(rows, pick)).map(([name, list]) => [name, list.length]);
    for (const column of fields) {
      console.log(`\n${column}`);
      for (const [name, count] of tally((row) => row[column]).sort((a, b) => b[1] - a[1])) {
        console.log(`  ${String(count).padStart(4)}  ${name}`);
      }
    }
  }
}

/** A control with choices that all fail clearance or reproduce the source needs another review. */
function testAlternative(lens, options) {
  if (options.refusal) return "";
  const choices = Object.entries(options.profiles);
  choices.push([GLASS_ONLY, GLASS_COMPARISONS]);
  for (const [mountId, profiles] of choices) {
    for (const { id: profileId } of profiles) {
      for (const refocused of [false, true]) {
        const token = sensorStackToken({ mountId, profileId, refocused });
        const { resolution, lens: system } = resolveSensorStack(lens, options.mounts, token);
        if (resolution.status !== "simulated" || resolution.identical) continue;
        buildLens(system);
        return token;
      }
    }
  }
  throw new Error(`${lens.key} offers sensor glass but has no usable alternative`);
}

async function census() {
  const [lenses, converters] = await Promise.all([loadAll(".data.ts"), loadAll(".teleconverter.ts")]);
  const reviews = [];
  const rows = lenses.flatMap(({ file, data }) => {
    const { prescription } = ingestLens(data);
    const mounts = prescription.catalog.lensMounts ?? [];
    const options = sensorStackOptions(prescription, mounts);
    const verdict = options.refusal ?? (options.comparisonOnly ? "comparison only" : "eligible");
    reviews.push({
      key: prescription.key,
      name: prescription.name,
      visible: prescription.visible !== false,
      mounts: mounts.join(" | "),
      patent: data.source?.patentNumber ?? "",
      example: data.source?.example?.label ?? "",
      source_state: prescription.sensorStack?.source ?? "unreviewed",
      plates: prescription.rearPlates?.length ?? 0,
      substitution: verdict,
      tested_selection: args.includes("--lenses") ? testAlternative(prescription, options) : "",
      note:
        prescription.sensorStack?.note ??
        prescription.rearPlates?.map((plate) => plate.identity?.evidence).join(" ") ??
        "",
      file,
    });
    return plateRows("lens", file, prescription, verdict);
  });
  for (const { file, data } of converters) {
    rows.push(...plateRows("teleconverter", file, ingestTeleconverter(data).prescription, "converter reference plate"));
  }
  const tabular = args.includes("--csv") || args.includes("--markdown");
  if (!tabular) console.log("Rear plates");
  if (!tabular || !args.includes("--lenses")) printRows(rows);
  if (!tabular) console.log("\nLenses");
  if (!tabular || args.includes("--lenses")) printRows(reviews, ["source_state", "substitution"]);
  if (!tabular) {
    const plated = new Set(rows.filter((row) => row.kind === "lens").map((row) => row.key));
    console.log(`\n${rows.length} plates: ${plated.size} of ${lenses.length} lenses, and the rest in converters`);
    console.log(
      `${reviews.filter((row) => row.visible).length} visible lenses, ${reviews.length} including hidden designs`,
    );
  }
}

async function unreviewed() {
  const mounts = flag("unreviewed")?.split(",");
  let count = 0;
  for (const { file, data } of await loadAll(".data.ts")) {
    const listed = data.catalog?.lensMounts ?? [];
    if (data.sensorStack || (mounts && !listed.some((mount) => mounts.includes(mount)))) continue;
    count += 1;
    console.log(`${data.key}  [${listed.join(", ")}]  ${file}`);
  }
  console.log(
    `\n${count} lenses ${mounts ? `for ${mounts.join(", ")}` : "across the catalog"} have no sensorStack review`,
  );
}

/* ── Impact ── */

const um = (mm) => (Number.isFinite(mm) ? mm * 1000 : null);

/** Request for the infinity, wide-open state, or the f-number asked for. */
function wideOpen(lens) {
  const L = buildLens(lens);
  const state = prepareRuntimeState(L, 0, 0);
  const stop = stopSemiDiameterForFNumber(Number(flag("fno") ?? L.FOPEN), 0, L);
  const request = createAnalysisRequest({
    preparedState: state,
    dynamicEFL: L.EFL,
    currentEPSD: entrancePupilAtState(stop, 0, 0, L).epSD,
    currentPhysStopSD: stop,
    fieldGeometry: computeAnalysisFieldGeometryAtState(0, 0, L),
  });
  return { L, state, request };
}

/** Photopic, diffraction-corrected S/T pairs per field, or why a field has none. */
function mtf(request, focus, fieldFractions) {
  const result = computeMtf(request, {
    method: "diffraction",
    spectrum: "photopic",
    focus,
    maxGridSize: Number(flag("grid") ?? 64),
    fieldFractions,
    frequenciesPerMm: FREQUENCIES,
  });
  if (!result.support.available) return null;
  return result.fields.map((field) =>
    field.sagittal?.length
      ? FREQUENCIES.map((_, index) => [field.sagittal[index], field.tangential[index]])
      : (field.reason ?? field.status),
  );
}

function measure(lens) {
  const { L, state, request } = wideOpen(lens);
  const attempt = (run) => {
    try {
      return run();
    } catch {
      return null;
    }
  };
  const spherical = attempt(() => analysisJobs.computeSphericalAberration(request));
  const disc = attempt(() => analysisJobs.computeSphericalAberrationBlurCharacter(request));
  const color = attempt(() => analysisJobs.computeChromaticAnalysis(request));
  const curvature = attempt(() => analysisJobs.computeFieldCurvature(request));
  const distortion = attempt(() => analysisJobs.computeDistortionCurve(request))?.samples.at(-1);
  const illumination = attempt(() => analysisJobs.computeVignettingCurve(request))?.samples.at(-1);
  const axis = curvature?.fields[0];
  return {
    lsaUm: spherical?.longitudinalSaUm ?? null,
    spotUm: spherical?.bestFocusRmsUm ?? null,
    locaUm: color?.longitudinalFocus?.longitudinalSpreadUm ?? null,
    lacaUm: color?.lateralColor?.maxLateralSpreadUm ?? null,
    sagittalUm: axis ? um(curvature.edgeSagittalShiftMm - axis.sagittalShiftMm) : null,
    tangentialUm: axis ? um(curvature.edgeTangentialShiftMm - axis.tangentialShiftMm) : null,
    distortionPct: distortion?.distortionPercent ?? null,
    edgeAngleDeg: distortion?.fieldAngleDeg ?? null,
    illuminationPct: illumination?.relativeIllumination == null ? null : illumination.relativeIllumination * 100,
    exitPupilMm: state.imgZ - state.z[L.N - 1] - L.xpZRelLastSurf,
    discRatio: disc?.rearDefocus?.centerToRimRatio ?? null,
    mtf: mtf(request, "best-axial", FIELDS),
  };
}

/** Image height of the chief ray at one field angle, or null where it does not arrive. */
function chiefHeightMm(lens, angleDeg) {
  if (angleDeg === null) return null;
  const L = buildLens(lens);
  const { z } = prepareRuntimeState(L, 0, 0);
  const height = Math.abs(chiefRayImageHeightAccurateForRuntimeLens(angleDeg, [...z], 0, 0, L));
  return Number.isFinite(height) ? height : null;
}

/** Axial MTF at the source's own image plane. */
const atPlane = (lens) => mtf(wideOpen(lens).request, "design", [0])?.[0] ?? null;

/** Tokens to compare: each mount's own default, or all of its profiles where it has none. */
function defaultTokens(lens, mounts) {
  const options = sensorStackOptions(lens, mounts);
  if (options.refusal) return [];
  return mounts.flatMap((mount) => {
    const profiles = options.profiles[mount] ?? [];
    const preferred = profiles.filter((option) => option.isDefault);
    return (preferred.length ? preferred : profiles).map((option) => `${mount}.${option.id}`);
  });
}

const fixed = (value, digits) => (value === null || value === undefined ? "—" : value.toFixed(digits));
const pairs = (field) =>
  Array.isArray(field) ? field.map(([s, t]) => `${fixed(s, 3)}/${fixed(t, 3)}`).join(" ") : (field ?? "—");

function impact(data) {
  let lens = ingestLens(data).prescription;
  const mounts = lens.catalog.lensMounts ?? [];
  if (args.includes("--assume-assembly") && lens.sensorStack?.source === "unresolved" && lens.rearPlates) {
    lens = structuredClone(lens);
    for (const plate of lens.rearPlates) {
      plate.identity = { role: "sensorStack", owner: "camera", basis: "inferred", evidence: "Assumed for this audit" };
    }
    lens.sensorStack = { source: "assembly", plates: lens.rearPlates.length };
  }
  const tokens = args.filter((arg) => arg.startsWith("--stack=")).map((arg) => arg.slice(8));
  const rows = [{ name: "source prescription", token: null, shiftMm: 0, m: measure(lens) }];
  rows[0].m.planeMtf = atPlane(lens);
  const edgeAngleDeg = rows[0].m.edgeAngleDeg;
  const sourceHeightMm = chiefHeightMm(lens, edgeAngleDeg);
  rows[0].glassMm = (lens.rearPlates ?? []).reduce((sum, plate) => sum + plate.thicknessMm, 0);
  const skipped = [];
  for (const token of tokens.length ? tokens : defaultTokens(lens, mounts)) {
    const kept = resolveSensorStack(lens, mounts, token);
    const refocused = resolveSensorStack(lens, mounts, token.endsWith(".r") ? token : `${token}.r`);
    if (refocused.resolution.status !== "simulated") {
      skipped.push(`${token}: ${refocused.resolution.problem ?? refocused.resolution.status}`);
      continue;
    }
    const m = measure(refocused.lens);
    m.planeMtf = kept.resolution.status === "simulated" ? atPlane(kept.lens) : null;
    const heightMm = chiefHeightMm(refocused.lens, edgeAngleDeg);
    m.chiefShiftUm = heightMm === null || sourceHeightMm === null ? null : um(heightMm - sourceHeightMm);
    const { simulation, identical } = refocused.resolution;
    rows.push({
      name: `${simulation.profile.name}${identical ? " (the source's own)" : ""}`,
      token,
      glassMm: simulation.glassMm,
      shiftMm: kept.resolution.simulation?.focusShiftMm ?? null,
      m,
    });
  }
  return { key: lens.key, name: data.name, state: lens.sensorStack?.source ?? "unreviewed", rows, skipped };
}

function printImpact({ key, name, state, rows, skipped }) {
  const base = rows[0].m;
  console.log(`\n### ${name}\n\n\`${key}\`, source state \`${state}\`\n`);
  console.log("| Stack | glass | focus | LSA | spot | LoCA | LaCA | FCs | FCt | dist | chief | illum | XP | disc |");
  console.log(`|${" --- |".repeat(14)}`);
  for (const { name: stack, glassMm, shiftMm, m } of rows) {
    console.log(
      `| ${[
        stack,
        fixed(glassMm, 2),
        fixed(shiftMm, 3),
        fixed(m.lsaUm, 1),
        fixed(m.spotUm, 2),
        fixed(m.locaUm, 1),
        fixed(m.lacaUm, 1),
        fixed(m.sagittalUm, 0),
        fixed(m.tangentialUm, 0),
        fixed(m.distortionPct, 3),
        fixed(m.chiefShiftUm ?? (m === base ? 0 : null), 1),
        fixed(m.illuminationPct, 1),
        fixed(m.exitPupilMm, 1),
        fixed(m.discRatio, 2),
      ].join(" | ")} |`,
    );
  }
  console.log(
    `\n| Stack | ${FIELDS.map((field) => `S/T at ${field === 0 ? "center" : `${field} field`}, ${FREQUENCIES.join("/")} lp/mm`).join(" | ")} | center, plane kept |`,
  );
  console.log(`|${" --- |".repeat(FIELDS.length + 2)}`);
  for (const { name: stack, m } of rows) {
    console.log(`| ${[stack, ...FIELDS.map((_, index) => pairs(m.mtf?.[index])), pairs(m.planeMtf)].join(" | ")} |`);
  }
  if (skipped.length) console.log(`\nNot simulated: ${skipped.join("; ")}`);
}

if (args.includes("--census")) await census();
else if (args.some((arg) => arg === "--unreviewed" || arg.startsWith("--unreviewed="))) await unreviewed();
else {
  const keys = args.filter((arg) => !arg.startsWith("--"));
  if (keys.length === 0) throw new Error("Name at least one lens key, or pass --census.");
  const lenses = await loadAll(".data.ts");
  for (const key of keys) {
    const found = lenses.find(({ data }) => data.key === key);
    if (!found) throw new Error(`No lens file has the key "${key}".`);
    const result = impact(found.data);
    if (args.includes("--json")) console.log(JSON.stringify(result));
    else printImpact(result);
  }
}
