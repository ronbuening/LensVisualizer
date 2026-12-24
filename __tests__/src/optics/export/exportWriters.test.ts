/**
 * File text of a small lens in each format. No design program runs in CI, so these lines are the contract that
 * `npm run audit:prescription-export` checks against optiland; a change here needs that audit run again.
 */
import { describe, expect, it } from "vitest";
import { num, asciiText, wrapText } from "../../../../src/optics/export/text.js";
import { schottIndex } from "../../../../src/optics/export/dispersionFit.js";
import { exportGlassCatalog, exportPositions, exportPrescription } from "../../../../src/optics/prescriptionExport.js";
import { exportedLines, exportedTable, runtimeLens, singletFile, singletWith, zoomFile } from "./exportFixtures.js";

/** Authored radii, gaps and indices survive unchanged; stop, field and focal length are the engine's own numbers. */
const NUMBER = expect.stringMatching(/^\d+(\.\d+)?$/) as unknown as string;

/** Lines after the header comments, split so that computed numbers can be matched. */
function body(lines: readonly string[], comment: RegExp): string[][] {
  return lines.filter((line) => !comment.test(line)).map((line) => line.split(" "));
}

const split = (text: string) =>
  text
    .split("\n")
    .slice(1, -1)
    .map((line) => line.replace(/^ {6}/, "").split(" "))
    .map((words) => words.map((word) => (word === "#" ? NUMBER : word)));

describe("export writers", () => {
  const file = singletWith({ asphere: { K: -0.5, A4: 1e-7 } });

  it("writes Zemax", () => {
    const lines = body(exportedLines(file, "zemax"), /^NOTE /);
    const glass = lines.findIndex(([, , command]) => command === "GLAS");
    expect(lines[glass].slice(2, 6)).toEqual(["GLAS", "___BLANK", "1", "0"]);
    const [nd, vd, dPgF, ...unused] = lines[glass].slice(6).map(Number);
    expect(nd).toBeCloseTo(1.5168, 12);
    expect(vd).toBeCloseTo(64.17, 1);
    expect(Math.abs(dPgF)).toBeLessThan(0.01);
    expect(unused).toEqual([0, 0, 0, 0, 0]);
    expect(lines.toSpliced(glass, 1)).toEqual(
      split(`
      VERS 140124 258 36214
      MODE SEQ
      NAME Muller & Son "Test"; 12 1/4 in f/4!
      UNIT MM X W X CM MR CPMM
      FLOA
      ENVD 20 1 0
      FTYP 0 0 3 4 0 0 0
      XFLN 0 0 0 0 0 0 0 0 0 0 0 0
      YFLN 0 # # 0 0 0 0 0 0 0 0 0
      FWGN 1 1 1 1 1 1 1 1 1 1 1 1
      WAVM 1 0.5875618 1
      WAVM 2 0.4861327 1
      WAVM 3 0.6562725 1
      WAVM 4 0.4358343 1
      PWAV 1
      SURF 0
        TYPE STANDARD
        CURV 0 0 0 0 0 ""
        DISZ INFINITY
      SURF 1
        STOP
        TYPE STANDARD
        CURV 0 0 0 0 0 ""
        COMM STO
        DISZ 2
        DIAM # 1 0 0 1 ""
        CLAP 0 # 0
      SURF 2
        TYPE EVENASPH
        CURV 0.02 0 0 0 0 ""
        CONI -0.5
        PARM 2 1E-7
        COMM 1 | N-BK7 (equivalent; supplier unknown)
        DISZ 5
        DIAM 12 1 0 0 1 ""
      SURF 3
        TYPE STANDARD
        CURV -0.02 0 0 0 0 ""
        COMM 2
        DISZ 47
        DIAM 12 1 0 0 1 ""
      SURF 4
        TYPE STANDARD
        CURV 0 0 0 0 0 ""
        DISZ 0
      `),
    );
  });

  it("writes a glass catalog, and Zemax files that name it", () => {
    const lens = runtimeLens(file);
    const [catalog, readme] = exportGlassCatalog(lens);
    expect(catalog.fileName).toBe("export-singlet.agf");
    const rows = catalog.text.split("\r\n").slice(0, -1);
    const words = rows.map((row) => row.split(" "));
    expect(words.map(([tag]) => tag)).toEqual(["CC", "NM", "GC", "ED", "CD", "TD", "OD", "LD", "IT", "IT"]);
    const [, name, formula, placeholder, nd, vd, ...flags] = words[1];
    expect([name, formula, placeholder, ...flags]).toEqual(["LV1", "1", "1", "1", "3", "1"]);
    expect(Number(nd)).toBeCloseTo(1.5168, 12);
    expect(Number(vd)).toBeCloseTo(64.17, 1);
    /* Ten coefficients, of which the Schott formula uses six. */
    const [a0, a1, a2, a3, a4, a5, ...unused] = words[4].slice(1).map(Number);
    expect(unused).toEqual([0, 0, 0, 0]);
    expect(schottIndex([a0, a1, a2, a3, a4, a5], 587.5618)).toBeCloseTo(1.5168, 12);
    expect(rows.slice(5)).toEqual([
      "TD 0 0 0 0 0 0 20",
      "OD -1 -1 -1 -1 -1 -1",
      "LD 0.435 0.657",
      "IT 0.435 1 10",
      "IT 0.657 1 10",
    ]);
    expect(readme.text).toContain("Copy export-singlet.agf into OpticStudio's");

    const result = exportPrescription(lens, exportPositions(lens)[0], "zemax", { glassCatalog: true });
    if (!result.ok) throw new Error("refused");
    const lines = result.text.split("\r\n");
    expect(lines).toContain("GCAT export-singlet");
    expect(lines.filter((line) => line.includes("GLAS "))).toEqual([
      expect.stringMatching(/^ {2}GLAS LV1 0 0 1\.51\d+ 64\.\d+ 0 0 0 0 0 0$/),
    ]);
    expect(result.text).not.toContain("Model glasses");
  });

  it("writes CODE V, wavelengths from long to short", () => {
    expect(body(exportedLines(file, "codev"), /^!/)).toEqual(
      split(`
      LEN NEW
      RDM Y
      TITLE 'Muller and Son "Test", 12 1/4 in f/4 '
      DIM M
      EPD #
      WL 656.2725 587.5618 486.1327 435.8343
      REF 2
      WTW 1 1 1 1
      YAN 0 # #
      PRV
        PWL 656.2725 587.5618 486.1327 435.8343
        'LV1' 1.51433950 1.51680000 1.52239311 1.52670876 ! N-BK7 (equivalent, supplier unknown)
      END
      SO 0 1E+10
      S 0 2 ! STO
        STO
        CIR #
      S 50 5 'LV1' ! 1
        ASP
        K -0.5
        A 1E-7
        CIR 12
      S -50 47 ! 2
        CIR 12
      SI 0 0
      GO
      `),
    );
  });

  it("writes OSLO, three wavelengths with the primary first", () => {
    expect(body(exportedLines(file, "oslo"), /^\/\/ (?!OSLO)/)).toEqual(
      split(`
      // OSLO 6.1 0 0 0
      LEN NEW "Muller & Son Test; 12 1/4 in f/4!" # 4
      EBR #
      ANG #
      DES "Surface & Stop"
      UNI 1.0
      WV 0.5875618 0.4861327 0.6562725
      AIR
        TH 1.0E+20
      NXT
      AIR
        TH 2
        AP CHK #
        AST
      NXT
      GLA MOD LV1 1.51680000 1.52239311 1.51433950
        RD 50
        TH 5
        AP CHK 12
        CC -0.5
        AD 1E-7
      NXT
      AIR
        RD -50
        TH 47
        AP CHK 12
      NXT
      AIR
      WV 0.5875618 0.4861327 0.6562725
      WW 1 1 1
      END 4
      `),
    );
  });

  it("tabulates the lens, with only the asphere columns it uses", () => {
    const { positions, surfaces } = exportedTable(file);
    expect(positions[0]).toBe(
      "position,focal_length_mm,f_number,object_distance_mm,object_distance_from,stop_semi_diameter_mm,half_field_deg",
    );
    expect(positions[1]).toMatch(/^inf,[\d.]+,4,Infinity,,[\d.]+,[\d.]+$/);
    expect(surfaces.map((row) => row.replace(/\d+\.\d{6,}(?=,yes)/, "#"))).toEqual([
      "surface,radius_mm,thickness_mm_inf,medium,glass,n_primary,vd,clear_semi_diameter_mm,stop,K,A4",
      "STO,Infinity,2,air,,1.00000000,,#,yes,,",
      expect.stringMatching(/^1,50,5,L1,N-BK7 \(equivalent; supplier unknown\),1\.51680000,64\.17\d*,12,,-0\.5,1E-7$/),
      "2,-50,47,air,,1.00000000,,12,,,",
    ]);
    expect(exportedTable(singletFile()).surfaces[0]).not.toMatch(/,K|,A\d/);
  });

  it("tabulates every published position of a zoom, one thickness column each", () => {
    const { positions, surfaces } = exportedTable(zoomFile());
    const names = positions.slice(1).map((row) => row.split(",")[0]);
    expect(names).toHaveLength(3);
    const columns = surfaces.map((row) => row.split(",").slice(2, 5));
    expect(columns).toEqual([
      names.map((name) => `thickness_mm_${name}`),
      ["2", "2", "9.1"],
      ["5", "5", "5"],
      ["47", "53", "45.3"],
    ]);
  });

  it("quotes a table cell that holds a comma or a quote", () => {
    const named = singletFile();
    named.elements[0] = { ...named.elements[0], glass: 'BK7, "crown"' };
    expect(exportedTable(named).surfaces[2]).toContain(',"BK7, ""crown""",');
  });

  describe("aspheres", () => {
    const shape = (asphere: Record<string, number>, format: "zemax" | "codev" | "oslo", command: RegExp) =>
      exportedLines(singletWith({ asphere }), format)
        .map((line) => line.trim())
        .filter((line) => command.test(line));

    it("puts even terms past r^16 in XASPHERE, H and J, and ASR", () => {
      const asphere = { A4: 1e-7, A18: 1e-27 };
      expect(shape(asphere, "zemax", /^(TYPE [EXO]|XDAT|PARM)/)).toEqual([
        "TYPE XASPHERE",
        'XDAT 1 9 0 0 1 0 0 ""',
        'XDAT 2 1 0 0 1 0 0 ""',
        'XDAT 3 0 0 0 1 0 0 ""',
        'XDAT 4 1E-7 0 0 1 0 0 ""',
        ...[5, 6, 7, 8, 9, 10].map((i) => `XDAT ${i} 0 0 0 1 0 0 ""`),
        'XDAT 11 1E-27 0 0 1 0 0 ""',
      ]);
      expect(shape(asphere, "codev", /^(ASP|CON|K|[A-J])( |$)/)).toEqual(["ASP", "A 1E-7", "H 1E-27"]);
      expect(shape(asphere, "oslo", /^(ASP|AS\d|A[D-G])( |$)/)).toEqual(["ASP ASR 9", "AS2 1E-7", "AS9 1E-27"]);
    });

    it("puts odd terms in XOSPHERE and ARA, numbered by the power itself", () => {
      const asphere = { A4: 1e-7, A5: -2e-9 };
      expect(shape(asphere, "zemax", /^(TYPE [EXO]|XDAT|PARM)/)).toEqual([
        "TYPE XOSPHERE",
        'XDAT 1 5 0 0 1 0 0 ""',
        'XDAT 2 1 0 0 1 0 0 ""',
        ...[3, 4, 5].map((i) => `XDAT ${i} 0 0 0 1 0 0 ""`),
        'XDAT 6 1E-7 0 0 1 0 0 ""',
        'XDAT 7 -2E-9 0 0 1 0 0 ""',
      ]);
      expect(shape(asphere, "oslo", /^(ASP|AS\d|A[D-G])( |$)/)).toEqual(["ASP ARA 5", "AS4 1E-7", "AS5 -2E-9"]);
    });

    it("keeps a bare conic out of the asphere types", () => {
      const asphere = { K: -1 };
      expect(shape(asphere, "zemax", /^(TYPE [EXO]|CONI|XDAT|PARM)/)).toEqual(["CONI -1"]);
      expect(shape(asphere, "codev", /^(ASP|CON|K|[A-J])( |$)/)).toEqual(["CON", "K -1"]);
      expect(shape(asphere, "oslo", /^(ASP|CC|AS\d|A[D-G])( |$)/)).toEqual(["CC -1"]);
    });
  });
});

describe("export text", () => {
  it("writes the shortest number that reads back as the same double", () => {
    for (const value of [0.1 + 0.2, 1 / 3, -4.6e-21, 1e21, 123456.789, 5e-324]) expect(Number(num(value))).toBe(value);
    expect([-0, 1e-7, 0.7, 1e21].map(num)).toEqual(["0", "1E-7", "0.7", "1E+21"]);
  });

  it("reduces text to ASCII without changing its meaning", () => {
    expect(asciiText("Voigtländer Weiß — Søren’s 12¼ in, ×1.4, νd 52")).toBe(
      "Voigtlander Weiss - Soren's 12 1/4 in, x1.4, vd 52",
    );
    expect(asciiText("Sigma / 塩田 了 (Ryo Shioda)")).toBe("Sigma / ? (Ryo Shioda)");
    expect(asciiText("Проектирование узлов, 1962")).toBe("?, 1962");
  });

  it("breaks lines at spaces and leaves an address whole", () => {
    expect(wrapText("one two three", 7)).toEqual(["one two", "three"]);
    expect(wrapText("see https://example.com/long/address", 10)).toEqual(["see", "https://example.com/long/address"]);
    expect(wrapText("", 10)).toEqual([]);
  });
});
