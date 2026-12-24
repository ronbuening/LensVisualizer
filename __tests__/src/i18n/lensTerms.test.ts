import { describe, expect, it } from "vitest";
import { createTypeTranslation } from "../../../src/i18n/elementTerms.js";
import {
  createExampleTranslation,
  createSpecTranslation,
  normalizeWording,
  type LensTerms,
} from "../../../src/i18n/lensTerms.js";
import type { TranslationId } from "../../../src/i18n/locales.js";
import * as de from "../../../src/i18n/messages/de/lensTerms.js";
import * as ja from "../../../src/i18n/messages/ja/lensTerms.js";
import * as ko from "../../../src/i18n/messages/ko/lensTerms.js";

const NOTE = { "{value} ({note})": "{value} <{note}>", "{note} {value}": "{note}: {value}" };

describe("spec lines", () => {
  const translate = createSpecTranslation({
    ...NOTE,
    "{1} elements / {2} groups": "{2}g {1}e",
    "{1} elements": "{1}e",
    "all spherical": "round",
    "(design)": "D",
    "(patent)": "P",
    "(patent design)": "PD",
  });

  it("finds a wording however it is written, and puts its numbers where the language wants them", () => {
    expect(["16 ELEMENTS / 13 GROUPS", "16 elements / 13 groups"].map(translate)).toEqual(["13g 16e", "13g 16e"]);
    expect(["ALL-SPHERICAL", "All spherical"].map(translate)).toEqual(["round", "round"]);
  });

  it("keeps numbers with units and symbols as they are", () => {
    for (const spec of ["f ≈ 24.7–68.1 mm", "F/2.8", "2ω = 46.7°", "APS-C"]) expect(translate(spec)).toBe(spec);
  });

  it("sets what kind of value a number is after it, wherever the English says it", () => {
    const written = ["DESIGN F/2.9", "F/2.9 design", "F/2.9 (DESIGN)", "Design: F/2.9"];
    expect(written.map(translate)).toEqual(written.map(() => "F/2.9 <D>"));
    expect(translate("F/2.9 patent design")).toBe("F/2.9 <PD>");
    expect(translate("f/2.8 (design F/2.9)")).toBe("f/2.8 <D: F/2.9>");
  });

  it("translates a line of several parts only when it knows them all", () => {
    expect(translate("16 ELEMENTS; f = 50 mm (PATENT)")).toBe("16e; f = 50 mm <P>");
    /* A wording that contains a separator is found inside a longer line too. */
    expect(translate("16 ELEMENTS / 13 GROUPS; ALL SPHERICAL / APS-C")).toBe("13g 16e; round / APS-C");
    expect(translate("16 ELEMENTS; NOT QUALIFIED")).toBeNull();
    expect(translate("F/2.8 (stop calibrated)")).toBeNull();
    expect(translate("F/2.8 (design, unverified)")).toBeNull();
  });

  it("inserts text that looks like a replacement pattern as it stands", () => {
    expect(createSpecTranslation({ ...NOTE, a: "$& $1", "(b)": "$'" })("a (b)")).toBe("$& $1 <$'>");
  });
});

describe("patent examples", () => {
  const translate = createExampleTranslation({ "sole example": "only", "example {1}": "no. {1}" });

  it("keeps the number, numeral or letter of an example", () => {
    const labels = ["Example 2", "Example IV", "Example A", "Example 1-2", "Sole example", "Claim 2"];
    expect(labels.map(translate)).toEqual(["no. 2", "no. IV", "no. A", "no. 1-2", "only", null]);
  });
});

describe("element types", () => {
  const translate = createTypeTranslation({
    ...NOTE,
    "negative meniscus": "NM",
    "biconvex positive": "BP",
    "({1}x asph)": "{1}a",
    "(convex to object)": "cvx",
    "(ED)": "ED",
  });

  it("knows a shape by its abbreviation and with its sign on either side", () => {
    for (const type of ["Negative Meniscus", "Meniscus Negative", "Neg. Meniscus"]) expect(translate(type)).toBe("NM");
    expect(["Positive Biconvex", "Biconvex Pos."].map(translate)).toEqual(["BP", "BP"]);
  });

  it("collects the notes beside a shape", () => {
    expect(translate("Neg. Meniscus (2× Asph)")).toBe("NM <2a>");
    expect(translate("Biconvex Positive ED")).toBe("BP <ED>");
    const both = ["Negative Meniscus (1x Asph), convex to object", "Neg. Meniscus (1× Asph; convex to obj.)"];
    expect(both.map(translate)).toEqual(["NM <1a, cvx>", "NM <1a, cvx>"]);
  });

  it("leaves a type alone when a part of it is not known", () => {
    expect(["Mangin Mirror", "Negative Meniscus (SF6)"].map(translate)).toEqual([null, null]);
  });
});

describe("word lists", () => {
  const LISTS: Record<TranslationId, Record<"siteTerms" | "viewerTerms", LensTerms>> = { de, ja, ko };
  const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort().join();

  it.each(
    Object.entries(LISTS).flatMap(([id, lists]) => Object.entries(lists).map(([name, list]) => [id, name, list])),
  )("%s %s keep every number, name a wording once and have the entries for notes", (_id, _name, list) => {
    const terms = Object.entries(list as LensTerms);
    expect(terms.filter(([wording, text]) => placeholders(wording) !== placeholders(text))).toEqual([]);
    const wordings = terms.map(([wording]) => normalizeWording(wording));
    expect(wordings.filter((wording, index) => wordings.indexOf(wording) !== index)).toEqual([]);
    expect(wordings).toContain("{value} ({note})");
  });
});
