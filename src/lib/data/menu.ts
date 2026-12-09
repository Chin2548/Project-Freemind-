import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import type { AdminMenuItem, MenuItem } from "@/lib/types";
import { getLocale, pick, pickArray, type Locale } from "@/lib/locale";
import { SAMPLE_MENU_ITEMS } from "./sample-menu";

interface MenuItemRow {
  id: string;
  name: string;
  name_th: string | null;
  category: string;
  price: number;
  currency: string;
  image_url: string;
  ingredients: string[];
  ingredients_th: string[] | null;
  description: string;
  description_th: string | null;
  story: string;
  story_th: string | null;
  flavor_profile: string[];
  flavor_profile_th: string[] | null;
  recommended_occasion: string;
  recommended_occasion_th: string | null;
  featured: boolean;
  available: boolean;
  created_at: string;
  updated_at: string;
}

function mapRow(row: MenuItemRow, locale: Locale): MenuItem {
  return {
    id: row.id,
    name: pick(row.name, row.name_th, locale),
    category: row.category as MenuItem["category"],
    price: row.price,
    currency: row.currency,
    imageUrl: row.image_url,
    ingredients: pickArray(row.ingredients ?? [], row.ingredients_th, locale),
    description: pick(row.description, row.description_th, locale),
    story: pick(row.story, row.story_th, locale),
    flavorProfile: pickArray(row.flavor_profile ?? [], row.flavor_profile_th, locale),
    recommendedOccasion: pick(row.recommended_occasion, row.recommended_occasion_th, locale),
    featured: row.featured,
    available: row.available,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapRowAdmin(row: MenuItemRow): AdminMenuItem {
  return {
    id: row.id,
    name: row.name,
    nameTh: row.name_th ?? "",
    category: row.category as MenuItem["category"],
    price: row.price,
    currency: row.currency,
    imageUrl: row.image_url,
    ingredients: row.ingredients ?? [],
    ingredientsTh: row.ingredients_th ?? [],
    description: row.description,
    descriptionTh: row.description_th ?? "",
    story: row.story,
    storyTh: row.story_th ?? "",
    flavorProfile: row.flavor_profile ?? [],
    flavorProfileTh: row.flavor_profile_th ?? [],
    recommendedOccasion: row.recommended_occasion,
    recommendedOccasionTh: row.recommended_occasion_th ?? "",
    featured: row.featured,
    available: row.available,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function getMenuItems(locale?: Locale): Promise<MenuItem[]> {
  const resolvedLocale = locale ?? (await getLocale());

  if (!isSupabaseConfigured) {
    return SAMPLE_MENU_ITEMS;
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("menu_items")
      .select("*")
      .eq("available", true)
      .order("category", { ascending: true })
      .order("name", { ascending: true });

    if (error) throw error;
    return (data as MenuItemRow[]).map((row) => mapRow(row, resolvedLocale));
  } catch {
    return SAMPLE_MENU_ITEMS;
  }
}

export async function getFeaturedMenuItems(locale?: Locale): Promise<MenuItem[]> {
  const items = await getMenuItems(locale);
  return items.filter((item) => item.featured);
}

export async function getMenuItemById(id: string, locale?: Locale): Promise<MenuItem | null> {
  const items = await getMenuItems(locale);
  return items.find((item) => item.id === id) ?? null;
}

/** Admin-only: every item regardless of availability, both languages, read with the caller's session. */
export async function getAllMenuItemsAdmin(): Promise<AdminMenuItem[]> {
  if (!isSupabaseConfigured) return [];
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("menu_items")
    .select("*")
    .order("category", { ascending: true })
    .order("name", { ascending: true });

  if (error) {
    console.error("getAllMenuItemsAdmin error:", error);
    return [];
  }
  if (!data) return [];
  return (data as MenuItemRow[]).map(mapRowAdmin);
}

export async function getMenuItemByIdAdmin(id: string): Promise<AdminMenuItem | null> {
  if (!isSupabaseConfigured) return null;
  const supabase = await createClient();
  const { data, error } = await supabase.from("menu_items").select("*").eq("id", id).single();
  if (error || !data) return null;
  return mapRowAdmin(data as MenuItemRow);
}
