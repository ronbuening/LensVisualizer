import { describe, expect, it } from "vitest";
import {
  analysisJobs,
  radialProfile,
  radialProfileExtentMm,
  readRadialProfile,
} from "../../../../../../src/optics/analysis.js";
import {
  astigmatismPlotFields,
  splitMagnitudeForMode,
} from "../../../../../../src/components/display/analysis/AstigmatismPlot.js";
import { fieldCurvaturePlotFields } from "../../../../../../src/components/display/analysis/FieldCurvaturePlot.js";
import {
  FIELD_MAP_METRICS,
  distortionFieldMapProfile,
  fieldCurvatureFieldMapProfile,
  fieldMapBandAt,
  fieldMapBands,
  fieldMapContours,
  fieldMapDomain,
  fieldMapMetric,
  formatFieldMapValue,
  imageHeightAtFieldAngle,
  lateralColorFieldMapProfile,
  mtfFieldMapProfile,
  vignettingFieldMapProfile,
} from "../../../../../../src/components/display/analysis/fieldMap/fieldMapMetrics.js";
import { analysisRequestForLens, build, sharedNikkorZ50f18 } from "../../../../optics/testLensFixtures.js";
import { syntheticMtfResult } from "../mtfFixtures.js";

import { obstructedConcentricMirror } from "../../../../optics/constructionFixtures.js";
import ReflexNikkorRaw from "../../../../../../src/lens-data/nikon/NikonReflexNikkor500mmf8New.data.js";
import MinoltaRfRaw from "../../../../../../src/lens-data/minolta/Minolta250mmf56RF.data.js";

describe("coaxial folded field maps", () => {
  it.each([
    ["obstructed concentric mirror", obstructedConcentricMirror],
    ["Reflex-Nikkor 500 New", () => build(ReflexNikkorRaw)],
    ["Minolta RF 250", () => build(MinoltaRfRaw)],
  ])("uses the Aberrations panel's annulus-zone curves and endpoints for %s", (_label, lens) => {
    const result = analysisJobs.computeFieldCurvatureBundle(analysisRequestForLens(lens())).fieldCurvature!;
    expect(result?.reference).toBe("annulus-zone");
    const focus = fieldCurvaturePlotFields(result, "annulus-zone");
    const split = astigmatismPlotFields(result, "annulus-zone");
    for (const [metric, fields, value] of [
      ["tangentialFocus", focus.plotFields, focus.tangentialShift],
      ["sagittalFocus", focus.plotFields, focus.sagittalShift],
      [
        "astigmatism",
        split.plotFields,
        (field: (typeof result.fields)[number]) => splitMagnitudeForMode(field, "annulus-zone"),
      ],
    ] as const) {
      const map = fieldCurvatureFieldMapProfile(result, metric);
      expect(fields.length).toBeGreaterThan(1);
      expect(map.nodes).toHaveLength(fields.length);
      for (const field of fields) {
        const expected = value(field);
        const actual = readRadialProfile(map, Math.abs(field.chiefImageHeight))?.value;
        expect(actual).not.toBeNull();
        expect(Math.abs(actual! - expected)).toBeLessThanOrEqual(1e-9 * Math.abs(expected));
      }
      const edge = Math.abs(fields.at(-1)!.chiefImageHeight);
      expect(map.nodes.at(-1)?.radiusMm).toBe(edge);
      expect(readRadialProfile(map, edge + 1e-6)).toBeNull();
    }
  });

  it.each([
    ["obstructed concentric mirror", obstructedConcentricMirror, 0, 3.614511666783, 0.839432962539, 0.840206185567],
    [
      "Reflex-Nikkor 500 New at infinity",
      () => build(ReflexNikkorRaw),
      0,
      10.741593854353,
      0.99149577338,
      1.003868471954,
    ],
    ["Reflex-Nikkor 500 New at close focus", () => build(ReflexNikkorRaw), 1, 20.08390422899, null, 0.985322896282],
    ["Minolta RF 250", () => build(MinoltaRfRaw), 0, 14.219871317273, 0.784750747078, 0.815044247788],
  ] as const)(
    "keeps each measured vignetting radius and endpoint for %s",
    (_label, lens, focusT, frozenRadius, illumination, share) => {
      const request = analysisRequestForLens(lens(), focusT);
      const distortion = analysisJobs.computeDistortionCurve(request);
      const vignetting = analysisJobs.computeVignettingCurve(request);
      const d = distortionFieldMapProfile(distortion);
      const dEdge = d.nodes.at(-1)!.radiusMm;
      for (const [measure, frozenValue] of [
        ["unvignettedFraction", share],
        ["relativeIllumination", illumination],
      ] as const) {
        const measured = vignetting.samples.filter(
          (sample) => sample.imageHeightMm != null && sample.fieldAngleDeg <= distortion.samples.at(-1)!.fieldAngleDeg,
        );
        const byAngle = radialProfile(measured.map((s) => ({ radiusMm: s.fieldAngleDeg, value: s[measure] })));
        const map = vignettingFieldMapProfile(vignetting, distortion, measure, true);
        const last = measured.findLast((sample) => sample[measure] !== null);
        const edge = last ? Math.abs(last.imageHeightMm!) : null;
        expect(radialProfileExtentMm(map)).toBe(edge);
        if (edge !== null) {
          const frozenSample = measured.find(
            (sample) => Math.abs(Math.abs(sample.imageHeightMm!) - frozenRadius) < 1e-10,
          )!;
          const value = readRadialProfile(map, Math.abs(frozenSample.imageHeightMm!))?.value;
          expect(Math.abs(value! - frozenValue!)).toBeLessThanOrEqual(1e-9 * Math.abs(frozenValue!));
          expect(readRadialProfile(map, edge + 1e-8)).toBeNull();
          if (illumination === 0.784750747078) expect(readRadialProfile(map, 14.22)).toBeNull();
        } else {
          expect(frozenValue).toBeNull();
        }
        for (const sample of measured) {
          expect(readRadialProfile(map, Math.abs(sample.imageHeightMm!))?.value ?? null).toBe(sample[measure]);
        }
        for (const sample of distortion.samples) {
          if (edge === null || Math.abs(sample.realHeight) > edge) continue;
          const expected = readRadialProfile(byAngle, sample.fieldAngleDeg)?.value ?? null;
          const actual = readRadialProfile(map, Math.abs(sample.realHeight))?.value ?? null;
          if (expected === null) {
            expect(actual).toBeNull();
          } else {
            expect(Math.abs(actual! - expected)).toBeLessThanOrEqual(1e-9 * Math.abs(expected));
          }
        }
      }
      for (const index of [0, 10, 20]) {
        const sample = distortion.samples[index];
        expect(readRadialProfile(d, Math.abs(sample.realHeight))?.value).toBe(sample.distortionPercent);
      }
      expect(readRadialProfile(d, dEdge + 1e-6)).toBeNull();
    },
  );
});

/* The map must show the tabs' own numbers: each adapter's nodes are compared with the result the tab charts. */
describe("field map measures read the tabs' results unchanged", () => {
  const request = analysisRequestForLens(sharedNikkorZ50f18());
  const distortion = analysisJobs.computeDistortionCurve(request);

  it("places the distortion curve's samples at their traced image heights", () => {
    const profile = distortionFieldMapProfile(distortion);
    expect(profile.nodes).toHaveLength(distortion.samples.length);
    expect(profile.nodes.map((node) => node.value)).toEqual(distortion.samples.map((s) => s.distortionPercent));
    expect(profile.nodes.map((node) => node.radiusMm)).toEqual(distortion.samples.map((s) => Math.abs(s.realHeight)));
  });

  it("keeps both vignetting curves' values and places each field by the distortion curve's chief ray", () => {
    const curve = analysisJobs.computeVignettingCurve(request);
    expect(curve.available).toBe(true);
    const illumination = vignettingFieldMapProfile(curve, distortion, "relativeIllumination");
    const unvignetted = vignettingFieldMapProfile(curve, distortion, "unvignettedFraction");
    expect(illumination.nodes).toHaveLength(curve.samples.length);
    expect(illumination.nodes.map((node) => node.value)).toEqual(curve.samples.map((s) => s.relativeIllumination));
    expect(unvignetted.nodes.map((node) => node.value)).toEqual(curve.samples.map((s) => s.unvignettedFraction));
    expect(illumination.nodes.map((node) => node.fieldAngleDeg)).toEqual(curve.samples.map((s) => s.fieldAngleDeg));

    const edge = distortion.samples.at(-1)!;
    expect(imageHeightAtFieldAngle(distortion, edge.fieldAngleDeg)).toBe(Math.abs(edge.realHeight));
    expect(imageHeightAtFieldAngle(distortion, 0)).toBe(0);
    expect(imageHeightAtFieldAngle(distortion, edge.fieldAngleDeg + 1)).toBeNull();
  });

  it("reads astigmatism and focus shift from the fields the Aberrations tab plots", () => {
    const result = analysisJobs.computeFieldCurvatureBundle(request).fieldCurvature!;
    const split = astigmatismPlotFields(result, "realRay").plotFields;
    const astigmatism = fieldCurvatureFieldMapProfile(result, "astigmatism");
    expect(split.length).toBeGreaterThan(2);
    expect(astigmatism.nodes.map((node) => node.value)).toEqual(
      split.map((field) => Math.abs(field.diagnosticAstigmaticDifferenceMm!)),
    );
    expect(astigmatism.nodes.map((node) => node.radiusMm)).toEqual(
      split.map((field) => Math.abs(field.chiefImageHeight)),
    );

    const focus = fieldCurvaturePlotFields(result, "diagnostic").measuredPlotFields;
    expect(fieldCurvatureFieldMapProfile(result, "tangentialFocus").nodes.map((node) => node.value)).toEqual(
      focus.map((field) => field.diagnosticTangentialShiftMm),
    );
    expect(fieldCurvatureFieldMapProfile(result, "sagittalFocus").nodes.map((node) => node.value)).toEqual(
      focus.map((field) => field.diagnosticSagittalShiftMm),
    );
  });

  it("reads lateral colour spread per field and breaks at a field that compares fewer channels", () => {
    const lateral = analysisJobs.computeChromaticAnalysis(request).lateralColor!;
    const profile = lateralColorFieldMapProfile(lateral);
    expect(profile.nodes.map((node) => node.value)).toEqual(lateral.fields.map((field) => field.lateralSpreadUm));

    const partial = {
      ...lateral,
      fields: lateral.fields.map((field, i) => (i === 1 ? { ...field, omittedChannels: [{}] } : field)),
    } as typeof lateral;
    expect(lateralColorFieldMapProfile(partial).nodes[1].value).toBeNull();
  });

  it("breaks an annulus-zone lateral colour curve at a missing reference height", () => {
    const lateral = analysisJobs.computeChromaticAnalysis(analysisRequestForLens(build(ReflexNikkorRaw))).lateralColor!;
    const fields = lateral.fields.slice(0, 3);
    const edge = Math.abs(fields[2].referenceImageHeightMm!);
    const profile = lateralColorFieldMapProfile({
      ...lateral,
      fields: [fields[0], { ...fields[1], referenceImageHeightMm: null, usable: false }, fields[2]],
    });
    expect(profile.nodes.map(({ value }) => value)).toEqual([
      fields[0].lateralSpreadUm,
      null,
      fields[2].lateralSpreadUm,
    ]);
    expect(readRadialProfile(profile, edge * 0.25)).toBeNull();
    expect(readRadialProfile(profile, edge * 0.75)).toBeNull();
  });

  it("reads MTF as the image-height chart does, withholding values beyond a field's converged band", () => {
    const result = syntheticMtfResult();
    const sagittal = mtfFieldMapProfile(result, 30, "sagittal");
    expect(sagittal.nodes.map((node) => node.radiusMm)).toEqual([0, 5, 10, 15, 20]);
    expect(sagittal.nodes.map((node) => node.value)).toEqual(result.fields.map((field) => field.sagittal[2]));
    expect(mtfFieldMapProfile(result, 30, "tangential").nodes[4].value).toBe(result.fields[4].tangential[2]);

    result.fields[2] = { ...result.fields[2], convergedThroughLpMm: 10 };
    result.fields[3] = { ...result.fields[3], status: "unavailable" };
    for (const axis of ["sagittal", "tangential"] as const) {
      const profile = mtfFieldMapProfile(result, 30, axis);
      expect(profile.nodes.map((node) => node.value === null)).toEqual([false, false, true, true, false]);
      expect(readRadialProfile(profile, 7.5)).toBeNull();
      expect(readRadialProfile(profile, 17.5)).toBeNull();
    }
    // A frequency the result does not carry has no values to place.
    expect(mtfFieldMapProfile(result, 20, "sagittal").nodes.every((node) => node.value === null)).toBe(true);
  });
});

describe("field map scales", () => {
  it("draws round contour levels strictly inside the profile's range, in the displayed unit", () => {
    const distortion = fieldMapMetric("distortion");
    const profile = {
      nodes: [
        { radiusMm: 0, value: 0 },
        { radiusMm: 10, value: -0.9 },
        { radiusMm: 20, value: -2.3 },
      ],
    };
    const standard = fieldMapContours(distortion, profile);
    expect(standard.levels.map(({ level }) => level)).toEqual([-2, -1.5, -1, -0.5]);
    expect(standard.levels.every(({ index }) => index)).toBe(true);
    expect([standard.indexStep, standard.lineStep]).toEqual([0.5, 0.5]);
    expect(fieldMapContours(distortion, { nodes: [{ radiusMm: 0, value: 1 }] }).levels).toEqual([]);

    // Astigmatism is stored in mm and drawn in µm, so its levels are round µm values.
    const astigmatism = fieldMapMetric("astigmatism");
    const split = { nodes: [0, 0.012, 0.047].map((value, i) => ({ radiusMm: i * 10, value })) };
    expect(
      fieldMapContours(astigmatism, split).levels.map(({ level }) => formatFieldMapValue(astigmatism, level)),
    ).toEqual(["10", "20", "30", "40"]);
  });

  it("adds unlabelled lines between the index lines at the finer details, and fewer index lines when coarse", () => {
    const illumination = fieldMapMetric("illumination");
    const profile = { nodes: [1, 0.7, 0.33].map((value, i) => ({ radiusMm: i * 10, value })) };
    const shown = (detail: Parameters<typeof fieldMapContours>[2]) => {
      const { levels, indexStep, lineStep } = fieldMapContours(illumination, profile, detail);
      return {
        index: levels.filter(({ index }) => index).map(({ level }) => formatFieldMapValue(illumination, level)),
        lines: levels.length,
        indexStep,
        lineStep,
      };
    };
    expect(shown("standard")).toEqual({ index: ["40", "60", "80"], lines: 3, indexStep: 20, lineStep: 20 });
    // A step of 20 splits into four, so the finer lines fall on 35, 45, 50, 55 … and never between round values.
    expect(shown("fine")).toEqual({ index: ["40", "60", "80"], lines: 13, indexStep: 20, lineStep: 5 });
    expect(shown("finest")).toEqual({ index: ["40", "60", "80"], lines: 33, indexStep: 20, lineStep: 2 });
    expect(shown("coarse")).toEqual({ index: ["50"], lines: 1, indexStep: 50, lineStep: 50 });

    const fine = fieldMapContours(illumination, profile, "fine").levels;
    expect(fine.map(({ level }) => formatFieldMapValue(illumination, level)).slice(0, 4)).toEqual([
      "35",
      "40",
      "45",
      "50",
    ]);
  });

  it("cuts the colour scale into bands at round values, each coloured at its middle", () => {
    const illumination = fieldMapMetric("illumination");
    const profile = { nodes: [1, 0.7, 0.33].map((value, i) => ({ radiusMm: i * 10, value })) };
    const edges = (detail: Parameters<typeof fieldMapBands>[2]) =>
      fieldMapBands(illumination, profile, detail)!.bands.map((band) => formatFieldMapValue(illumination, band.max));
    // A bounded measure is banded over its whole scale, not the profile's range.
    expect(edges("standard")).toEqual(["20", "40", "60", "80", "100"]);
    expect(edges("coarse")).toEqual(["50", "100"]);
    expect(edges("fine")).toHaveLength(10);
    expect(edges("finest")).toHaveLength(20);

    const { bands, step } = fieldMapBands(illumination, profile)!;
    expect(step).toBe(20);
    expect(bands.map((band) => band.position)).toEqual([0.1, 0.3, 0.5, 0.7, 0.9].map((v) => expect.closeTo(v, 12)));
    // A value on an edge belongs to the band below it; one outside the scale to the nearest end band.
    expect(fieldMapBandAt(bands, 1)).toBe(bands[4]);
    expect(fieldMapBandAt(bands, 0.8)).toBe(bands[3]);
    expect(fieldMapBandAt(bands, 0.81)).toBe(bands[4]);
    expect(fieldMapBandAt(bands, 1.2)).toBe(bands[4]);

    // A signed measure's bands meet at zero, so neither sign shares a colour with the other.
    const signed = fieldMapBands(fieldMapMetric("distortion"), {
      nodes: [0, -0.9, -2.3].map((value, i) => ({ radiusMm: i * 10, value })),
    })!;
    expect(signed.bands.some((band) => band.max === 0)).toBe(true);
    expect(signed.bands[0].min).toBe(-2.3);
    expect(signed.bands[signed.bands.length - 1].max).toBe(2.3);
    expect(fieldMapBands(fieldMapMetric("distortion"), { nodes: [] })).toBeNull();
  });

  it("spans bounded measures over their full scale and signed measures symmetrically about zero", () => {
    const profile = { nodes: [0.2, -0.6].map((value, i) => ({ radiusMm: i, value })) };
    expect(fieldMapDomain(fieldMapMetric("illumination"), profile)).toEqual({ min: 0, max: 1 });
    expect(fieldMapDomain(fieldMapMetric("distortion"), profile)).toEqual({ min: -0.6, max: 0.6 });
    expect(fieldMapDomain(fieldMapMetric("lateralColor"), profile)).toEqual({ min: -0.6, max: 0.2 });

    // Fitting spends the whole palette on a bounded measure's own range; an unbounded one already spans its range.
    const narrow = { nodes: [0.92, 0.85].map((value, i) => ({ radiusMm: i, value })) };
    expect(fieldMapDomain(fieldMapMetric("illumination"), narrow, "fit")).toEqual({ min: 0.85, max: 0.92 });
    expect(fieldMapDomain(fieldMapMetric("distortion"), profile, "fit")).toEqual({ min: -0.6, max: 0.6 });
    const fitted = fieldMapBands(fieldMapMetric("illumination"), narrow, "standard", "fit")!;
    expect(fitted.step).toBe(2);
    expect(fitted.bands.map((band) => band.max)).toEqual([0.86, 0.88, 0.9, 0.92]);
    expect(formatFieldMapValue(fieldMapMetric("illumination"), 0.625, true)).toBe("62.5%");
    expect(formatFieldMapValue(fieldMapMetric("distortion"), -0.61, true)).toBe("-0.61%");
    expect(new Set(FIELD_MAP_METRICS.map((metric) => metric.id)).size).toBe(FIELD_MAP_METRICS.length);
  });
});
