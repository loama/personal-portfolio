import { describe, expect, test } from "bun:test";
import { v3Copy } from "../../src/lib/v3-copy";
import { profile } from "../../src/lib/resume";
import { blob, tear } from "../../src/lib/v3-shapes";

const POSTER_GLYPHS = /^[A-Z0-9 .,:;!?¿¡'"()&/@#%+=ÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÑÒÓÔÕÖØÙÚÛÜÝŒ]*$/;

describe("poster version", () => {
  test("copy is complete in both languages and avoids dash characters", () => {
    const shape = (value: unknown): unknown => Array.isArray(value) ? "array" : typeof value === "object" && value !== null ? Object.fromEntries(Object.entries(value).map(([key, item]) => [key, shape(item)])) : typeof value;
    expect(shape(v3Copy.es)).toEqual(shape(v3Copy.en));
    expect(JSON.stringify(v3Copy)).not.toMatch(/[\u2012-\u2015]/);
  });

  test("poster lines only use glyphs in the uppercase Anton subset", () => {
    for (const copy of Object.values(v3Copy)) {
      const lines = [copy.yc, copy.beforeFundraising, copy.raised, copy.supervisor, copy.nixtla, copy.constructorTitle, copy.credo, copy.next].flatMap((item) => item.lines);
      for (const line of [...lines, ...copy.amilozSplit.words, ...copy.nixtlaSpread.title, copy.storyTitle]) expect(line.toUpperCase()).toMatch(POSTER_GLYPHS);
    }
  });

  test("statements repeat facts recorded in the profile", () => {
    const record = JSON.stringify(profile);
    for (const fact of [/more than USD 3\.5 million/, /más de USD 3\.5 millones/, /Y Combinator W22/, /hundreds of business customers/, /cientos de clientes empresariales/, /team of seven/, /company of 80 people/, /80 empleados/, /before fundraising/, /internal tools and analytics/, /first API serving TimeGPT/]) {
      expect(record).toMatch(fact);
    }
  });

  test("shapes are deterministic", () => {
    expect(tear(3)).toEqual(tear(3));
    expect(tear(3).edge).not.toEqual(tear(4).edge);
    expect(blob(7)).toEqual(blob(7));
  });
});
