import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import type { AdminBarEvent, BarEvent } from "@/lib/types";
import { getLocale, pick, type Locale } from "@/lib/locale";
import { SAMPLE_EVENTS } from "./sample-events";

interface EventRow {
  id: string;
  title: string;
  title_th: string | null;
  date: string;
  start_time: string;
  end_time: string;
  category: string;
  description: string;
  description_th: string | null;
  image_url: string;
  location: string;
  location_th: string | null;
  booking_url: string;
  featured: boolean;
  published: boolean;
  created_at: string;
  updated_at: string;
}

// Postgres `time` columns come back as "HH:MM:SS" — trimmed to "HH:MM" to
// match the BarEvent contract and keep seconds off the page everywhere.
function toHHMM(time: string) {
  return time.slice(0, 5);
}

function mapRow(row: EventRow, locale: Locale): BarEvent {
  return {
    id: row.id,
    title: pick(row.title, row.title_th, locale),
    date: row.date,
    startTime: toHHMM(row.start_time),
    endTime: toHHMM(row.end_time),
    category: row.category as BarEvent["category"],
    description: pick(row.description, row.description_th, locale),
    imageUrl: row.image_url,
    location: pick(row.location, row.location_th, locale),
    bookingUrl: row.booking_url,
    featured: row.featured,
    published: row.published,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapRowAdmin(row: EventRow): AdminBarEvent {
  return {
    id: row.id,
    title: row.title,
    titleTh: row.title_th ?? "",
    date: row.date,
    startTime: toHHMM(row.start_time),
    endTime: toHHMM(row.end_time),
    category: row.category as BarEvent["category"],
    description: row.description,
    descriptionTh: row.description_th ?? "",
    imageUrl: row.image_url,
    location: row.location,
    locationTh: row.location_th ?? "",
    bookingUrl: row.booking_url,
    featured: row.featured,
    published: row.published,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function getEvents(locale?: Locale): Promise<BarEvent[]> {
  const resolvedLocale = locale ?? (await getLocale());

  if (!isSupabaseConfigured) {
    return [...SAMPLE_EVENTS].sort((a, b) => a.date.localeCompare(b.date));
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .eq("published", true)
      .order("date", { ascending: true });

    if (error) throw error;
    return (data as EventRow[]).map((row) => mapRow(row, resolvedLocale));
  } catch {
    return [...SAMPLE_EVENTS].sort((a, b) => a.date.localeCompare(b.date));
  }
}

export async function getUpcomingEvents(limit?: number, locale?: Locale): Promise<BarEvent[]> {
  const events = await getEvents(locale);
  const todayStr = new Date().toISOString().slice(0, 10);
  const upcoming = events.filter((event) => event.date >= todayStr);
  return typeof limit === "number" ? upcoming.slice(0, limit) : upcoming;
}

export async function getEventById(id: string, locale?: Locale): Promise<BarEvent | null> {
  const events = await getEvents(locale);
  return events.find((event) => event.id === id) ?? null;
}

/** Admin-only: every event regardless of published state, both languages, read with the caller's session. */
export async function getAllEventsAdmin(): Promise<AdminBarEvent[]> {
  if (!isSupabaseConfigured) return [];
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("events")
    .select("*")
    .order("date", { ascending: true });

  if (error) {
    console.error("getAllEventsAdmin error:", error);
    return [];
  }
  if (!data) return [];
  return (data as EventRow[]).map(mapRowAdmin);
}

export async function getEventByIdAdmin(id: string): Promise<AdminBarEvent | null> {
  if (!isSupabaseConfigured) return null;
  const supabase = await createClient();
  const { data, error } = await supabase.from("events").select("*").eq("id", id).single();
  if (error || !data) return null;
  return mapRowAdmin(data as EventRow);
}
