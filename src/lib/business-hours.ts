import type { OpeningHoursEntry } from "@/lib/types";

export interface BusinessHours {
  open: string; // 24h "HH:MM"
  close: string; // 24h "HH:MM"
}

// Used only when no opening-hours entry matches the date, or an entry can't
// be parsed (e.g. an admin enters an unrecognized format, or hours that
// cross midnight, which isn't supported by the same-day reservation checks).
const FALLBACK_WEEKDAY: BusinessHours = { open: "07:30", close: "21:00" };
const FALLBACK_WEEKEND: BusinessHours = { open: "07:30", close: "23:00" };

const DAY_NAMES = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

function dayOfWeek(dateISO: string): number {
  const [y, m, d] = dateISO.split("-").map(Number);
  return new Date(y, m - 1, d).getDay(); // 0 = Sun ... 6 = Sat
}

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function parseDayRange(days: string): number[] | null {
  const parts = days.toUpperCase().split(/[—–-]/).map((s) => s.trim());
  if (parts.length !== 2) return null;
  const start = DAY_NAMES.findIndex((d) => parts[0].startsWith(d));
  const end = DAY_NAMES.findIndex((d) => parts[1].startsWith(d));
  if (start === -1 || end === -1) return null;
  const result: number[] = [];
  for (let i = start; ; i = (i + 1) % 7) {
    result.push(i);
    if (i === end) break;
  }
  return result;
}

function parseHoursRange(hours: string): BusinessHours | null {
  const [open, close] = hours.split(/[—–-]/).map((s) => s.trim());
  if (!open || !close) return null;
  if (!/^\d{1,2}:\d{2}$/.test(open) || !/^\d{1,2}:\d{2}$/.test(close)) return null;
  if (toMinutes(close) <= toMinutes(open)) return null; // crosses midnight — unsupported
  return { open, close };
}

// Opening hours are admin-editable free text (e.g. days "SUN — THU", hours
// "07:30 — 21:00"), so this looks up the entry covering the given date and
// falls back to a hardcoded default if nothing matches or parsing fails.
export function getBusinessHours(dateISO: string, openingHours?: OpeningHoursEntry[]): BusinessHours {
  const day = dayOfWeek(dateISO);
  for (const entry of openingHours ?? []) {
    const days = parseDayRange(entry.days);
    const hours = parseHoursRange(entry.hours);
    if (days && hours && days.includes(day)) return hours;
  }
  return day === 5 || day === 6 ? FALLBACK_WEEKEND : FALLBACK_WEEKDAY;
}

// `new Date().toISOString()` gives the UTC calendar date, which is still
// "yesterday" for up to 7 hours after local midnight in Bangkok (UTC+7).
export function todayInBangkok(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Bangkok" }).format(new Date());
}
