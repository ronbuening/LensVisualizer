import { describe, it, expect } from "vitest";
import {
  deriveMaker,
  allMakerSlugs,
  makerDisplayName,
  lensPatentReference,
  lensPatentAttribution,
  literatureShortCitation,
  lensDisplaySubtitle,
  lensPageTitle,
  lensTitleName,
  lensPageDescription,
  lensCanonicalURL,
  makerCanonicalURL,
  lensJsonLd,
  comparePageTitle,
  comparePageDescription,
  compareCanonicalURL,
  SITE_NAME,
  SITE_URL,
} from "../../../../src/utils/catalog/lensMetadata.js";
import buildMeta from "../../../../src/generated/build-metadata.json";
import { literatureCitation } from "../../../../src/utils/catalog/lensPatentMetadata.js";
import type { LensData } from "../../../../src/types/optics.js";

/* ── helpers ── */

function makeLens(overrides: Partial<LensData> = {}): import("../../../../src/optics/buildLens.js").CanonicalLens {
  const fields = {
    name: "NIKON NIKKOR Z 50mm f/1.8 S",
    specs: ["50mm", "f/1.8", "9 elements"],
    subtitle: "US Patent 2019/0234567",
    ...overrides,
  };
  return {
    ...fields,
    catalog: { specs: fields.specs },
    source: {
      patentNumber: fields.patentNumber,
      example: fields.patentExample,
      authors: fields.patentAuthors,
      literature: fields.sourceLiterature,
    },
  } as unknown as import("../../../../src/optics/buildLens.js").CanonicalLens;
}

/* ── deriveMaker ── */

describe("deriveMaker", () => {
  it("does not infer a manufacturer when explicitly unconfirmed", () => {
    expect(deriveMaker("CANON branded prototype", null)).toEqual({ display: "Unattributed", slug: "unattributed" });
    expect(deriveMaker("CANON branded prototype").slug).toBe("canon");
  });
  it("derives maker from known prefix in lens name", () => {
    const info = deriveMaker("NIKON NIKKOR Z 50mm f/1.8 S");
    expect(info.display).toBe("Nikon");
    expect(info.slug).toBe("nikon");
  });

  it("derives Carl Zeiss Oberkochen from generic CARL ZEISS prefix", () => {
    const info = deriveMaker("CARL ZEISS Otus 55mm f/1.4");
    expect(info.display).toBe("Carl Zeiss Oberkochen");
    expect(info.slug).toBe("carl-zeiss-oberkochen");
  });

  it("derives Carl Zeiss Jena from CARL ZEISS JENA prefix (longer prefix wins)", () => {
    const info = deriveMaker("CARL ZEISS JENA SONNAR 50mm f/2");
    expect(info.display).toBe("Carl Zeiss Jena");
    expect(info.slug).toBe("carl-zeiss-jena");
  });

  it("derives Voigtländer from VOIGTLÄNDER prefix", () => {
    const info = deriveMaker("VOIGTLÄNDER Nokton 50mm f/1.2");
    expect(info.display).toBe("Voigtländer");
    expect(info.slug).toBe("voigtlander");
  });

  it("derives makers from unaccented and lens-line aliases", () => {
    expect(deriveMaker("VOIGTLANDER Nokton 50mm f/1.2")).toEqual({
      display: "Voigtländer",
      slug: "voigtlander",
    });
    expect(deriveMaker("NIKKOR-S Auto 50mm f/1.4")).toEqual({
      display: "Nikon",
      slug: "nikon",
    });
    expect(deriveMaker("ROKKOR-PG 58mm f/1.2")).toEqual({
      display: "Minolta",
      slug: "minolta",
    });
    expect(deriveMaker("ZUIKO AUTO-W 21mm f/2")).toEqual({
      display: "Olympus",
      slug: "olympus",
    });
    expect(deriveMaker("SCHNEIDER KREUZNACH Super-Angulon 90mm f/8")).toEqual({
      display: "Schneider Kreuznach",
      slug: "schneider-kreuznach",
    });
  });

  it("normalizes Schacht branding and explicit maker metadata", () => {
    const expected = { display: "Schacht", slug: "schacht" };
    expect(deriveMaker("ALBERT SCHACHT S-TRAVENAR")).toEqual(expected);
    expect(deriveMaker("SCHACHT TRAVENAR")).toEqual(expected);
    expect(deriveMaker("S-TRAVENAR", "Schacht")).toEqual(expected);
  });

  it("derives Laowa from LAOWA and Venus Optics prefixes", () => {
    expect(deriveMaker("LAOWA 12mm f/2.8 Zero-D")).toEqual({
      display: "Laowa",
      slug: "laowa",
    });
    expect(deriveMaker("VENUS OPTICS Laowa 24mm f/14 2X Macro Probe")).toEqual({
      display: "Laowa",
      slug: "laowa",
    });
  });

  it("derives newly seeded makers and spelling aliases", () => {
    expect(deriveMaker("AGFA Color-Solinar 50mm f/2.8")).toEqual({
      display: "Agfa",
      slug: "agfa",
    });
    expect(deriveMaker("ENNA MUNCHEN Lithagon 35mm f/2.8")).toEqual({
      display: "Enna München",
      slug: "enna-munchen",
    });
    expect(deriveMaker("MEYER OPTIC GOERLITZ Trioplan 100mm f/2.8")).toEqual({
      display: "Meyer Optik Görlitz",
      slug: "meyer-optik-goerlitz",
    });
    expect(deriveMaker("ROKINON 14mm f/2.8")).toEqual({
      display: "Samyang",
      slug: "samyang",
    });
    expect(deriveMaker("YASHINON 50mm f/1.7")).toEqual({
      display: "Yashica",
      slug: "yashica",
    });
    expect(deriveMaker("TAMRON SP 90mm f/2.8 Macro")).toEqual({
      display: "Tamron",
      slug: "tamron",
    });
  });

  it("derives Rodenstock from modern and historical prefixes", () => {
    expect(deriveMaker("RODENSTOCK Grandagon-N 90mm f/4.5")).toEqual({
      display: "Rodenstock",
      slug: "rodenstock",
    });
    expect(deriveMaker("G. RODENSTOCK Eurynar 165mm f/4.5")).toEqual({
      display: "Rodenstock",
      slug: "rodenstock",
    });
  });

  it("falls back to first word for unknown maker", () => {
    const info = deriveMaker("ACME 28-75mm f/2.8");
    expect(info.display).toBe("ACME");
    expect(info.slug).toBe("acme");
  });

  it("uses explicit maker field when provided (known maker)", () => {
    const info = deriveMaker("Some Lens Name", "Nikon");
    expect(info.display).toBe("Nikon");
    expect(info.slug).toBe("nikon");
  });

  it("canonicalizes explicit maker fields that match known alias prefixes", () => {
    expect(deriveMaker("Some Lens Name", "Enna Munchen")).toEqual({
      display: "Enna München",
      slug: "enna-munchen",
    });
    expect(deriveMaker("Some Lens Name", "Meyer Optic Goerlitz")).toEqual({
      display: "Meyer Optik Görlitz",
      slug: "meyer-optik-goerlitz",
    });
  });

  it("uses explicit maker field when provided (unknown maker)", () => {
    const info = deriveMaker("Some Lens Name", "Sigma Corp");
    expect(info.display).toBe("Sigma Corp");
    expect(info.slug).toBe("sigma-corp");
  });

  it("prefers maker field over name-based derivation", () => {
    const info = deriveMaker("NIKON NIKKOR Z 50mm", "Ricoh");
    expect(info.display).toBe("Ricoh");
    expect(info.slug).toBe("ricoh");
  });
});

/* ── allMakerSlugs ── */

describe("allMakerSlugs", () => {
  it("returns unique slugs covering every maker in the build metadata", () => {
    const slugs = allMakerSlugs();
    expect(slugs.length).toBeGreaterThan(0);
    expect(new Set(slugs).size).toBe(slugs.length);
    // Stable anchors, so an accidentally emptied prefix table cannot pass.
    expect(slugs).toContain("nikon");
    expect(slugs).toContain("canon");
    /* Runtime prefixes may include makers that have no lenses yet (entries are
       seeded ahead of lens additions), so this is one-way: every maker that
       appears in build metadata must be registered at runtime. The reverse
       direction is allowed to differ. */
    expect(slugs).toEqual(expect.arrayContaining(buildMeta.makerSlugs));
  });
});

/* ── makerDisplayName ── */

describe("makerDisplayName", () => {
  it("returns display name for known slug", () => {
    expect(makerDisplayName("nikon")).toBe("Nikon");
    expect(makerDisplayName("carl-zeiss-jena")).toBe("Carl Zeiss Jena");
    expect(makerDisplayName("carl-zeiss-oberkochen")).toBe("Carl Zeiss Oberkochen");
    expect(makerDisplayName("laowa")).toBe("Laowa");
    expect(makerDisplayName("rodenstock")).toBe("Rodenstock");
    expect(makerDisplayName("enna-munchen")).toBe("Enna München");
    expect(makerDisplayName("meyer-optik-goerlitz")).toBe("Meyer Optik Görlitz");
    expect(makerDisplayName("samyang")).toBe("Samyang");
    expect(makerDisplayName("yashica")).toBe("Yashica");
  });

  it("returns null for unknown slug", () => {
    expect(makerDisplayName("unknown-maker")).toBeNull();
  });
});

/* ── lensPageTitle ── */

describe("lensPageTitle", () => {
  it("returns formatted title with lens name and site name", () => {
    const lens = makeLens();
    const title = lensPageTitle(lens);
    expect(title).toBe(`Nikon NIKKOR Z 50mm f/1.8 S — Lens Diagram & Optical Design | ${SITE_NAME}`);
  });

  it.each([
    /* The maker takes its catalog spelling; the series name keeps the file's capitals. */
    ["MAMIYA SEKOR AF 55mm f/2.8", "Mamiya", "Mamiya SEKOR AF 55mm f/2.8"],
    ["MAMIYA-SEKOR C 80mm f/2.8", "Mamiya", "Mamiya-SEKOR C 80mm f/2.8"],
    ["7ARTISANS AF 135mm f/1.8 MAX", "7Artisans", "7Artisans AF 135mm f/1.8 MAX"],
    ["VOIGTLÄNDER NOKTON 50mm f/1", "Voigtländer", "Voigtländer NOKTON 50mm f/1"],
    ["SCHNEIDER-KREUZNACH XENON 50mm f/1.9", "Schneider-Kreuznach", "Schneider-Kreuznach XENON 50mm f/1.9"],
    ["KMZ ZENITAR 35mm f/1", "KMZ", "KMZ ZENITAR 35mm f/1"],
    /* Another spelling of the company, a word of its name, and an earlier company name. */
    ["CARL ZEISS PLANAR T* 50mm f/1.4", "Carl Zeiss Oberkochen", "Carl Zeiss PLANAR T* 50mm f/1.4"],
    ["EMIL BUSCH 210mm f/11 (US 759,537 Design)", "Busch", "Emil Busch 210mm f/11 (US 759,537 Design)"],
    ["ZEISS BATIS 85mm f/1.8", "Carl Zeiss Oberkochen", "Zeiss BATIS 85mm f/1.8"],
    ["LEITZ 100mm f/2 (US 1,899,934 Figure 1 Design)", "Leica", "Leitz 100mm f/2 (US 1,899,934 Figure 1 Design)"],
    /* A series or brand in the maker's place, mixed case from the author, and no maker at all stay as written. */
    ["NIKKOR-S AUTO 50mm f/1.4", undefined, "NIKKOR-S AUTO 50mm f/1.4"],
    ["OM SYSTEM M.ZUIKO 90mm f/3.5", "Olympus", "OM SYSTEM M.ZUIKO 90mm f/3.5"],
    ["Nikon Z 26mm f/2.8", "Nikon", "Nikon Z 26mm f/2.8"],
    ["NIKONOS 35mm f/2.5", "Nikon", "NIKONOS 35mm f/2.5"],
    ["BERTELE 100mm f/1.44 (US 2,600,610 Design)", null, "BERTELE 100mm f/1.44 (US 2,600,610 Design)"],
  ])("prints %s as authored but for its maker's case", (name, maker, expected) => {
    expect(lensTitleName({ name, maker })).toBe(expected);
  });
});

/* ── lensPatentReference ── */

describe("lensPatentReference", () => {
  it("prefers the structured patent number", () => {
    expect(
      lensPatentReference(
        makeLens({ patentNumber: "US 10,571,651 B2", subtitle: "US 10,571,651 B2 Numerical Data 1" }),
      ),
    ).toBe("US 10,571,651 B2");
  });

  it("uses explicit patent subtitles as the patent reference", () => {
    expect(lensPatentReference(makeLens())).toBe("US Patent 2019/0234567");
  });

  it("returns null when no patent-like subtitle is present", () => {
    expect(lensPatentReference(makeLens({ subtitle: "Production lens notes" }))).toBeNull();
  });
});

/* ── lensDisplaySubtitle ── */

describe("lensDisplaySubtitle", () => {
  it("normalizes structured patent attribution for linked subtitle rendering", () => {
    expect(
      lensPatentAttribution(
        makeLens({
          patentNumber: " US 10,571,651 B2 ",
          patentAuthors: [" Hideki Sakai ", "", "Aiko Example"],
        }),
      ),
    ).toEqual({
      patentNumber: "US 10,571,651 B2",
      authors: ["Hideki Sakai", "Aiko Example"],
    });
  });

  it("formats the patent number followed by inventors in source order", () => {
    expect(
      lensDisplaySubtitle(
        makeLens({
          patentNumber: "US 10,571,651 B2",
          patentAuthors: ["Hideki Sakai", "Aiko Example"],
          subtitle: "legacy subtitle",
        }),
      ),
    ).toBe("US 10,571,651 B2 — Hideki Sakai, Aiko Example");
  });

  it("follows the patent number with the transcribed example", () => {
    const lens = (patentExample: LensData["patentExample"]) =>
      makeLens({ patentNumber: "US 4,303,312 A", patentExample, patentAuthors: ["Ada Lovelace"] });
    expect(lensDisplaySubtitle(lens({ label: "Table IV", id: "4" }))).toBe("US 4,303,312 A, Table IV — Ada Lovelace");
    expect(lensDisplaySubtitle(lens({ label: "Sole example", id: null }))).toBe(
      "US 4,303,312 A, sole example — Ada Lovelace",
    );
    expect(lensDisplaySubtitle(lens(undefined))).toBe("US 4,303,312 A — Ada Lovelace");
  });

  it("shows only the patent number when the source names no individual inventor", () => {
    expect(lensDisplaySubtitle(makeLens({ patentNumber: "GB 775,944", patentAuthors: [] }))).toBe("GB 775,944");
  });

  it("falls back to the legacy subtitle when structured patent metadata is incomplete", () => {
    expect(lensDisplaySubtitle(makeLens({ patentNumber: undefined, patentAuthors: undefined }))).toBe(
      "US Patent 2019/0234567",
    );
    expect(lensDisplaySubtitle(makeLens({ patentNumber: "US 1", patentAuthors: undefined }))).toBe(
      "US Patent 2019/0234567",
    );
  });
});

/* ── literature reconstructions ── */

describe("literature citations", () => {
  const literature = {
    authors: ["Moritz von Rohr"],
    title: "Theorie und Geschichte des photographischen Objektivs",
    year: 1899,
    publisher: "Julius Springer",
    place: "Berlin",
    locator: "p. 250, Fig. 100",
    url: "https://www.e-rara.ch/download/pdf/4637944.pdf#page=6",
    after: "J. M. Eder (1893)",
  };
  const book = () =>
    makeLens({
      name: "VOIGTLÄNDER PETZVAL PORTRAIT f/3.4",
      patentNumber: undefined,
      patentAuthors: undefined,
      subtitle: "DE 1234 mentioned in passing",
      sourceLiterature: literature,
    });

  it("cites the work in full and in short, keeping surname particles", () => {
    expect(literatureCitation(literature)).toBe(
      "Moritz von Rohr, Theorie und Geschichte des photographischen Objektivs (Berlin: Julius Springer, 1899), " +
        "p. 250, Fig. 100; after J. M. Eder (1893)",
    );
    expect(literatureShortCitation(literature)).toBe("von Rohr 1899");
    expect(literatureShortCitation({ ...literature, authors: ["Rudolf Kingslake", "R. Barry Johnson"] })).toBe(
      "Kingslake and Johnson 1899",
    );
    expect(literatureCitation({ authors: ["A. Author"], title: "T", year: 1900, locator: "p. 1" })).toBe(
      "A. Author, T (1900), p. 1",
    );
  });

  it("shows the citation in place of a subtitle and never reads a patent from it", () => {
    expect(lensDisplaySubtitle(book())).toBe(literatureCitation(literature));
    expect(lensPatentReference(book())).toBeNull();
    expect(lensPageDescription(book())).toContain("prescription published in von Rohr 1899");
    expect(lensPageDescription(book())).not.toContain("patent");
    expect(lensJsonLd(book(), "voigtlander-petzval-portrait").isBasedOn).toMatchObject({
      "@type": "Book",
      name: literature.title,
      author: [{ "@type": "Person", name: "Moritz von Rohr" }],
      datePublished: "1899",
      url: literature.url,
    });
  });
});

/* ── lensPageDescription ── */

describe("lensPageDescription", () => {
  it("leads with the diagram, the plain construction line in sentence case, and the patent", () => {
    const lens = makeLens({
      specs: ["7 ELEMENTS / 6 GROUPS", "f = 54.99997 mm (DESIGN)", "F/2.8"],
      patentNumber: "JP 1997-297263 A",
    });
    expect(lensPageDescription(lens)).toBe(
      "NIKON NIKKOR Z 50mm f/1.8 S lens diagram: 7 elements / 6 groups, patent JP 1997-297263 A. " +
        "Interactive cross-section of the optical design with ray tracing.",
    );
  });

  it("leaves out a qualified construction line and a missing source, and does not repeat the word patent", () => {
    const qualified = makeLens({ specs: ["10 POWERED ELEMENTS / 8 GROUPS (PATENT CORE)", "f = 99.996 mm design"] });
    expect(lensPageDescription(qualified)).toBe(
      "NIKON NIKKOR Z 50mm f/1.8 S lens diagram: US Patent 2019/0234567. " +
        "Interactive cross-section of the optical design with ray tracing.",
    );
    const bare = lensPageDescription(makeLens({ specs: undefined, subtitle: undefined }));
    expect(bare).toBe(
      "NIKON NIKKOR Z 50mm f/1.8 S lens diagram. Interactive cross-section of the optical design with ray tracing.",
    );
  });

  it("truncates to 160 characters with ellipsis", () => {
    const lens = makeLens({
      name: "A VERY LONG LENS NAME THAT GOES ON AND ON 100-400mm f/4.5-5.6 WITH EVERY SUFFIX ITS MAKER EVER PRINTED",
      specs: ["21 ELEMENTS / 15 GROUPS"],
      subtitle: "A Very Long Patent Title That Makes The Description Exceed The Limit",
    });
    const desc = lensPageDescription(lens);
    expect(desc.length).toBeLessThanOrEqual(160);
    expect(desc).toMatch(/\.\.\.$/);
  });
});

/* ── lensCanonicalURL ── */

describe("lensCanonicalURL", () => {
  it("returns SITE_URL/lens/<key>", () => {
    expect(lensCanonicalURL("nikkor-z-50mm")).toBe(`${SITE_URL}/lens/nikkor-z-50mm/`);
  });
});

/* ── makerCanonicalURL ── */

describe("makerCanonicalURL", () => {
  it("returns SITE_URL/makers/<slug>", () => {
    expect(makerCanonicalURL("nikon")).toBe(`${SITE_URL}/makers/nikon/`);
  });
});

/* ── lensJsonLd ── */

describe("lensJsonLd", () => {
  it("returns valid JSON-LD structure", () => {
    const lens = makeLens();
    const ld = lensJsonLd(lens, "nikkor-z-50mm");
    expect(ld["@context"]).toBe("https://schema.org");
    expect(ld["@type"]).toBe("TechArticle");
    expect(ld.headline).toBe(lens.name);
    expect(ld.url).toBe(`${SITE_URL}/lens/nikkor-z-50mm/`);
    expect(ld.mainEntityOfPage).toBe(`${SITE_URL}/lens/nikkor-z-50mm/`);
    expect((ld.author as Record<string, unknown>).name).toBe("Ron Buening");
    expect((ld.publisher as Record<string, unknown>).name).toBe(SITE_NAME);
    expect(((ld.isBasedOn as Record<string, unknown>) || {}).name).toBe("US Patent 2019/0234567");
  });

  it("omits the maker for an unattributed prescription", () => {
    const ld = lensJsonLd({ ...makeLens(), maker: null }, "prototype");
    expect(ld).not.toHaveProperty("mentions");
  });

  it("mentions the maker derived from the lens name", () => {
    const lens = makeLens();
    const ld = lensJsonLd(lens, "nikkor-z-50mm");
    expect(ld.mentions).toEqual({ "@type": "Organization", name: "Nikon" });
  });

  it("describes the lens as a Thing, so Google finds no Product node to validate", () => {
    const ld = lensJsonLd(makeLens(), "nikkor-z-50mm");
    expect(ld.about).toEqual({ "@type": "Thing", name: "NIKON NIKKOR Z 50mm f/1.8 S", description: "Camera lens" });
    expect(JSON.stringify(ld)).not.toContain('"Product"');
  });

  it("description matches lensPageDescription", () => {
    const lens = makeLens();
    const ld = lensJsonLd(lens, "nikkor-z-50mm");
    expect(ld.description).toBe(lensPageDescription(lens));
  });

  it("includes freshness fields when metadata is available", () => {
    const lens = makeLens();
    const ld = lensJsonLd(lens, "nikkor-z-50f18s");
    expect(ld.datePublished).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(ld.dateModified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

/* ── comparePageTitle ── */

describe("comparePageTitle", () => {
  it("returns 'Lens A vs Lens B' title", () => {
    const lensA = makeLens({ name: "NIKON NIKKOR Z 50mm f/1.2 S" });
    const lensB = makeLens({ name: "Voigtländer Nokton 50mm f/1.0" });
    const title = comparePageTitle(lensA, lensB);
    expect(title).toContain("NIKON NIKKOR Z 50mm f/1.2 S vs Voigtländer Nokton 50mm f/1.0");
    expect(title).toContain(SITE_NAME);
  });
});

/* ── comparePageDescription ── */

describe("comparePageDescription", () => {
  it("mentions both lens names", () => {
    const lensA = makeLens({ name: "Lens A" });
    const lensB = makeLens({ name: "Lens B" });
    const desc = comparePageDescription(lensA, lensB);
    expect(desc).toContain("Lens A");
    expect(desc).toContain("Lens B");
    expect(desc).toContain("Compare");
  });

  it("does not exceed 160 characters", () => {
    const lensA = makeLens({ name: "A Very Long Lens Name That Goes On And On" });
    const lensB = makeLens({ name: "Another Very Long Lens Name That Also Goes On" });
    const desc = comparePageDescription(lensA, lensB);
    expect(desc.length).toBeLessThanOrEqual(160);
  });
});

/* ── compareCanonicalURL ── */

describe("compareCanonicalURL", () => {
  it("returns SITE_URL/compare/<slugA>/<slugB>", () => {
    expect(compareCanonicalURL("nikkor-z-50mm", "nokton-50mm")).toBe(`${SITE_URL}/compare/nikkor-z-50mm/nokton-50mm/`);
  });
});
