import { dictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/locale";

export function getDictionary(locale: Locale) {
  return dictionary[locale];
}

export type Dictionary = ReturnType<typeof getDictionary>;
