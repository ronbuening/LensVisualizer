/** Canonical pair merge; keeps source echoes beside the remapped surfaces and media. */
import type { AnnotationData } from "../../types/optics.js";
import type { TeleconverterGeometry } from "../../types/teleconverter.js";
import type { CanonicalLens, CanonicalTeleconverter, IngestedPrescription } from "./canonical.js";
import {
  rearPlateSurfaceLabels,
  TELECONVERTER_LABEL_PREFIX as PREFIX,
  withoutTrailingAirStops,
} from "./teleconverterCompatibility.js";

/** Leave out the host's trailing air stops the converter passes through, with every reference to them. */
function dropPassedAirStops(host: IngestedPrescription<CanonicalLens>, count: number): void {
  const lens = host.prescription;
  const removed = new Set(lens.surfaces.slice(-count).map((surface) => surface.label));
  lens.surfaces = withoutTrailingAirStops(lens.surfaces, count);
  const kept = lens.surfaces.length;
  for (const group of lens.groups ?? []) {
    if (removed.has(group.toSurface)) group.toSurface = lens.surfaces[kept - 1].label;
  }
  const isRemoved = (path: string) => Number(/^surfaces\[(\d+)\]/.exec(path)?.[1] ?? -1) >= kept;
  host.provenance.defaulted = host.provenance.defaulted.filter((path) => !isRemoved(path));
  for (const path of Object.keys(host.provenance.ignored)) {
    if (isRemoved(path)) delete host.provenance.ignored[path];
  }
}

/**
 * Append a converter before first-order metadata is rescaled by the public composer.
 *
 * @param host - ingested host, including schema defaults and source echoes
 * @param converter - ingested converter
 * @param geometry - compatible junction and image gaps in mm
 * @returns independent canonical pair with a display and plate-placement descriptor
 */
export function composeTeleconverter(
  host: IngestedPrescription<CanonicalLens>,
  converter: IngestedPrescription<CanonicalTeleconverter>,
  geometry: TeleconverterGeometry,
): IngestedPrescription<CanonicalLens> {
  const result = structuredClone(host);
  if (geometry.passedAirStops) dropPassedAirStops(result, geometry.passedAirStops);
  const lens = result.prescription;
  const tc = structuredClone(converter.prescription);
  const surfaceOffset = lens.surfaces.length;
  const elementOffset = lens.elements.length;
  const idOffset = Math.max(0, ...lens.elements.map((element) => element.id));
  const label = (value: string) => `${PREFIX}${value}`;
  if (tc.source.omissions?.length) {
    lens.source.omissions = [
      ...(lens.source.omissions ?? []),
      ...tc.source.omissions.map((omission) => ({ ...omission, surfaces: omission.surfaces.map(label) })),
    ];
  }
  // A system carries any declared uncertainty; table provenance requires both parts to declare it.
  const apertureSources = [lens.source.sdSource, tc.source.sdSource];
  const sdSource = apertureSources.includes("heuristic")
    ? "heuristic"
    : apertureSources.includes("figure-measured")
      ? "figure-measured"
      : apertureSources.every((source) => source === "source-table")
        ? "source-table"
        : undefined;
  if (sdSource) lens.source.sdSource = sdSource;
  else delete lens.source.sdSource;
  const last = lens.surfaces[surfaceOffset - 1];
  const mediumIds = new Map<string, string>();
  for (const medium of tc.media) {
    let found = lens.media.find((candidate) => Object.is(candidate.nd, medium.nd));
    if (!found) {
      found = { id: `m${lens.media.length + 1}`, nd: medium.nd };
      lens.media.push(found);
    }
    mediumIds.set(medium.id, found.id);
  }
  last.d += geometry.lastGapShiftMm;
  for (const gap of lens.gaps) {
    if (gap.surface !== last.label) continue;
    gap.values = gap.values.map((row) => row.map((value) => value + geometry.lastGapShiftMm));
    if (geometry.platesAhead === 0 && gap.label !== undefined) gap.label = "D(TC)";
  }
  for (const gap of lens.aberrationControl?.gaps ?? []) {
    if (gap.surface === last.label) {
      const shift = <T>(value: T): T =>
        (Array.isArray(value) ? value.map(shift) : (value as number) + geometry.lastGapShiftMm) as T;
      gap.values = shift(gap.values);
    }
  }
  if (geometry.platesAhead > 0) {
    const index = geometry.platesAhead - 1;
    const plate = lens.rearPlates![index];
    const gap = lens.gaps.find((entry) => entry.surface === rearPlateSurfaceLabels(index)[1]);
    const junction = geometry.plateJunctionGapMm!;
    if (gap) {
      gap.values = gap.values.map((row) => row.map((value) => junction + (value - plate.gapAfterMm)));
      if (gap.label !== undefined) gap.label = "D(TC)";
    }
    plate.gapAfterMm = junction;
  }
  lens.surfaces.push(
    ...tc.surfaces.map((surface, index) => ({
      ...surface,
      label: label(surface.label),
      medium:
        typeof surface.medium === "number"
          ? surface.medium + idOffset
          : typeof surface.medium === "string"
            ? mediumIds.get(surface.medium)!
            : null,
      d: index === tc.surfaces.length - 1 ? geometry.finalGapMm : surface.d,
    })),
  );
  lens.elements.push(
    ...tc.elements.map((element) => ({
      ...element,
      id: element.id + idOffset,
      diagramLabel: element.diagramLabel ?? `T${element.id}`,
      ...(element.span ? { span: element.span.map(label) as [string, string] } : {}),
      ...(element.cemented !== undefined ? { cemented: `${PREFIX} ${element.cemented}` } : {}),
    })),
  );
  const taken = new Set([
    ...(lens.doublets ?? []).map((annotation) => annotation.text),
    ...lens.elements.slice(elementOffset).flatMap((element) => element.diagramLabel ?? []),
  ]);
  const annotation = (entry: AnnotationData): AnnotationData => ({
    text: taken.has(entry.text) ? `${PREFIX} ${entry.text}` : entry.text,
    fromSurface: label(entry.fromSurface),
    toSurface: label(entry.toSurface),
  });
  if (lens.doublets || tc.doublets) lens.doublets = [...(lens.doublets ?? []), ...(tc.doublets ?? []).map(annotation)];
  if (lens.groups?.length)
    lens.groups.push({
      text: `${PREFIX} ${tc.magnification}×`,
      fromSurface: label(tc.surfaces[0].label),
      toSurface: label(tc.surfaces[tc.surfaces.length - 1].label),
    });
  /* The composed final gap is the converter's air back focus less the host's plates, so with no host plate it already
   * counts the converter's own reference glass as air. */
  if (lens.sensorStack?.source === "air") lens.sensorStack.source = "airEquivalent";
  delete lens.catalog.acceptsTeleconverters;
  delete lens.catalog.opticalConfiguration;
  result.attachedTeleconverter = {
    key: tc.key,
    name: tc.name,
    magnification: tc.magnification,
    hostKey: lens.key,
    hostName: lens.name,
    firstSurfaceLabel: label(tc.surfaces[0].label),
    lastSurfaceLabel: label(tc.surfaces[tc.surfaces.length - 1].label),
    firstElementId: idOffset + Math.min(...tc.elements.map((element) => element.id)),
    ...(geometry.platesAhead > 0 ? { platesAhead: geometry.platesAhead } : {}),
    ...(tc.source.patentNumber !== undefined ? { patentNumber: tc.source.patentNumber } : {}),
    ...(tc.source.example !== undefined ? { patentExample: tc.source.example } : {}),
    ...(tc.source.authors !== undefined ? { patentAuthors: tc.source.authors } : {}),
  };
  const remapPath = (path: string) =>
    path.replace(
      /^(surfaces|elements)\[(\d+)\]/,
      (_, kind: string, index: string) =>
        `${kind}[${Number(index) + (kind === "surfaces" ? surfaceOffset : elementOffset)}]`,
    );
  const belongsToPair = (path: string) => /^(surfaces|elements)\[/.test(path);
  if (converter.provenance.v1?.emptyContainers.includes("asph")) {
    result.provenance.v1 ??= { emptyContainers: [] };
    if (!result.provenance.v1.emptyContainers.includes("asph")) result.provenance.v1.emptyContainers.push("asph");
  }
  result.provenance.defaulted.push(...converter.provenance.defaulted.filter(belongsToPair).map(remapPath));
  for (const [path, value] of Object.entries(converter.provenance.ignored)) {
    if (belongsToPair(path)) result.provenance.ignored[remapPath(path)] = structuredClone(value);
  }
  return result;
}
