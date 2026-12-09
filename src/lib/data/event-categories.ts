import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import type { AdminEventCategoryDef, EventCategoryDef } from "@/lib/types";
import { getLocale, pick, type Locale } from "@/lib/locale";
import { SAMPLE_EVENT_CATEGORIES } from "./sample-event-categories";

interface EventCategoryRow {
  id: string;
  label: string;
  label_th: string | null;
  sort_order: number;
}

function mapRow(row: EventCategoryRow, locale: Locale): EventCategoryDef {
  return { id: row.id, label: pick(row.label, row.label_th, locale), sortOrder: row.sort_order };
}

function mapRowAdmin(row: EventCategoryRow): AdminEventCategoryDef {
  return { id: row.id, label: row.label, labelTh: row.label_th ?? "", sortOrder: row.sort_order };
}

export async function getEventCategories(locale?: Locale): Promise<EventCategoryDef[]> {
  const resolvedLocale = locale ?? (await getLocale());

  if (!isSupabaseConfigured) {
    return SAMPLE_EVENT_CATEGORIES;
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("event_categories")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error) throw error;
    if (!data || data.length === 0) return SAMPLE_EVENT_CATEGORIES;
    return (data as EventCategoryRow[]).map((row) => mapRow(row, resolvedLocale));
  } catch {
    return SAMPLE_EVENT_CATEGORIES;
  }
}

/** Admin-only: both languages at once, for editing. */
export async function getEventCategoriesAdmin(): Promise<AdminEventCategoryDef[]> {
  if (!isSupabaseConfigured) {
    return SAMPLE_EVENT_CATEGORIES.map((c) => ({ ...c, labelTh: "" }));
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("event_categories")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error || !data) return [];
  return (data as EventCategoryRow[]).map(mapRowAdmin);
}
