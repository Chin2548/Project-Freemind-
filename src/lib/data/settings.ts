import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import type { AdminSiteSettings, OpeningHoursEntry, SiteSettings } from "@/lib/types";
import { getLocale, pick, type Locale } from "@/lib/locale";
import { SAMPLE_SETTINGS } from "./sample-settings";

interface SettingsRow {
  id: string;
  bar_name: string;
  bar_name_th: string | null;
  tagline: string;
  tagline_th: string | null;
  phone: string;
  email: string;
  address: string;
  address_th: string | null;
  instagram_url: string;
  facebook_url: string;
  tiktok_url: string;
  google_maps_url: string;
  reservation_url: string;
  opening_hours: OpeningHoursEntry[];
  find_us_image_url: string;
  updated_at: string;
}

// Opening-hours entries are kept in their raw `{days, hours, daysTh, hoursTh}`
// shape here — NEVER locale-resolved — because `src/lib/business-hours.ts`
// parses `.days`/`.hours` (e.g. "MON — THU" / "07:30 — 21:00") to compute
// open/closed status and must always read the English text. Any component
// that displays opening hours as text (e.g. Footer, find-us page) is
// responsible for picking `pick(entry.days, entry.daysTh, locale)` itself at
// render time.
function mapOpeningHours(entries: OpeningHoursEntry[] | null | undefined): OpeningHoursEntry[] {
  return (entries ?? []).map((entry) => ({
    days: entry.days,
    hours: entry.hours,
    daysTh: entry.daysTh ?? "",
    hoursTh: entry.hoursTh ?? "",
  }));
}

function mapRow(row: SettingsRow, locale: Locale): SiteSettings {
  return {
    id: row.id,
    barName: pick(row.bar_name, row.bar_name_th, locale),
    tagline: pick(row.tagline, row.tagline_th, locale),
    phone: row.phone,
    email: row.email,
    address: pick(row.address, row.address_th, locale),
    instagramUrl: row.instagram_url,
    facebookUrl: row.facebook_url,
    tiktokUrl: row.tiktok_url,
    googleMapsUrl: row.google_maps_url,
    reservationUrl: row.reservation_url,
    openingHours: mapOpeningHours(row.opening_hours),
    findUsImageUrl: row.find_us_image_url || "/images/photos/bar-glasses-candle.jpg",
    updatedAt: row.updated_at,
  };
}

function mapRowAdmin(row: SettingsRow): AdminSiteSettings {
  return {
    id: row.id,
    barName: row.bar_name,
    barNameTh: row.bar_name_th ?? "",
    tagline: row.tagline,
    taglineTh: row.tagline_th ?? "",
    phone: row.phone,
    email: row.email,
    address: row.address,
    addressTh: row.address_th ?? "",
    instagramUrl: row.instagram_url,
    facebookUrl: row.facebook_url,
    tiktokUrl: row.tiktok_url,
    googleMapsUrl: row.google_maps_url,
    reservationUrl: row.reservation_url,
    openingHours: mapOpeningHours(row.opening_hours),
    findUsImageUrl: row.find_us_image_url || "/images/photos/bar-glasses-candle.jpg",
    updatedAt: row.updated_at,
  };
}

export async function getSiteSettings(locale?: Locale): Promise<SiteSettings> {
  const resolvedLocale = locale ?? (await getLocale());

  if (!isSupabaseConfigured) {
    return SAMPLE_SETTINGS;
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("site_settings")
      .select("*")
      .limit(1)
      .single();

    if (error) throw error;
    return mapRow(data as SettingsRow, resolvedLocale);
  } catch {
    return SAMPLE_SETTINGS;
  }
}

/** Admin-only: both languages at once, read with the caller's session. */
export async function getSiteSettingsAdmin(): Promise<AdminSiteSettings> {
  if (!isSupabaseConfigured) {
    return { ...SAMPLE_SETTINGS, barNameTh: "", taglineTh: "", addressTh: "" };
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("site_settings")
      .select("*")
      .limit(1)
      .single();

    if (error) throw error;
    return mapRowAdmin(data as SettingsRow);
  } catch {
    return { ...SAMPLE_SETTINGS, barNameTh: "", taglineTh: "", addressTh: "" };
  }
}
