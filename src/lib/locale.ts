import { cookies } from "next/headers";

export type Locale = "en" | "th";

export const DEFAULT_LOCALE: Locale = "en";
const LOCALE_COOKIE = "locale";

export async function getLocale(): Promise<Locale> {
  const store = await cookies();
  const value = store.get(LOCALE_COOKIE)?.value;
  return value === "en" || value === "th" ? value : DEFAULT_LOCALE;
}

/** Resolves a Thai/English pair to the text for `locale`, falling back to English if the Thai value isn't filled in yet. */
export function pick(en: string, th: string | null | undefined, locale: Locale): string {
  return locale === "th" && th ? th : en;
}

/** Same as `pick`, for comma-list/array fields (ingredients, flavor profile). */
export function pickArray(
  en: string[],
  th: string[] | null | undefined,
  locale: Locale
): string[] {
  return locale === "th" && th && th.length > 0 ? th : en;
}
