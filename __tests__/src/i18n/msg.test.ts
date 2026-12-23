import { describe, expect, it } from "vitest";
import { createLists } from "../../../src/i18n/lists.js";
import type { LocaleId } from "../../../src/i18n/locales.js";
import { localeOfPath } from "../../../src/i18n/locales.js";
import { ja } from "../../../src/i18n/messages/ja/index.js";
import { en } from "../../../src/i18n/messages/en/index.js";
import { createMsg, msg } from "../../../src/i18n/msg.js";
import { LOCALE } from "../../../src/i18n/pageLocale.js";

describe("lists", () => {
  it('sets a list for display without an "and", which many languages write even in the shortest form', () => {
    const list = (locale: LocaleId) => createLists(locale).displayList(["1", "2"]);
    expect((["en", "de", "ja", "ko"] as const).map(list)).toEqual(["1, 2", "1, 2", "1、2", "1, 2"]);
  });
});

describe("msg", () => {
  it("serves English when nothing sets a language", () => {
    expect(LOCALE).toBe("en");
    expect(msg("nav.mounts")).toBe("Mounts");
  });

  it("fills placeholders and picks the English plural form by count", () => {
    expect(msg("pages.mount.heading", { mount: "Nikon Z" })).toBe("Nikon Z Lenses");
    expect(msg("pages.lensCount", { count: 1 })).toBe("(1 lens)");
    expect(msg("pages.lensCount", { count: 0 })).toBe("(0 lenses)");
  });

  it("inserts values verbatim, without expanding them again", () => {
    expect(msg("pages.mount.heading", { mount: "$& {mount}" })).toBe("$& {mount} Lenses");
  });

  it("uses the translation, with that language's plural rules", () => {
    const japanese = createMsg("ja", en, ja);
    expect(japanese("pages.mount.heading", { mount: "Nikon Z" })).toBe("Nikon Z用レンズ");
    expect(japanese("pages.lensCount", { count: 1 })).toBe("（1本）");
  });

  it("shows a missing entry in English, counted by English rules", () => {
    /* Japanese has only the `other` category, which would print "1 lenses" here. */
    const untranslated = createMsg("ja", en, {});
    expect(untranslated("pages.lensCount", { count: 1 })).toBe("(1 lens)");
  });

  it("rejects unknown keys and wrong values at compile time", () => {
    // @ts-expect-error unknown key
    expect(() => msg("nav.hom")).toThrow();
    // @ts-expect-error a message with a placeholder needs its values
    expect(msg("pages.mount.heading")).toBe("{mount} Lenses");
    // @ts-expect-error misspelled placeholder
    expect(msg("pages.mount.heading", { mout: "Nikon Z" })).toBe("{mount} Lenses");
    // @ts-expect-error count is a number
    expect(msg("pages.lensCount", { count: "1" })).toBe("(1 lens)");
  });
});

describe("localeOfPath", () => {
  it("reads the language from the first path segment only", () => {
    expect(localeOfPath("/ja/")).toBe("ja");
    expect(localeOfPath("/ja")).toBe("ja");
    expect(localeOfPath("/ja/mounts/nikon-z/")).toBe("ja");
    expect(localeOfPath("/")).toBe("en");
    expect(localeOfPath("/mounts/ja/")).toBe("en");
    expect(localeOfPath("/japan/")).toBe("en");
  });
});
