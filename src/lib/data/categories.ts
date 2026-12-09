import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import type { AdminMenuCategoryDef, MenuCategoryDef } from "@/lib/types";
import { getLocale, pick, type Locale } from "@/lib/locale";
import { SAMPLE_MENU_CATEGORIES } from "./sample-categories";

interface MenuCategoryRow {
  id: string;
  label: string;
  label_th: string | null;
  sort_order: number;
}

function mapRow(row: MenuCategoryRow, locale: Locale): MenuCategoryDef {
  return { id: row.id, label: pick(row.label, row.label_th, locale), sortOrder: row.sort_order };
}

function mapRowAdmin(row: MenuCategoryRow): AdminMenuCategoryDef {
  return { id: row.id, label: row.label, labelTh: row.label_th ?? "", sortOrder: row.sort_order };
}

export async function getMenuCategories(locale?: Locale): Promise<MenuCategoryDef[]> {
  const resolvedLocale = locale ?? (await getLocale());

  if (!isSupabaseConfigured) {
    return SAMPLE_MENU_CATEGORIES;
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("menu_categories")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error) throw error;
    if (!data || data.length === 0) return SAMPLE_MENU_CATEGORIES;
    return (data as MenuCategoryRow[]).map((row) => mapRow(row, resolvedLocale));
  } catch {
    return SAMPLE_MENU_CATEGORIES;
  }
}

/** Admin-only: both languages at once, for editing. */
export async function getMenuCategoriesAdmin(): Promise<AdminMenuCategoryDef[]> {
  if (!isSupabaseConfigured) {
    return SAMPLE_MENU_CATEGORIES.map((c) => ({ ...c, labelTh: "" }));
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("menu_categories")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error || !data) return [];
  return (data as MenuCategoryRow[]).map(mapRowAdmin);
}
