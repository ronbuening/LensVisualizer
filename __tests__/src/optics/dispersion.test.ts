import { describe, expect, it } from "vitest";
import {
  allEntries,
  assessCatalogGlassCompatibility,
  assertCatalogConsistent,
  catalogSize,
  evaluateCatalogAbbeNumber,
  evaluateSellmeier,
  explainCompatibleGlassResolution,
  GLASS_ND_TOLERANCE,
  GLASS_VD_TOLERANCE,
  resolveCompatibleGlass,
  resolveGlass,
  decodeCode6,
  resolveGlassCandidates,
} from "../../../src/optics/chromatic/glassCatalog.js";
import { LINE_NM } from "../../../src/optics/chromatic/spectralLines.js";
import { ALIAS_RECORDS } from "../../../src/optics/chromatic/glassCatalogAliases.js";
import { DUPLICATE_CODE6_PRECEDENCE } from "../../../src/optics/chromatic/glassCatalogData.js";
import { CDGM_GLASS_ENTRIES } from "../../../src/optics/chromatic/glassCatalogEntries/cdgm.js";
import { CHANCE_GLASS_ENTRIES } from "../../../src/optics/chromatic/glassCatalogEntries/chance.js";
import { HIKARI_GLASS_ENTRIES } from "../../../src/optics/chromatic/glassCatalogEntries/hikari.js";
import { HOYA_GLASS_ENTRIES } from "../../../src/optics/chromatic/glassCatalogEntries/hoya.js";
import { NHG_GLASS_ENTRIES } from "../../../src/optics/chromatic/glassCatalogEntries/nhg.js";
import { LZOS_GLASS_ENTRIES } from "../../../src/optics/chromatic/glassCatalogEntries/lzos.js";
import { OHARA_GLASS_ENTRIES } from "../../../src/optics/chromatic/glassCatalogEntries/ohara.js";
import { SCHOTT_GLASS_ENTRIES } from "../../../src/optics/chromatic/glassCatalogEntries/schott.js";
import { SPECIAL_GLASS_ENTRIES } from "../../../src/optics/chromatic/glassCatalogEntries/special.js";
import { SUMITA_GLASS_ENTRIES } from "../../../src/optics/chromatic/glassCatalogEntries/sumita.js";
import {
  abbeLineIndices,
  referencePgF,
  makeSurfaceDispersion,
  normalLinePdC,
  normalLinePDC,
  normalLinePeC,
  normalLinePgF,
  normalLinePgFPrime,
} from "../../../src/optics/chromatic/materialResolver.js";
import {
  CHROMATIC_CHANNEL_ORDER,
  channelWavelengths,
  E_LINE_CHANNEL_WAVELENGTH_NM as E_LINE_CHANNEL_NM,
} from "../../../src/optics/chromatic/channels.js";
import { anchoredIndexAtWavelength } from "../../../src/optics/chromatic/indexResolver.js";
import { summarizeDispersionQuality } from "../../../src/optics/chromatic/dispersionQuality.js";
import { traceParaxialSurfaces } from "../../../src/optics/math/paraxial.js";
import { prepareRuntimeState } from "../../../src/optics/state/runtimeAdapters.js";
import type { ChromaticChannel, ElementData, SurfaceData } from "../../../src/types/optics.js";
import { constructionFixtureData } from "./constructionFixtures.js";
import {
  build,
  buildChromaticPositiveElementLens,
  buildSimplePositiveElementLens,
  sharedApoLanthar50f2,
} from "./testLensFixtures.js";

describe("glass catalog", () => {
  it("every entry reproduces its listed nd, vd, and code coordinate", () => {
    /* Tolerances set from the measured catalog envelope (worst |Δnd| 2.15e-5 =
     * K-VC89; worst |Δvd| 0.104 = CaF2, vendor-rounded published vd) — tight
     * enough that the per-vendor row pins this file used to carry are subsumed,
     * loose enough that legitimately rounded vendor listings still pass. */
    expect(() => assertCatalogConsistent(3e-5, 0.11)).not.toThrow();
  });

  it("every catalog entry is reachable by its exact name through resolveGlass", () => {
    const offenders = allEntries()
      .filter((entry) => resolveGlass(entry.name)?.name !== entry.name)
      .map((entry) => entry.name);
    expect(offenders).toEqual([]);
  });

  it("resolves registered all-letter material names in qualified annotations", () => {
    expect(resolveCompatibleGlass("POLYCARB (published polymer spectral proxy)", 1.58306, 30.2)?.name).toBe("POLYCARB");
    expect(resolveGlass("POLYCARBONATE")).toBeNull();
    expect(resolveGlass("NOTPOLYCARB")).toBeNull();
    expect(resolveCompatibleGlass("Unmatched POLYCARB", 1.58306, 30.2)).toBeNull();
  });

  // assertCatalogConsistent only checks that each entry's Sellmeier fit
  // reproduces its own stored nd — a systematically wrong catalog would still
  // be self-consistent. These anchors pin two hand-verified reference glasses
  // to independent published Schott datasheet indices at the C/d/F/g lines.
  it.each([
    { name: "N-BK7", nC: 1.51432, nd: 1.5168, nF: 1.52238, ng: 1.52668, vd: 64.17 },
    { name: "K10", nC: 1.49867, nd: 1.50137, nF: 1.50756, ng: 1.51243, vd: 56.41 },
    { name: "SF6", nC: 1.79609, nd: 1.80518, nF: 1.82775, ng: 1.84707, vd: 25.43 },
    { name: "P-LASF47", nC: 1.80023, nd: 1.8061, nF: 1.81994, ng: 1.83112, vd: 40.9 },
  ])("$name reproduces the published Schott datasheet indices at the C/d/F/g lines", (datasheet) => {
    const entry = resolveGlass(datasheet.name);
    expect(entry?.name).toBe(datasheet.name);
    const nC = evaluateSellmeier(entry!, LINE_NM.C);
    const nd = evaluateSellmeier(entry!, LINE_NM.d);
    const nF = evaluateSellmeier(entry!, LINE_NM.F);
    const ng = evaluateSellmeier(entry!, LINE_NM.g);
    expect(nC).toBeCloseTo(datasheet.nC, 5);
    expect(nd).toBeCloseTo(datasheet.nd, 5);
    expect(nF).toBeCloseTo(datasheet.nF, 5);
    expect(ng).toBeCloseTo(datasheet.ng, 5);
    expect((nd - 1) / (nF - nC)).toBeCloseTo(datasheet.vd, 2);
  });

  it("S-TIH53WN reproduces the published OHARA 25-04 line indices", () => {
    const entry = resolveGlass("S-TIH53WN (OHARA)");
    expect(entry?.name).toBe("S-TIH53WN");
    expect(evaluateSellmeier(entry!, LINE_NM.C)).toBeCloseTo(1.83653, 5);
    expect(evaluateSellmeier(entry!, LINE_NM.d)).toBeCloseTo(1.84666, 5);
    expect(evaluateSellmeier(entry!, LINE_NM.F)).toBeCloseTo(1.87201, 5);
    expect(evaluateSellmeier(entry!, LINE_NM.g)).toBeCloseTo(1.89403, 5);
  });

  it("S-BSL7 reproduces the published OHARA 25-04 line indices and Abbe number", () => {
    const entry = resolveGlass("S-BSL7 (OHARA)");
    expect(entry?.name).toBe("S-BSL7");
    expect(entry?.code6).toBe("516641");
    expect(evaluateSellmeier(entry!, LINE_NM.C)).toBeCloseTo(1.51386, 5);
    expect(evaluateSellmeier(entry!, LINE_NM.d)).toBeCloseTo(1.51633, 5);
    expect(evaluateSellmeier(entry!, LINE_NM.F)).toBeCloseTo(1.52191, 4);
    expect(evaluateSellmeier(entry!, LINE_NM.g)).toBeCloseTo(1.52621, 5);
    expect(evaluateCatalogAbbeNumber(entry!)).toBeCloseTo(64.14, 2);
  });

  it("S-BAL11 reproduces the published OHARA 02-06 C/d/F/g indices", () => {
    const entry = resolveGlass("573578");
    expect(entry?.name).toBe("S-BAL11");
    expect(evaluateSellmeier(entry!, LINE_NM.C)).toBeCloseTo(1.56949, 5);
    expect(evaluateSellmeier(entry!, LINE_NM.d)).toBeCloseTo(1.5725, 5);
    expect(evaluateSellmeier(entry!, LINE_NM.F)).toBeCloseTo(1.5794, 5);
    expect(evaluateSellmeier(entry!, LINE_NM.g)).toBeCloseTo(1.58481, 5);
    expect(evaluateCatalogAbbeNumber(entry!)).toBeCloseTo(57.74, 2);
  });

  it("BAL15Y reproduces the published OHARA 24-10 line indices and Abbe number", () => {
    const entry = resolveGlass("BAL15Y (OHARA)");
    expect(entry?.name).toBe("BAL15Y");
    expect(entry?.code6).toBe("557587");
    expect(evaluateSellmeier(entry!, LINE_NM.C)).toBeCloseTo(1.55383, 5);
    expect(evaluateSellmeier(entry!, LINE_NM.d)).toBeCloseTo(1.55671, 5);
    expect(evaluateSellmeier(entry!, LINE_NM.F)).toBeCloseTo(1.56331, 5);
    expect(evaluateSellmeier(entry!, LINE_NM.g)).toBeCloseTo(1.56848, 5);
    expect(evaluateCatalogAbbeNumber(entry!)).toBeCloseTo(58.68, 2);
  });

  it.each([
    { name: "J-SF1", code6: "717296", nd: 1.71736, vd: 29.57 },
    { name: "J-SF6", code6: "805255", nd: 1.80518, vd: 25.45 },
    { name: "J-SF10", code6: "728284", nd: 1.72825, vd: 28.38 },
    { name: "J-SF11", code6: "785256", nd: 1.78472, vd: 25.64 },
  ])("$name resolves to its first-party Hikari curve", ({ name, code6, nd, vd }) => {
    const entry = resolveGlass(`${name} (HIKARI)`);
    expect(entry?.name).toBe(name);
    expect(entry?.vendor).toBe("Hikari");
    expect(entry?.code6).toBe(code6);
    expect(evaluateSellmeier(entry!, LINE_NM.d)).toBeCloseTo(nd, 6);
    expect(evaluateCatalogAbbeNumber(entry!)).toBeCloseTo(vd, 2);
  });

  it("J-SF14 reproduces the published Hikari line indices and Abbe number", () => {
    const entry = resolveGlass("J-SF14 (HIKARI)");
    expect(entry?.name).toBe("J-SF14");
    expect(entry?.code6).toBe("762266");
    expect(evaluateSellmeier(entry!, LINE_NM.C)).toBeCloseTo(1.75358, 5);
    expect(evaluateSellmeier(entry!, LINE_NM.d)).toBeCloseTo(1.76182, 5);
    expect(evaluateSellmeier(entry!, LINE_NM.F)).toBeCloseTo(1.782237, 5);
    expect(evaluateSellmeier(entry!, LINE_NM.g)).toBeCloseTo(1.799796, 5);
    expect(evaluateCatalogAbbeNumber(entry!)).toBeCloseTo(26.58, 2);
  });

  it("J-LLF6 reproduces the published Hikari line indices and Abbe number", () => {
    const entry = resolveGlass("J-LLF6 (HIKARI)");
    expect(entry?.name).toBe("J-LLF6");
    expect(entry?.code6).toBe("532488");
    expect(evaluateSellmeier(entry!, LINE_NM.C)).toBeCloseTo(1.528453, 6);
    expect(evaluateSellmeier(entry!, LINE_NM.d)).toBeCloseTo(1.53172, 5);
    expect(evaluateSellmeier(entry!, LINE_NM.F)).toBeCloseTo(1.539353, 6);
    expect(evaluateSellmeier(entry!, LINE_NM.g)).toBeCloseTo(1.545481, 6);
    expect(evaluateCatalogAbbeNumber(entry!)).toBeCloseTo(48.78, 2);
  });

  it("FD9 reproduces the HOYA catalog lines and resolves its 654337 code", () => {
    const entry = resolveGlass("FD9 (HOYA)");
    expect(entry?.name).toBe("FD9");
    expect(entry?.code6).toBe("654337");
    expect(evaluateSellmeier(entry!, LINE_NM.C)).toBeCloseTo(1.648789162, 8);
    expect(evaluateSellmeier(entry!, LINE_NM.d)).toBeCloseTo(1.654461781, 8);
    expect(evaluateSellmeier(entry!, LINE_NM.F)).toBeCloseTo(1.668199592, 8);
    expect(evaluateSellmeier(entry!, LINE_NM.g)).toBeCloseTo(1.679614451, 8);
    expect(evaluateCatalogAbbeNumber(entry!)).toBeCloseTo(33.7170166, 6);
    expect(decodeCode6(entry!.code6!)).toEqual({ nd: 1.654, vd: 33.7 });
    expect(resolveGlass("654337")?.name).toBe("FD9");
  });

  it("FCD1 carries the HOYA dispersion without taking elements from the rows that share code 497816", () => {
    const entry = resolveGlass("FCD1 (HOYA)")!;
    const nC = evaluateSellmeier(entry, LINE_NM.C);
    const nF = evaluateSellmeier(entry, LINE_NM.F);
    expect(evaluateCatalogAbbeNumber(entry)).toBeCloseTo(81.61, 2);
    expect((evaluateSellmeier(entry, LINE_NM.g) - nF) / (nF - nC)).toBeCloseTo(0.5389, 3);
    // These rows are ranked by d-line residual, so FCD1's n(d) has to stay between S-FPL51's and H-FK61's.
    expect(resolveCompatibleGlass("S-FPL51 (OHARA) / FCD1 (HOYA)", 1.497, 81.54)?.name).toBe("FCD1");
    expect(resolveCompatibleGlass("497816 class (vendor unresolved)", 1.497, 81.6)?.name).toBe("H-FK61");
  });

  it("L-TIM28P reproduces the published OHARA line indices and Abbe number", () => {
    const entry = resolveGlass("L-TIM28P (OHARA)");
    expect(entry?.name).toBe("L-TIM28P");
    expect(evaluateSellmeier(entry!, LINE_NM.C)).toBeCloseTo(1.687955, 6);
    expect(evaluateSellmeier(entry!, LINE_NM.d)).toBeCloseTo(1.694529, 6);
    expect(evaluateSellmeier(entry!, LINE_NM.F)).toBeCloseTo(1.710611, 6);
    expect(evaluateSellmeier(entry!, LINE_NM.g)).toBeCloseTo(1.724188, 6);
    expect(evaluateCatalogAbbeNumber(entry!)).toBeCloseTo(30.655992, 5);
  });

  it("requires both nd and vd compatibility before trusting a catalog glass", () => {
    const nbk7 = resolveGlass("N-BK7")!;
    expect(assessCatalogGlassCompatibility(nbk7, 1.5168, 64.17).compatible).toBe(true);
    expect(assessCatalogGlassCompatibility(nbk7, 1.5168, 52.0).compatible).toBe(false);
  });

  it("matches explicit e-line names at the C′/e/F′ coordinates", () => {
    const nbk7 = resolveGlass("N-BK7")!;
    expect(evaluateSellmeier(nbk7, LINE_NM.e)).toBeCloseTo(1.51872, 5);
    expect(evaluateCatalogAbbeNumber(nbk7, "e")).toBeCloseTo(63.96, 2);

    const compatibility = assessCatalogGlassCompatibility(nbk7, 1.51872, 63.96, "e");
    expect(compatibility).toMatchObject({
      compatible: true,
      referenceLine: "e",
    });
    expect(compatibility.catalogIndex).toBeCloseTo(1.51872, 5);
    expect(compatibility.abbeDiff).toBeCloseTo(0, 2);
    expect(resolveCompatibleGlass("N-BK7", 1.51872, 63.96, "e")?.name).toBe("N-BK7");
    expect(explainCompatibleGlassResolution("N-BK7", 1.51872, 63.96, "e")).toMatchObject({
      selected: { name: "N-BK7" },
      criterion: "only-compatible",
    });
  });

  it("does not interpret d-line six-digit codes as e-line coordinates", () => {
    expect(resolveCompatibleGlass("517642 — crown glass", 1.51872, 63.96, "e")).toBeNull();
    expect(explainCompatibleGlassResolution("517642 — crown glass", 1.51872, 63.96, "e")).toMatchObject({
      selected: null,
      candidates: [],
      criterion: "none",
      reason: "No coordinate-compatible catalog candidate.",
    });
  });

  it("keeps the revised Hikari J-LASFH9A curve distinct from the discontinued J-LASFH9", () => {
    const revised = resolveCompatibleGlass("J-LASFH9A", 1.90265, 35.73)!;
    const legacy = resolveCompatibleGlass("J-LASFH9", 1.90265, 35.73)!;
    expect(revised.name).toBe("J-LASFH9A");
    expect(legacy.name).toBe("J-LASFH9");
    expect(resolveGlass("903358")?.name).toBe("J-LASFH9A");
    expect(resolveGlass("903357")?.name).toBe("J-LASFH9");
    // Hikari's current page publishes these line indices independently of the power-series coefficients.
    for (const [line, index] of [
      ["C", 1.895235],
      ["F", 1.920469],
      ["g", 1.935143],
    ] as const) {
      expect(Math.abs(evaluateSellmeier(revised, LINE_NM[line]) - index)).toBeLessThan(2e-6);
    }
    expect(resolveCompatibleGlass("J-LASFH9A", 1.85, 40.8)).toBeNull();
  });

  it("uses the tightened catalog compatibility window", () => {
    expect(GLASS_ND_TOLERANCE).toBe(0.003);
    expect(GLASS_VD_TOLERANCE).toBe(2);
    const nbk7 = resolveGlass("N-BK7")!;
    expect(assessCatalogGlassCompatibility(nbk7, 1.5201, 64.17).compatible).toBe(false);
    expect(assessCatalogGlassCompatibility(nbk7, 1.5168, 66.5).compatible).toBe(false);
  });

  /**
   * `RAW_CATALOG` is `GLASS_CATALOG_SOURCE_ORDER.map(entryByName)`, so the shipped
   * catalog is exactly the hand-maintained order list. The reverse direction is
   * already guarded — `entryByName` throws for a listed name with no shard entry —
   * but a shard entry missing FROM the list silently never enters the catalog and
   * the glass just disappears from the resolver and every report.
   */
  it("ships every vendor shard entry exactly once", () => {
    const shardEntries = [
      ...SCHOTT_GLASS_ENTRIES,
      ...OHARA_GLASS_ENTRIES,
      ...HOYA_GLASS_ENTRIES,
      ...HIKARI_GLASS_ENTRIES,
      ...SUMITA_GLASS_ENTRIES,
      ...CDGM_GLASS_ENTRIES,
      ...NHG_GLASS_ENTRIES,
      ...LZOS_GLASS_ENTRIES,
      ...CHANCE_GLASS_ENTRIES,
      ...SPECIAL_GLASS_ENTRIES,
    ];
    const shardNames = shardEntries.map((entry) => entry.name);
    const catalogNames = allEntries().map((entry) => entry.name);

    // No shard defines the same glass twice.
    expect([...shardNames].sort()).toEqual([...new Set(shardNames)].sort());
    // The source-order list names no glass twice.
    expect(catalogNames.length, "duplicate name in GLASS_CATALOG_SOURCE_ORDER").toBe(new Set(catalogNames).size);

    const missingFromOrder = shardNames.filter((name) => !new Set(catalogNames).has(name)).sort();
    expect(missingFromOrder, "shard entries absent from GLASS_CATALOG_SOURCE_ORDER never reach the resolver").toEqual(
      [],
    );

    // Exact set equality both ways; the reverse also re-states entryByName's guard.
    expect([...catalogNames].sort()).toEqual([...shardNames].sort());
  });

  it("catalog has at least the verified seed entries", () => {
    // Floor only — the exact count is asserted structurally by the shard-parity
    // test above, so this does not need bumping with every catalog addition.
    expect(catalogSize()).toBeGreaterThanOrEqual(460);
    expect(allEntries().some((e) => e.name === "N-BK7")).toBe(true);
    expect(allEntries().some((e) => e.name === "S-BSL7")).toBe(true);
    expect(allEntries().some((e) => e.name === "CaF2")).toBe(true);
  });

  it("alias records point at real catalog entries", () => {
    const names = new Set(allEntries().map((entry) => entry.name.toUpperCase()));
    for (const alias of ALIAS_RECORDS) {
      expect(names.has(alias.target.toUpperCase()), `${alias.alias} target ${alias.target}`).toBe(true);
    }
  });

  it("alias keys are unique after resolver normalization", () => {
    const keys = ALIAS_RECORDS.map((alias) => alias.alias.toUpperCase());
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("alias records resolve to their declared targets", () => {
    for (const alias of ALIAS_RECORDS) {
      expect(resolveGlass(alias.alias)?.name, alias.alias).toBe(alias.target);
    }
  });

  it("explicit duplicate code6 precedence matches current resolver behavior", () => {
    const namesByCode = new Map<string, string[]>();
    for (const entry of allEntries()) {
      if (!entry.code6) continue;
      namesByCode.set(entry.code6, [...(namesByCode.get(entry.code6) ?? []), entry.name]);
    }

    const duplicateCodes = [...namesByCode.entries()]
      .filter(([, names]) => names.length > 1)
      .map(([code]) => code)
      .sort();

    expect([...DUPLICATE_CODE6_PRECEDENCE.keys()].sort()).toEqual(duplicateCodes);
    for (const [code, expectedName] of DUPLICATE_CODE6_PRECEDENCE) {
      expect(namesByCode.get(code)?.[0], code).toBe(expectedName);
      expect(resolveGlass(code)?.name, code).toBe(expectedName);
    }
  });

  it("keeps obsolete BSC3 distinct from the incompatible E-C3 crown", () => {
    expect(resolveGlass("BSC3")?.name).toBe("BSC3");
    expect(resolveCompatibleGlass("BSC3", 1.499, 66.8, "e")?.name).toBe("BSC3");
    expect(resolveCompatibleGlass("BSC3", 1.51823, 59)).toBeNull();
    expect(resolveCompatibleGlass("E-C3", 1.51823, 59)?.name).toBe("E-C3");
  });

  it("distinguishes Hikari LAK09 from LAK9 without redirecting shared glass codes", () => {
    expect(resolveCompatibleGlass("J-LAK09 (Hikari spectral proxy)", 1.734, 51.3)?.name).toBe("J-LAK09");
    expect(resolveCompatibleGlass("J-LAK9", 1.691, 54.93)?.name).toBe("J-LAK9");
    expect(resolveCompatibleGlass("J-LAK09", 1.691, 54.93)).toBeNull();
    expect(resolveCompatibleGlass("J-LAK9", 1.734, 51.3)).toBeNull();
    expect(resolveCompatibleGlass("J-BASF8 (Hikari spectral proxy)", 1.72342, 37.9)?.name).toBe("J-BASF8");
    expect(resolveCompatibleGlass("J-BASF8", 1.66672, 48.3)).toBeNull();
    expect(resolveCompatibleGlass("J-BAF11 (Hikari spectral proxy)", 1.66672, 48.3)?.name).toBe("J-BAF11");
    expect(resolveCompatibleGlass("J-BAF11", 1.72342, 37.9)).toBeNull();
    expect(resolveGlass("723380")?.name).toBe("S-BAH28");
    expect(resolveGlass("734515")?.name).toBe("S-LAL59");
    expect(resolveGlass("667483")?.name).toBe("S-BAH11");
  });

  it("evaluates vendor polynomial catalog entries", () => {
    const tafd45 = resolveGlass("TAFD45 (HOYA)");
    expect(tafd45).not.toBeNull();
    expect(evaluateSellmeier(tafd45!, LINE_NM.d)).toBeCloseTo(1.95375, 5);
    expect(evaluateSellmeier(tafd45!, LINE_NM.C)).toBeLessThan(evaluateSellmeier(tafd45!, LINE_NM.F));
  });

  /* Per-vendor catalog-row pins used to live here; they asserted values
   * byte-identical to the stored entries and are subsumed by the tightened
   * assertCatalogConsistent sweep + the exact-name reachability test above.
   * Independent published anchors (Schott/OHARA/Hikari/Sumita line indices)
   * are retained. */

  it("reproduces independent patent line-index anchors for the recovered SUMITA rows", () => {
    const balk3 = resolveGlass("BALK3 (SUMITA)");
    const llf4 = resolveGlass("LLF4 (SUMITA)");
    expect(evaluateSellmeier(balk3!, LINE_NM.g)).toBeCloseTo(1.52897, 5);
    expect(evaluateSellmeier(llf4!, 546.074)).toBeCloseTo(1.56433, 5);
  });

  it("reproduces the Hikari workbook anchors for J-SK14 and J-LASF02", () => {
    const sk14 = resolveGlass("J-SK14 (Hikari)");
    const lasf02 = resolveGlass("J-LASF02 (Hikari)");
    expect(evaluateSellmeier(sk14!, LINE_NM.d)).toBeCloseTo(1.60311, 6);
    expect(evaluateSellmeier(sk14!, LINE_NM.e)).toBeCloseTo(1.60548, 6);
    expect(evaluateSellmeier(lasf02!, LINE_NM.d)).toBeCloseTo(1.79952, 6);
    expect(evaluateSellmeier(lasf02!, LINE_NM.e)).toBeCloseTo(1.804034, 6);
  });

  it("reproduces the official CDGM H-LaF7 line-index table", () => {
    const glass = resolveGlass("H-LaF7");
    expect(glass?.vendor).toBe("CDGM");
    expect(evaluateSellmeier(glass!, LINE_NM.C)).toBeCloseTo(1.775589, 6);
    expect(evaluateSellmeier(glass!, LINE_NM.d)).toBeCloseTo(1.78179, 6);
    expect(evaluateSellmeier(glass!, LINE_NM.F)).toBeCloseTo(1.796666, 6);
    expect(evaluateSellmeier(glass!, LINE_NM.g)).toBeCloseTo(1.808925, 6);
    expect(resolveGlass("782371")?.name).toBe("H-LaF7");
  });

  it("reproduces the official CDGM H-ZLaF50E line-index table", () => {
    const glass = resolveGlass("H-ZLaF50E");
    expect(glass?.vendor).toBe("CDGM");
    expect(evaluateSellmeier(glass!, LINE_NM.C)).toBeCloseTo(1.798821, 6);
    expect(evaluateSellmeier(glass!, LINE_NM.d)).toBeCloseTo(1.804, 6);
    expect(evaluateSellmeier(glass!, LINE_NM.F)).toBeCloseTo(1.816084, 6);
    expect(evaluateSellmeier(glass!, LINE_NM.g)).toBeCloseTo(1.825709, 6);
  });

  it("resolves CDGM names regardless of the annotation's casing", () => {
    // Canonical names use the vendor's mixed case (H-ZLaF50D); lens annotations
    // authored in all caps must keep resolving to the same entry.
    for (const [annotated, canonical] of [
      ["H-ZLAF50D", "H-ZLaF50D"],
      ["H-ZLAF50E", "H-ZLaF50E"],
      ["H-LAK12", "H-LaK12"],
      ["D-ZLAF81-25", "D-ZLaF81-25"],
    ] as const) {
      expect(resolveGlass(annotated)?.name).toBe(canonical);
    }
  });

  it("evaluates the SUMITA K-SKLD5 molding-state catalog row", () => {
    const entry = resolveGlass("K-SKLD5-M (SUMITA K-SKLD5(M) catalog equivalent)");
    expect(entry?.name).toBe("K-SKLD5-M");
    expect(entry?.vendor).toBe("Sumita");
    expect(entry?.code6).toBeUndefined();
    expect(evaluateSellmeier(entry!, LINE_NM.d)).toBeCloseTo(1.58606, 5);
    expect(evaluateCatalogAbbeNumber(entry!)).toBeCloseTo(61.0, 1);
    expect(resolveCompatibleGlass("K-SKLD5-M", 1.58636, 60.9)?.name).toBe("K-SKLD5-M");
    expect(resolveGlass("586609")).toBeNull();
  });

  it("evaluates explicit power-series catalog entries", () => {
    const hikariPskh1 = resolveGlass("593679 - fluorophosphate crown");
    expect(hikariPskh1?.name).toBe("J-PSKH1");
    expect(evaluateSellmeier(hikariPskh1!, LINE_NM.d)).toBeCloseTo(1.59319, 5);
    expect(evaluateSellmeier(hikariPskh1!, LINE_NM.C)).toBeLessThan(evaluateSellmeier(hikariPskh1!, LINE_NM.F));
  });
});

/**
 * One case per tie-breaking rung of `candidateSelectionReason`, in the order the
 * resolver applies them. The multi-name test elsewhere in this file accepts any
 * of four criteria, so before these each rung could have silently stopped
 * working. Cases were derived from real catalog rows rather than invented, so a
 * failure here means the ranking changed, not that a fixture drifted.
 */
describe("glass resolution criteria", () => {
  it("reports none when there is no annotation", () => {
    const resolution = explainCompatibleGlassResolution(undefined, 1.5168, 64.17);
    expect(resolution.criterion).toBe("none");
    expect(resolution.selected).toBeNull();
  });

  it("reports only-compatible for a single candidate", () => {
    const resolution = explainCompatibleGlassResolution("N-BK7", 1.5168, 64.17);
    expect(resolution.criterion).toBe("only-compatible");
    expect(resolution.selected?.name).toBe("N-BK7");
  });

  it("reports source-priority when a direct name competes with a six-digit code", () => {
    // 517642 also matches H-K9L/H-K9LGT, but the spelled-out name outranks them.
    const resolution = explainCompatibleGlassResolution("N-BK7 517642 borosilicate", 1.5168, 64.17);
    expect(resolution.criterion).toBe("source-priority");
    expect(resolution.selected?.name).toBe("N-BK7");
    expect(resolution.reason).toContain("direct name evidence outranks six-digit code evidence");
  });

  it("reports index-residual when two named candidates differ in d-line fit", () => {
    const resolution = explainCompatibleGlassResolution("N-BK7 / H-K9L", 1.5168, 64.2);
    expect(resolution.criterion).toBe("index-residual");
    expect(resolution.selected?.name).toBe("H-K9L");
  });

  it("reports abbe-residual when the index residuals tie exactly", () => {
    // S-TIH53 and S-TIH53W carry byte-identical coefficients, so only their
    // listed Abbe numbers (23.7779 vs 23.77794) can separate them.
    const resolution = explainCompatibleGlassResolution("S-TIH53 / S-TIH53W", 1.846659679775239, 23.7779);
    expect(resolution.criterion).toBe("abbe-residual");
    expect(resolution.selected?.name).toBe("S-TIH53");
  });

  it("reports token-order when annotation position is the only difference", () => {
    // Identical coefficients, identical nd/vd — only which name appears first.
    const resolution = explainCompatibleGlassResolution("H-K9L / H-K9LGT", 1.5168, 64.2);
    expect(resolution.criterion).toBe("token-order");
    expect(resolution.selected?.name).toBe("H-K9L");

    const reversed = explainCompatibleGlassResolution("H-K9LGT / H-K9L", 1.5168, 64.2);
    expect(reversed.criterion).toBe("token-order");
    expect(reversed.selected?.name).toBe("H-K9LGT");
  });

  it("reports duplicate-code-precedence when the configured winner breaks an exact tie", () => {
    // Code-only annotation with no Abbe number: S-TIH53/S-TIH53W tie on source,
    // index, Abbe, and token, so only DUPLICATE_CODE6_PRECEDENCE separates them.
    const resolution = explainCompatibleGlassResolution("847238", 1.846659679775239, undefined);
    expect(resolution.criterion).toBe("duplicate-code-precedence");
    expect(resolution.selected?.name).toBe(DUPLICATE_CODE6_PRECEDENCE.get("847238"));
    expect(resolution.candidates[0].legacyCodePreferred).toBe(true);
  });

  it("reports canonical-name-order as the final deterministic fallback", () => {
    // 517642's configured winner is N-BK7, so neither CDGM twin is preferred and
    // every earlier rung ties — stable name ordering is all that remains.
    const resolution = explainCompatibleGlassResolution("517642", 1.5168, 64.2);
    expect(resolution.criterion).toBe("canonical-name-order");
    expect(resolution.selected?.name).toBe("H-K9L");
    expect(resolution.reason).toContain("H-K9L before H-K9LGT");
  });

  it("uses each criterion string in exactly one of these cases", () => {
    const criteria = [
      explainCompatibleGlassResolution(undefined, 1.5168, 64.17).criterion,
      explainCompatibleGlassResolution("N-BK7", 1.5168, 64.17).criterion,
      explainCompatibleGlassResolution("N-BK7 517642 borosilicate", 1.5168, 64.17).criterion,
      explainCompatibleGlassResolution("N-BK7 / H-K9L", 1.5168, 64.2).criterion,
      explainCompatibleGlassResolution("S-TIH53 / S-TIH53W", 1.846659679775239, 23.7779).criterion,
      explainCompatibleGlassResolution("H-K9L / H-K9LGT", 1.5168, 64.2).criterion,
      explainCompatibleGlassResolution("847238", 1.846659679775239, undefined).criterion,
      explainCompatibleGlassResolution("517642", 1.5168, 64.2).criterion,
    ];

    expect(new Set(criteria).size).toBe(criteria.length);
  });
});

describe("resolveGlass", () => {
  it("resolves an exact canonical name", () => {
    expect(resolveGlass("N-BK7")?.name).toBe("N-BK7");
    expect(resolveGlass("S-BSL7")?.name).toBe("S-BSL7");
  });

  it("is case-insensitive", () => {
    expect(resolveGlass("n-bk7")?.name).toBe("N-BK7");
    expect(resolveGlass("CAF2")?.name).toBe("CaF2");
  });

  it("resolves through real-world messy strings", () => {
    expect(resolveGlass("S-BSL7 / N-BK7 (universal)")?.name).toBeDefined();
    expect(resolveGlass("BK7 (Schott, ≈)")?.name).toBe("N-BK7");
    expect(resolveGlass("517642 — N-BK7 (Schott)")?.name).toBe("N-BK7");
  });

  it("resolves an alias (BK7 → N-BK7)", () => {
    expect(resolveGlass("BK7")?.name).toBe("N-BK7");
  });

  it("resolves Hoya names and preform aliases to coefficient-backed rows", () => {
    expect(resolveGlass("TAF1 (HOYA)")?.name).toBe("TAF1");
    expect(resolveGlass("MP-NBFD130 molded high-index flint")?.name).toBe("M-NBFD130");
  });

  it("resolves Hoya names that once aliased to a neighbouring row to their own curves", () => {
    expect(resolveCompatibleGlass("TAF1 (HOYA)", 1.7725, 49.63)?.name).toBe("TAF1");
    expect(resolveCompatibleGlass("TAF1 (HOYA)", 1.744, 44.9)).toBeNull();
    expect(resolveCompatibleGlass("LAF2 (HOYA)", 1.744, 44.9)?.name).toBe("LAF2");
    expect(resolveCompatibleGlass("LAF2 (HOYA)", 1.7725, 49.63)).toBeNull();
    expect(resolveGlass("773496")?.name).toBe("S-LAH66");
    expect(resolveGlass("744449")?.name).toBe("H-LaF3B");
    expect(resolveGlass("PCD51 (HOYA)")?.name).toBe("PCD51");
    expect(resolveGlass("MP-PCD51-70 precision-mold preform")?.name).toBe("MP-PCD51-70");
    expect(resolveCompatibleGlass("M-PCD51 (HOYA)", 1.59201, 67.02)?.name).toBe("M-PCD51");
    // BACD5 is the 589/613 crown; the 620/603 N-SK16 counterpart is BACD16.
    expect(resolveCompatibleGlass("BACD5 (HOYA)", 1.58913, 61.25)?.name).toBe("BACD5");
    expect(resolveCompatibleGlass("BACD5 (HOYA)", 1.62041, 60.35)).toBeNull();
    expect(resolveCompatibleGlass("BACD16 (HOYA)", 1.62041, 60.35)?.name).toBe("BACD16");
    expect(resolveGlass("620603")?.name).toBe("N-SK16");
    // BSC7 is the 517/642 crown, not the 516/641 S-BSL7 its old alias pointed at.
    expect(resolveCompatibleGlass("BSC7 (HOYA)", 1.5168, 64.2)?.name).toBe("BSC7");
    expect(resolveCompatibleGlass("S-BSL7 (OHARA) / BSC7 (HOYA) class", 1.51633, 64.1)?.name).toBe("S-BSL7");
    expect(resolveGlass("517642")?.name).toBe("N-BK7");
    // TAFD35L has its own vendor curve (PgF 0.5833 against TAFD35's 0.5822).
    expect(resolveCompatibleGlass("TAFD35L (HOYA)", 1.91082, 35.25)?.name).toBe("TAFD35L");
    expect(resolveGlass("911353")?.name).toBe("TAFD35");
  });

  it("resolves vendor rows that share a product code without moving the bare code", () => {
    expect(resolveCompatibleGlass("E-FEL2 (HOYA)", 1.54072, 47.2)?.name).toBe("E-FEL2");
    expect(resolveGlass("541472")?.name).toBe("S-TIL2");
    expect(resolveCompatibleGlass("E-FD15L (HOYA)", 1.69895, 30.05)?.name).toBe("E-FD15L");
    expect(resolveGlass("699301")?.name).toBe("S-TIM35");
    expect(resolveCompatibleGlass("J-LASF03 (Hikari)", 1.8061, 40.97)?.name).toBe("J-LASF03");
    expect(resolveGlass("806410")?.name).toBe("H-ZLaF52A");
    // Molding-state row: the base-glass code 658369 does not encode 1.65296 / 36.8.
    expect(resolveCompatibleGlass("K-PG395-M (SUMITA K-PG395(M))", 1.65296, 36.79)?.name).toBe("K-PG395-M");
    expect(resolveGlass("658369")).toBeNull();
    // M-NBFD130 has its own vendor curve (ΔPgF −0.0056 against NBFD13's −0.0078).
    expect(resolveCompatibleGlass("M-NBFD130 (HOYA)", 1.8061, 40.73)?.name).toBe("M-NBFD130");
    expect(resolveGlass("806407")?.name).toBe("NBFD13");
  });

  it("resolves named Ohara PGM curves before remaining catalog aliases", () => {
    expect(resolveGlass("L-BAL42 (OHARA)")?.name).toBe("L-BAL42");
    expect(resolveGlass("S-YGH51 (OHARA)")?.name).toBe("S-YGH51");
    expect(resolveGlass("OHARA L-BSL7 (PGM)")?.name).toBe("L-BSL7");
    expect(resolveGlass("L-BAL35 (OHARA)")?.name).toBe("L-BAL35");
  });

  it("resolves a 6-digit Schott CID", () => {
    expect(resolveGlass("517642")?.name).toBe("N-BK7");
  });

  it("does not mistake decimal digits for a 6-digit code", () => {
    // Six-decimal indices in annotations previously tokenized to phantom
    // codes: "1.516330" shed its integer part and resolved as 516330.
    expect(resolveGlass("Crown 1.516330 index note")).toBeNull();
    expect(resolveGlass("nd=1.720467 measured")).toBeNull();
    // Boundary guards must not break genuine standalone codes.
    expect(resolveGlass("crown 517642 annotation")?.name).toBe("N-BK7");
  });

  it("decodes 6-digit codes including the nd ≥ 2.0 wrap", () => {
    expect(decodeCode6("517642")).toEqual({ nd: 1.517, vd: 64.2 });
    const highIndex = decodeCode6("001255");
    expect(highIndex.nd).toBeCloseTo(2.001, 9);
    expect(highIndex.vd).toBeCloseTo(25.5, 9);
  });

  it("preserves explicit duplicate-code precedence for legacy resolution", () => {
    expect(resolveGlass("516641 crown class (vendor unproven)")?.name).toBe("S-BSL7");
    expect(resolveGlass("501564")?.name).toBe("K10");
    expect(resolveGlass("607567")?.name).toBe("N-SK2");
    expect(resolveGlass("626357")?.name).toBe("E-F1");
  });

  it("exposes every duplicate-code candidate", () => {
    expect(resolveGlassCandidates("607567").map((entry) => entry.name)).toEqual(["N-SK2", "BACD2"]);
    expect(resolveGlassCandidates("516641").map((entry) => entry.name)).toEqual(["S-BSL7", "K-BK7", "L-BSL7"]);
    expect(resolveGlassCandidates("626357").map((entry) => entry.name)).toEqual(["E-F1", "F13", "S-TIM1"]);
    expect(resolveGlassCandidates("589485").map((entry) => entry.name)).toEqual(["BAF6", "BAFN6"]);
    expect(resolveGlassCandidates("501564").map((entry) => entry.name)).toEqual(["K10", "S-FTL10"]);
    expect(resolveGlassCandidates("773496").map((entry) => entry.name)).toContain("TAF1");
    expect(resolveGlassCandidates("744449").map((entry) => entry.name)).toContain("LAF2");
  });

  it("uses vendor context and coordinates to disambiguate duplicate codes", () => {
    expect(resolveCompatibleGlass("607567 (HOYA)", 1.60738, 56.72)?.name).toBe("BACD2");
    expect(resolveCompatibleGlass("516641 (SUMITA)", 1.5163, 64.11)?.name).toBe("K-BK7");
    expect(resolveCompatibleGlass("516641 (OHARA)", 1.51633, 64.14)?.name).toBe("S-BSL7");
    expect(resolveCompatibleGlass("626357 (CDGM)", 1.62588, 35.7)?.name).toBe("F13");
    expect(resolveCompatibleGlass("589485 (SCHOTT)", 1.589, 48.45)?.name).toBe("BAFN6");
    expect(resolveCompatibleGlass("501564 (OHARA)", 1.501372, 56.42)?.name).toBe("S-FTL10");
    expect(resolveCompatibleGlass("S-FTL10 class", 1.503, 56.1, "e")?.name).toBe("S-FTL10");
  });

  it("explains compatible candidates using the same runtime ranking", () => {
    const explanation = explainCompatibleGlassResolution("516641 (SUMITA)", 1.5163, 64.11);
    expect(explanation.selected?.name).toBe("K-BK7");
    expect(explanation.candidates.map(({ entry }) => entry.name)).toEqual(["K-BK7", "L-BSL7", "S-BSL7"]);
    expect(explanation.candidates[0]).toMatchObject({
      source: "code",
      matchedToken: "516641",
      vendorMatch: true,
      legacyCodePreferred: false,
    });
    expect(explanation.criterion).toBe("vendor-context");
    expect(explanation.reason).toBe("Annotation vendor context matches Sumita.");
  });

  it("reports why an earlier direct name wins a compatible multi-name annotation", () => {
    const explanation = explainCompatibleGlassResolution("S-BSL7 / N-BK7", 1.5168, 64.1);
    expect(explanation.candidates.length).toBeGreaterThan(1);
    expect(explanation.selected?.name).toBe(resolveCompatibleGlass("S-BSL7 / N-BK7", 1.5168, 64.1)?.name);
    expect(["index-residual", "abbe-residual", "token-order", "canonical-name-order"]).toContain(explanation.criterion);
  });

  it("can select a compatible later token when the first named glass is incompatible", () => {
    expect(resolveGlass("S-LAH55 / S-LAH60")?.name).toBe("S-LAH55");
    expect(resolveCompatibleGlass("S-LAH55 / S-LAH60", 1.834, 37.16)?.name).toBe("S-LAH60");
  });

  it("resolves slash and hyphen six-digit code annotations", () => {
    expect(resolveGlass("Dense flint (855/252)")?.name).toBe("NBFD25");
    expect(resolveGlass("Heavy flint (770/297)")?.name).toBe("NBFD29");
    expect(resolveGlass("Dense flint (806-333, uncertain)")?.name).toBe("NBFD15");
  });

  it("resolves phase 21 additions by alias and six-digit code", () => {
    expect(resolveGlass("SF8 dense flint")?.name).toBe("N-SF8");
    expect(resolveGlass("Lanthanum flint 750/350")?.name).toBe("H-LaF4");
    expect(resolveGlass("OHARA L-LAM69 PGM")?.name).toBe("L-LAM69");
    expect(resolveGlass("S-BSM10 (OHARA; 623/570)")?.name).toBe("S-BSM10");
  });

  it("returns null for unknown glasses", () => {
    expect(resolveGlass("S-FANTASY99 (made up)")).toBeNull();
    expect(resolveGlass("Z-NOSUCH50")).toBeNull();
  });

  it("returns null for explicit 'unmatched' markers", () => {
    expect(resolveGlass("Unmatched (likely Sumita proprietary)")).toBeNull();
    expect(resolveGlass("Unknown high-index")).toBeNull();
  });

  it("returns null for empty / undefined", () => {
    expect(resolveGlass(undefined)).toBeNull();
    expect(resolveGlass("")).toBeNull();
  });
});

describe("makeSurfaceDispersion preference cascade", () => {
  const nd = 1.51633;

  it("returns 'air' constant when surface nd === 1.0", () => {
    const d = makeSurfaceDispersion({ R: 0, d: 0, sd: 0, label: "", nd: 1.0, elemId: 0 }, undefined, undefined);
    expect(d.quality).toBe("air");
    expect(d.fn("R")).toBe(1.0);
    expect(d.fn("G")).toBe(1.0);
    expect(d.fn("B")).toBe(1.0);
    expect(d.fn("V")).toBe(1.0);
  });

  it("prefers Sellmeier when the element resolves to a catalog entry", () => {
    const d = makeSurfaceDispersion(
      { R: 0, d: 0, sd: 0, label: "", nd, elemId: 1 },
      { id: 1, name: "L1", label: "L1", type: "Test", nd, vd: 64.14, glass: "S-BSL7" },
      undefined,
    );
    expect(d.quality).toBe("sellmeier");
    expect(d.glassEntry?.name).toBe("S-BSL7");
    // n should grow from C to F to V (normal dispersion across the whole spectrum)
    expect(d.fn("R")).toBeLessThan(d.fn("G"));
    expect(d.fn("G")).toBeLessThan(d.fn("B"));
    expect(d.fn("B")).toBeLessThan(d.fn("V"));
  });

  it("preserves authored dPgF on the violet channel of a compatible catalog curve", () => {
    const baseline = makeSurfaceDispersion(
      { R: 0, d: 0, sd: 0, label: "", nd, elemId: 1 },
      { id: 1, name: "L1", label: "L1", type: "Test", nd, vd: 64.14, glass: "S-BSL7" },
      undefined,
    );
    const patentPartialDispersion = makeSurfaceDispersion(
      { R: 0, d: 0, sd: 0, label: "", nd, elemId: 1 },
      {
        id: 1,
        name: "L1",
        label: "L1",
        type: "Test",
        nd,
        vd: 64.14,
        glass: "S-BSL7",
        dPgF: 0.04,
      },
      undefined,
    );

    expect(patentPartialDispersion.quality).toBe("sellmeier");
    expect(patentPartialDispersion.fn("R")).toBe(baseline.fn("R"));
    expect(patentPartialDispersion.fn("G")).toBe(baseline.fn("G"));
    expect(patentPartialDispersion.fn("B")).toBe(baseline.fn("B"));
    const expectedPgF = 0.6438 - 0.001682 * 64.14 + 0.04;
    expect(patentPartialDispersion.fn("V")).toBeCloseTo(
      patentPartialDispersion.fn("B") +
        expectedPgF * (patentPartialDispersion.fn("B") - patentPartialDispersion.fn("R")),
      12,
    );
    expect(patentPartialDispersion.fn("V")).toBeGreaterThan(baseline.fn("V"));
  });

  it("prefers complete measured line indices over a matching catalog entry", () => {
    const d = makeSurfaceDispersion(
      { R: 0, d: 0, sd: 0, label: "", nd, elemId: 1 },
      { id: 1, name: "L1", label: "L1", type: "Test", nd, vd: 64.14, glass: "S-BSL7" },
      { nC: 1.511, nF: 1.522, ng: 1.529 },
    );
    expect(d.quality).toBe("lineIndices");
    expect(d.glassEntry).toBeUndefined();
    expect(d.fn("R")).toBe(1.511);
    expect(d.fn("G")).toBe(nd);
    expect(d.fn("B")).toBe(1.522);
    expect(d.fn("V")).toBe(1.529);
  });

  it("falls back to Abbe when nd matches but the catalog Abbe number does not", () => {
    const d = makeSurfaceDispersion(
      { R: 0, d: 0, sd: 0, label: "", nd: 1.5168, elemId: 1 },
      { id: 1, name: "L1", label: "L1", type: "Test", nd: 1.5168, vd: 52, glass: "N-BK7" },
      undefined,
    );
    expect(d.quality).toBe("abbe");
    expect(d.glassEntry).toBeUndefined();
  });

  it("anchors an explicit e-line catalog curve to the authored ne at C′/e/F′/g", () => {
    // Authored ne rounded to three decimals, as e-line patents often print it: 2.8e-4 above catalog N-BK7.
    const ne = 1.519;
    const d = makeSurfaceDispersion(
      { R: 0, d: 0, sd: 0, label: "", nd: ne, elemId: 1 },
      { id: 1, name: "L1", label: "L1", type: "Test", nd: ne, vd: 64, indexReference: "e", glass: "N-BK7" },
      undefined,
    );
    const nbk7 = d.glassEntry!;
    const anchor = ne - evaluateSellmeier(nbk7, E_LINE_CHANNEL_NM.G);
    expect(d.quality).toBe("sellmeier");
    expect(nbk7.name).toBe("N-BK7");
    expect(E_LINE_CHANNEL_NM).toEqual({ R: LINE_NM.CPrime, G: LINE_NM.e, B: LINE_NM.FPrime, V: LINE_NM.g });
    // Bit for bit: the d-line anchoring beside this tier must not move native e-line channels.
    expect(d.fn("G")).toBe(ne);
    expect(d.fn("R")).toBe(evaluateSellmeier(nbk7, E_LINE_CHANNEL_NM.R) + anchor);
    expect(d.fn("B")).toBe(evaluateSellmeier(nbk7, E_LINE_CHANNEL_NM.B) + anchor);
    expect(d.fn("V")).toBe(evaluateSellmeier(nbk7, E_LINE_CHANNEL_NM.V) + anchor);
  });

  it.each([{ dPgF: undefined }, { dPgF: 0.01 }])(
    "anchors a d-line catalog curve to the authored nd (dPgF $dPgF)",
    ({ dPgF }) => {
      // N-BK7 stays a compatible catalog proxy for an authored index 1e-3 above its catalog nd.
      const authored = 1.5178;
      const base = buildChromaticPositiveElementLens();
      const data = constructionFixtureData(base);
      const state = prepareRuntimeState(
        build({
          ...data,
          elements: data.elements.map((element) => ({ ...element, nd: authored, dPgF })),
          surfaces: data.surfaces.map((surface) => ({ ...surface, nd: surface.nd === 1 ? 1 : authored })),
        }),
        0,
        0,
      );
      const glass = state.lens.dispersion[1];
      expect(glass.quality).toBe("sellmeier");
      expect(glass.glassEntry?.name).toBe("N-BK7");
      // The catalog's own nd misses the authored one; G used to trace it.
      expect(Math.abs(evaluateSellmeier(glass.glassEntry!, LINE_NM.d) - authored)).toBeGreaterThan(9e-4);

      const anchored = (lineNm: number) => anchoredIndexAtWavelength(state, 1, lineNm);
      // Anchoring adds once where the MTF helper subtracts once, so the two may differ in the last bit.
      const sameIndex = 1e-15;
      expect(glass.indexAt("G")).toBe(authored);
      expect(Math.abs(glass.indexAt("R") - anchored(LINE_NM.C))).toBeLessThanOrEqual(sameIndex);
      expect(Math.abs(glass.indexAt("B") - anchored(LINE_NM.F))).toBeLessThanOrEqual(sameIndex);
      const violet =
        dPgF === undefined
          ? anchored(LINE_NM.g)
          : anchored(LINE_NM.F) + normalLinePgF(64.17, dPgF) * (anchored(LINE_NM.F) - anchored(LINE_NM.C));
      expect(Math.abs(glass.indexAt("V") - violet)).toBeLessThanOrEqual(sameIndex);
    },
  );

  it("leaves tiers without a catalog match unchanged", () => {
    const vd = 64.14;
    const dPgF = 0.004;
    const surface: SurfaceData = { R: 0, d: 0, sd: 0, label: "", nd, elemId: 1 };
    const element = (glass: string): ElementData => ({
      id: 1,
      name: "L1",
      label: "L1",
      type: "Test",
      nd,
      vd,
      dPgF,
      glass,
    });

    // Abbe tier: an unresolved name, and a catalog name whose Abbe number disagrees.
    for (const [glass, abbeVd] of [
      ["Unmatched proprietary", vd],
      ["N-BK7", 52],
    ] as const) {
      const abbe = makeSurfaceDispersion(surface, { ...element(glass), vd: abbeVd }, undefined);
      const lines = abbeLineIndices(nd, abbeVd, dPgF);
      expect(abbe.quality).toBe("abbe");
      expect(CHROMATIC_CHANNEL_ORDER.map((channel) => abbe.fn(channel))).toEqual([lines.nC, nd, lines.nF, lines.ng]);
    }

    // Line-index tier from measured C and F; g extends them with the authored dPgF.
    const nC = 1.51;
    const nF = 1.52;
    const measured = makeSurfaceDispersion(surface, element("Unmatched proprietary"), { nC, nF });
    expect(measured.quality).toBe("lineIndices");
    expect(CHROMATIC_CHANNEL_ORDER.map((channel) => measured.fn(channel))).toEqual([
      nC,
      nd,
      nF,
      nF + normalLinePgF((nd - 1) / (nF - nC), dPgF) * (nF - nC),
    ]);
  });

  it("traces a partly catalog-resolved e-line doublet at one set of lines", () => {
    // Crown resolves to catalog N-BK7; the flint carries F2's ne/νe under a name the catalog cannot resolve.
    const crown = { id: 1, name: "L1", label: "L1", type: "Test", nd: 1.519, vd: 64, glass: "N-BK7" };
    const flint = { id: 2, name: "L2", label: "L2", type: "Test", nd: 1.62408, vd: 36.11, glass: "Unmatched flint" };
    const elements: ElementData[] = [crown, flint].map((element) => ({ ...element, indexReference: "e" }));
    const surfaces: SurfaceData[] = [
      { label: "1", R: 60, d: 6, nd: crown.nd, sd: 12, elemId: 1 },
      { label: "2", R: -45, d: 2.5, nd: flint.nd, sd: 12, elemId: 2 },
      { label: "3", R: -130, d: 95, nd: 1.0, sd: 12, elemId: 0 },
    ];
    const dispersion = surfaces.map((surface) =>
      makeSurfaceDispersion(
        surface,
        elements.find((element) => element.id === surface.elemId && surface.nd !== 1),
        undefined,
      ),
    );
    expect(dispersion.map(({ quality }) => quality)).toEqual(["sellmeier", "abbe", "air"]);

    const backFocus = (indexAt: (surfaceIndex: number) => number) => {
      const traced = surfaces.map((surface, index) => ({ ...surface, nd: indexAt(index) }));
      const { y, u } = traceParaxialSurfaces(traced, 1, 0, { skipLastTransfer: true });
      return -y / u;
    };
    const channelFocus = (channel: ChromaticChannel) => backFocus((index) => dispersion[index].fn(channel));
    const reference = backFocus((index) => surfaces[index].nd);
    // G is the authored ne on both tiers. Catalog nd on the crown alone moved this focus by 0.68 mm.
    expect(Math.abs(channelFocus("G") - reference)).toBeLessThan(0.003);

    // The same doublet with the flint named resolves both glasses; estimating one must not move the color foci far.
    const resolved = surfaces.map((surface) =>
      makeSurfaceDispersion(
        surface,
        elements
          .map((element) => (element.id === 2 ? { ...element, glass: "F2" } : element))
          .find((element) => element.id === surface.elemId && surface.nd !== 1),
        undefined,
      ),
    );
    expect(resolved.map(({ quality }) => quality)).toEqual(["sellmeier", "sellmeier", "air"]);
    for (const channel of ["R", "B", "V"] as const) {
      const fullyResolved = backFocus((index) => resolved[index].fn(channel));
      expect(Math.abs(channelFocus(channel) - fullyResolved)).toBeLessThan(0.03);
    }
  });

  it("keeps authored ne in the fallback G channel when no e-line catalog name is trusted", () => {
    const d = makeSurfaceDispersion(
      { R: 0, d: 0, sd: 0, label: "", nd: 1.51872, elemId: 1 },
      {
        id: 1,
        name: "L1",
        label: "L1",
        type: "Test",
        nd: 1.51872,
        vd: 63.96,
        indexReference: "e",
        glass: "Unmatched crown",
      },
      undefined,
    );
    expect(d.quality).toBe("abbe");
    expect(d.glassEntry).toBeUndefined();
    expect(d.fn("G")).toBe(1.51872);
  });

  it("uses measured line indices when the catalog misses but nC/nF are present", () => {
    const d = makeSurfaceDispersion(
      { R: 0, d: 0, sd: 0, label: "", nd, elemId: 1 },
      { id: 1, name: "L1", label: "L1", type: "Test", nd, vd: 64.14, glass: "Unmatched proprietary" },
      { nC: 1.51, nF: 1.52 },
    );
    expect(d.quality).toBe("lineIndices");
    expect(d.fn("R")).toBe(1.51);
    expect(d.fn("G")).toBe(nd);
    expect(d.fn("B")).toBe(1.52);
    // V channel: estimated from dPgF=0 normal-line partial dispersion (≈ 0.536 for vd=64.14).
    // n_g should sit above n_F (nF + PgF*(nF-nC) > nF since PgF > 0).
    expect(d.fn("V")).toBeGreaterThan(1.52);
  });

  it("uses measured ng directly when present in line-indices spectral data", () => {
    const d = makeSurfaceDispersion(
      { R: 0, d: 0, sd: 0, label: "", nd, elemId: 1 },
      { id: 1, name: "L1", label: "L1", type: "Test", nd, vd: 64.14, glass: "Unmatched proprietary" },
      { nC: 1.51, nF: 1.52, ng: 1.527 },
    );
    expect(d.quality).toBe("lineIndices");
    expect(d.fn("V")).toBe(1.527);
  });

  it("falls back to Abbe when only nd and vd are available", () => {
    const d = makeSurfaceDispersion(
      { R: 0, d: 0, sd: 0, label: "", nd, elemId: 1 },
      { id: 1, name: "L1", label: "L1", type: "Test", nd, vd: 64.14, glass: "Unmatched proprietary" },
      undefined,
    );
    expect(d.quality).toBe("abbe");
    // The F−C span is exact by the definition of vd; P_d,C ≈ 0.2785 + 0.000421·vd places d within it.
    const span = (nd - 1) / 64.14;
    const nC = nd - (0.2785 + 0.000421 * 64.14) * span;
    expect(d.fn("R")).toBeCloseTo(nC, 10);
    expect(d.fn("G")).toBe(nd);
    expect(d.fn("B")).toBeCloseTo(nC + span, 10);
    expect((d.fn("G") - d.fn("R")) / (d.fn("B") - d.fn("R"))).toBeCloseTo(0.3055, 3);
    // V channel: normal-line PgF = 0.6438 - 0.001682*64.14 ≈ 0.5359; ng = nF + PgF*(nF-nC).
    const PgF = 0.6438 - 0.001682 * 64.14;
    expect(d.fn("V")).toBeCloseTo(nC + span + PgF * span, 10);
  });

  it.each([
    { reference: "d", lines: [LINE_NM.C, LINE_NM.d, LINE_NM.F], normalLine: normalLinePdC },
    { reference: "e", lines: [LINE_NM.CPrime, LINE_NM.e, LINE_NM.FPrime], normalLine: normalLinePeC },
  ])("places the $reference line within its red–blue span like the catalog glasses", ({ lines, normalLine }) => {
    const residuals = allEntries()
      .map((entry) => {
        const [nRed, nRef, nBlue] = lines.map((line) => evaluateSellmeier(entry, line));
        return Math.abs((nRef - nRed) / (nBlue - nRed) - normalLine((nRef - 1) / (nBlue - nRed)));
      })
      .sort((a, b) => a - b);
    expect(residuals.length).toBeGreaterThan(500);
    expect(residuals[Math.floor(residuals.length / 2)]).toBeLessThan(0.002);
    expect(residuals.at(-1)!).toBeLessThan(0.02);
  });

  it("reaches g from F′ on e-line spans like the catalog glasses", () => {
    const residuals = allEntries()
      .map((entry) => {
        const [nC, nd, nF, ng, nRed, ne, nBlue] = [
          LINE_NM.C,
          LINE_NM.d,
          LINE_NM.F,
          LINE_NM.g,
          LINE_NM.CPrime,
          LINE_NM.e,
          LINE_NM.FPrime,
        ].map((line) => evaluateSellmeier(entry, line));
        // The glass's own deviation from the d-line normal line, which the e-line counterpart must carry over.
        const dPgF = (ng - nF) / (nF - nC) - (0.6438 - 0.001682 * ((nd - 1) / (nF - nC)));
        return Math.abs((ng - nBlue) / (nBlue - nRed) - normalLinePgFPrime((ne - 1) / (nBlue - nRed), dPgF));
      })
      .sort((a, b) => a - b);
    expect(residuals[Math.floor(residuals.length / 2)]).toBeLessThan(0.002);
    expect(residuals.at(-1)!).toBeLessThan(0.01);
  });

  it("dPgF on the element shifts the V-channel index away from the normal-line baseline", () => {
    const baseline = makeSurfaceDispersion(
      { R: 0, d: 0, sd: 0, label: "", nd, elemId: 1 },
      { id: 1, name: "L1", label: "L1", type: "Test", nd, vd: 64.14, glass: "Unmatched" },
      undefined,
    );
    const apoLike = makeSurfaceDispersion(
      { R: 0, d: 0, sd: 0, label: "", nd, elemId: 1 },
      { id: 1, name: "L1", label: "L1", type: "Test", nd, vd: 64.14, glass: "Unmatched", dPgF: 0.04 },
      undefined,
    );
    // R/G/B unchanged by dPgF.
    expect(apoLike.fn("R")).toBe(baseline.fn("R"));
    expect(apoLike.fn("G")).toBe(baseline.fn("G"));
    expect(apoLike.fn("B")).toBe(baseline.fn("B"));
    // V is shifted: positive dPgF raises n_g (more secondary spectrum on the violet side).
    expect(apoLike.fn("V")).toBeGreaterThan(baseline.fn("V"));
  });

  it("returns the surface nd as a constant when no spectral data exists at all", () => {
    const d = makeSurfaceDispersion(
      { R: 0, d: 0, sd: 0, label: "", nd, elemId: 1 },
      { id: 1, name: "L1", label: "L1", type: "Test", nd },
      undefined,
    );
    expect(d.quality).toBe("constant");
    expect(d.fn("R")).toBe(nd);
    expect(d.fn("G")).toBe(nd);
    expect(d.fn("B")).toBe(nd);
    expect(d.fn("V")).toBe(nd);
  });
});

describe("buildLens integration with dispersion", () => {
  it("summarizeDispersionQuality reports the weakest non-air tier of a built lens", () => {
    // Catalog N-BK7 resolves to Sellmeier data; the same element with only nd/νd falls back to Abbe.
    expect(summarizeDispersionQuality(buildChromaticPositiveElementLens())).toBe("sellmeier");
    expect(summarizeDispersionQuality(buildSimplePositiveElementLens())).toBe("abbe");
  });

  it("populates indexByIdx for each surface on a real lens", () => {
    const L = sharedApoLanthar50f2();
    for (let i = 0; i < L.N; i++) {
      expect(L.indexByIdx[i]).toBeDefined();
      expect(typeof L.indexByIdx[i].fn).toBe("function");
    }
  });
});

describe("native sodium D material coordinates", () => {
  const entry = resolveGlass("N-BK7")!;
  const nD = evaluateSellmeier(entry, LINE_NM.D);
  const vD = evaluateCatalogAbbeNumber(entry, "D");
  const surface: SurfaceData = { R: 60, d: 6, sd: 10, label: "1", nd: nD, elemId: 1 };
  const element: ElementData = { id: 1, name: "L1", label: "L1", type: "Test", nd: nD, vd: vD, indexReference: "D" };

  it("matches named glass in C/D/F coordinates and refuses d-line code-only identification", () => {
    expect(assessCatalogGlassCompatibility(entry, nD, vD, "D")).toMatchObject({
      compatible: true,
      catalogIndex: nD,
      indexDiff: 0,
      abbeDiff: 0,
    });
    expect(resolveCompatibleGlass("N-BK7", nD, vD, "D")).toBe(entry);
    expect(resolveCompatibleGlass(entry.code6!, nD, vD, "D")).toBeNull();
    expect(nD).toBeCloseTo(1.51673, 5); // SCHOTT's published N-BK7 nD; not nd=1.51680.
    const anchored = makeSurfaceDispersion({ ...surface, nd: nD + 0.001 }, { ...element, glass: "N-BK7" }, undefined);
    expect(anchored.quality).toBe("sellmeier");
    expect(anchored.fn("G")).toBe(nD + 0.001);
    expect(anchored.fn("R")).toBeCloseTo(evaluateSellmeier(entry, LINE_NM.C) + 0.001, 14);
  });

  it("retains measured C/D/F independently of a conflicting printed Abbe number", () => {
    const spectral = { nC: 1.51, nF: 1.52, ng: 1.53 };
    const d = makeSurfaceDispersion({ ...surface, nd: 1.515 }, { ...element, vd: 60.2 }, spectral);
    expect(d.quality).toBe("lineIndices");
    expect(CHROMATIC_CHANNEL_ORDER.map((ch) => d.fn(ch))).toEqual([spectral.nC, 1.515, spectral.nF, spectral.ng]);
    const partial = makeSurfaceDispersion(
      surface,
      { ...element, glass: "N-BK7" },
      { nC: spectral.nC, nF: spectral.nF },
    );
    expect(partial.quality).toBe("lineIndices");
    expect(partial.fn("R")).toBe(spectral.nC);
    expect(partial.fn("B")).toBe(spectral.nF);
  });

  it("estimates missing lines around D while retaining the exact Abbe span", () => {
    const estimated = makeSurfaceDispersion(surface, element, undefined);
    const dEstimate = abbeLineIndices(nD, vD);
    expect(estimated.quality).toBe("abbe");
    expect(estimated.fn("G")).toBe(nD);
    expect(estimated.fn("B") - estimated.fn("R")).toBeCloseTo((nD - 1) / vD, 14);
    expect(estimated.fn("R")).not.toBe(dEstimate.nC);
    for (const glass of allEntries()) {
      const c = evaluateSellmeier(glass, LINE_NM.C),
        D = evaluateSellmeier(glass, LINE_NM.D),
        f = evaluateSellmeier(glass, LINE_NM.F);
      const v = (D - 1) / (f - c);
      expect(Math.abs(normalLinePDC(v) - (D - c) / (f - c))).toBeLessThan(0.014);
      const delta =
        (evaluateSellmeier(glass, LINE_NM.g) - f) / (f - c) - normalLinePgF(evaluateCatalogAbbeNumber(glass));
      const lines = abbeLineIndices(D, v, delta, "D");
      expect(Math.abs(lines.nC - c) / (f - c)).toBeLessThan(0.014);
      expect(Math.abs(lines.ng - evaluateSellmeier(glass, LINE_NM.g)) / (f - c)).toBeLessThan(0.02);
    }
  });

  it.each(["sellmeier", "lineIndices", "abbe"] as const)(
    "anchors arbitrary wavelengths at D on the %s tier",
    (tier) => {
      const base = buildSimplePositiveElementLens();
      const native = build({
        ...constructionFixtureData(base),
        elements: base.elements.map((e) => ({
          ...e,
          ...element,
          glass: tier === "sellmeier" ? "N-BK7" : undefined,
          ...(tier === "lineIndices"
            ? {
                nC: evaluateSellmeier(entry, LINE_NM.C),
                nF: evaluateSellmeier(entry, LINE_NM.F),
                ng: evaluateSellmeier(entry, LINE_NM.g),
              }
            : {}),
        })),
        surfaces: constructionFixtureData(base).surfaces.map((s) => ({ ...s, nd: s.nd === 1 ? 1 : nD })),
      });
      const state = prepareRuntimeState(native, 0, 0);
      const index = state.surfaces.findIndex((s) => s.nd !== 1);
      expect(state.lens.dispersion[index].quality).toBe(tier);
      expect(anchoredIndexAtWavelength(state, index, LINE_NM.D)).toBeCloseTo(nD, 13);
      expect(anchoredIndexAtWavelength(state, index, LINE_NM.d)).toBeGreaterThan(nD);
      for (const [channel, nm] of [
        ["R", LINE_NM.C],
        ["B", LINE_NM.F],
        ["V", LINE_NM.g],
      ] as const)
        expect(anchoredIndexAtWavelength(state, index, nm)).toBeCloseTo(
          state.lens.dispersion[index].indexAt(channel),
          13,
        );
    },
  );
});

describe("native reference interpolation", () => {
  it.each(["d", "D", "e"] as const)(
    "fits all four native %s nodes with missing g and inconsistent printed Abbe",
    (reference) => {
      for (const vd of [undefined, 30, 100]) {
        const base = constructionFixtureData(buildSimplePositiveElementLens());
        const nd = base.elements[0].nd,
          nC = nd - 0.003,
          nF = nd + 0.007;
        const state = prepareRuntimeState(
          build({
            ...base,
            elements: base.elements.map((e) => ({
              ...e,
              indexReference: reference,
              glass: undefined,
              vd,
              nC,
              nF,
            })),
          }),
          0,
          0,
        );
        const i = state.surfaces.findIndex((s) => s.nd !== 1);
        const expected = { R: nC, G: nd, B: nF, V: nF + referencePgF(reference, (nd - 1) / (nF - nC)) * (nF - nC) };
        for (const channel of CHROMATIC_CHANNEL_ORDER) {
          expect(state.lens.dispersion[i].indexAt(channel)).toBeCloseTo(expected[channel], 14);
          expect(anchoredIndexAtWavelength(state, i, channelWavelengths(reference)[channel])).toBeCloseTo(
            expected[channel],
            12,
          );
        }
      }
    },
  );
});

describe("degenerate measured dispersion span", () => {
  it.each(["d", "D", "e"] as const)("keeps direct %s diagnostic channels finite for a zero span", (reference) => {
    const nd = 1.5;
    const surface = { nd } as SurfaceData;
    const dispersion = makeSurfaceDispersion(surface, { indexReference: reference } as ElementData, { nC: nd, nF: nd });
    for (const channel of CHROMATIC_CHANNEL_ORDER) expect(dispersion.fn(channel)).toBe(nd);
  });
});
