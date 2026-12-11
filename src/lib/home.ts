import { profile } from "./resume";
import type { Locale } from "./site";

export const HOME_ACTS = [
  { id: "first-products", tone: "paper", roles: ["centraal", "rappi", "eiya", "zeel", "consulting", "betterfin"], from: "2015", to: "2020" },
  { id: "founding", tone: "signal", roles: ["amiloz"], from: "2021", to: "2022" },
  { id: "building-with-ai", tone: "night", roles: ["supervisor", "nixtla"], from: "2023", to: null },
] as const;

export type HomeActId = (typeof HOME_ACTS)[number]["id"];

function source(id: string) {
  const entry = profile.work.find((item) => item.id === id);
  if (!entry) throw new Error(`Missing work entry: ${id}`);
  return entry;
}

export function getHomeActs(locale: Locale) {
  return HOME_ACTS.map((act) => ({
    ...act,
    roles: act.roles.map((id) => {
      const work = source(id);
      return {
        id,
        name: locale === "es" ? (work.nameEs ?? work.name) : work.name,
        url: work.url,
        position: work.position[locale],
        startDate: work.startDate,
        endDate: work.endDate,
        summary: work.summary[locale],
        highlights: work.highlights[locale],
        details: (work.details ?? []).map((detail) => ({ title: detail.title[locale], paragraphs: detail.paragraphs[locale] })),
        publicWork: profile.publicWork.filter((item) => item.project === id).map((item) => ({ url: item.url, title: item.title[locale], body: item.body[locale] })),
      };
    }),
  }));
}

const monthFormat = {
  en: new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" }),
  es: new Intl.DateTimeFormat("es", { month: "short", year: "numeric", timeZone: "UTC" }),
} satisfies Record<Locale, Intl.DateTimeFormat>;

export function formatPeriod(locale: Locale, startDate?: string, endDate?: string) {
  const format = (date: string) => {
    const [year, month] = date.split("-");
    if (!month) return year;
    return monthFormat[locale].format(new Date(Date.UTC(Number(year), Number(month) - 1)));
  };
  const now = locale === "es" ? "Actualidad" : "Present";
  if (!startDate) return endDate ? format(endDate) : now;
  return `${format(startDate)} → ${endDate ? format(endDate) : now}`;
}
