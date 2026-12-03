import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import type { EventCategoryDef } from "@/lib/types";
import { SAMPLE_EVENT_CATEGORIES } from "./sample-event-categories";

interface EventCategoryRow {
  id: string;
  label: string;
  sort_order: number;
}

function mapRow(row: EventCategoryRow): EventCategoryDef {
  return { id: row.id, label: row.label, sortOrder: row.sort_order };
}

export async function getEventCategories(): Promise<EventCategoryDef[]> {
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
    return (data as EventCategoryRow[]).map(mapRow);
  } catch {
    return SAMPLE_EVENT_CATEGORIES;
  }
}
