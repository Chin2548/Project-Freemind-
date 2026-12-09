import { clsx, type ClassValue } from "clsx";
import type { Locale } from "@/lib/locale";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatEventDate(dateStr: string, locale: Locale = "en") {
  const date = new Date(`${dateStr}T00:00:00`);
  // Thai locale renders Buddhist-era years (e.g. 2569) via Intl by default —
  // that's the desired behavior here, no extra handling needed.
  const intlLocale = locale === "th" ? "th-TH" : "en-US";
  return {
    day: date.toLocaleDateString(intlLocale, { day: "2-digit" }),
    weekday: date.toLocaleDateString(intlLocale, { weekday: "long" }).toUpperCase(),
    month: date.toLocaleDateString(intlLocale, { month: "long" }).toUpperCase(),
    year: date.toLocaleDateString(intlLocale, { year: "numeric" }),
    full: date.toLocaleDateString(intlLocale, {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
  };
}

export function formatPrice(price: number, currency: string) {
  return `${price} ${currency}`;
}
