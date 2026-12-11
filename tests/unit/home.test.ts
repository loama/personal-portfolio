import { describe, expect, test } from "bun:test";
import { formatPeriod, getHomeActs, HOME_ACTS } from "../../src/lib/home";
import { homeCopy } from "../../src/lib/home-copy";
import { profile } from "../../src/lib/resume";

describe("home timeline", () => {
  test("every work entry appears exactly once across the acts", () => {
    const ids: string[] = HOME_ACTS.flatMap((act) => [...act.roles]);
    expect(new Set(ids).size).toBe(ids.length);
    expect([...ids].sort()).toEqual(profile.work.map((work) => work.id).sort());
  });

  test("acts run in chronological order by start date", () => {
    for (const act of getHomeActs("en")) {
      const dated = act.roles.map((role) => role.startDate).filter(Boolean);
      expect(dated).toEqual([...dated].sort());
    }
  });

  test("both languages carry the same records with localized text", () => {
    const [en, es] = [getHomeActs("en"), getHomeActs("es")];
    expect(es.map((act) => act.roles.map((role) => role.id))).toEqual(en.map((act) => act.roles.map((role) => role.id)));
    const amiloz = (acts: typeof en) => acts.flatMap((act) => act.roles).find((role) => role.id === "amiloz");
    expect(amiloz(en)?.position).toBe("Cofounder & CTO");
    expect(amiloz(es)?.position).toBe("Cofundador y CTO");
    expect(en.flatMap((act) => act.roles).find((role) => role.id === "nixtla")?.publicWork.length).toBeGreaterThan(0);
  });

  test("periods never invent missing dates", () => {
    expect(formatPeriod("en", undefined, undefined)).toBe("Present");
    expect(formatPeriod("es", undefined, undefined)).toBe("Actualidad");
    expect(formatPeriod("en", "2021-07", "2022-12")).toBe("Jul 2021 → Dec 2022");
    expect(formatPeriod("en", "2018-01")).toBe("Jan 2018 → Present");
    expect(formatPeriod("en", "2015")).toBe("2015 → Present");
  });

  test("copy is complete in both languages and avoids dash characters", () => {
    const shape = (value: unknown): unknown => typeof value === "object" && value !== null ? Object.fromEntries(Object.entries(value).map(([key, item]) => [key, shape(item)])) : typeof value;
    expect(shape(homeCopy.es)).toEqual(shape(homeCopy.en));
    expect(JSON.stringify(homeCopy)).not.toMatch(/[‒-―]/);
  });

  test("every stat repeats a figure recorded in the profile", () => {
    const record = JSON.stringify(profile);
    const evidence: Record<string, RegExp> = { "2015": /since 2015/, "3.5M+": /more than USD 3\.5 million/, "W22": /Y Combinator W22/, "7": /team of seven/, "80": /company of 80 people/ };
    for (const stat of [...homeCopy.en.stats, ...homeCopy.en.foundingStats, ...homeCopy.es.stats, ...homeCopy.es.foundingStats]) {
      expect(record).toMatch(evidence[stat.value]);
    }
  });
});
