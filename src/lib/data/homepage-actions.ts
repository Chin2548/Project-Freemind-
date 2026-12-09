"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function updateHomepageContent(
  _prevState: { error: string | null; success?: boolean },
  formData: FormData
) {
  const supabase = await createClient();

  const payload = {
    hero_label: String(formData.get("hero_label") ?? ""),
    hero_label_th: String(formData.get("hero_label_th") ?? ""),
    hero_headline: String(formData.get("hero_headline") ?? ""),
    hero_headline_th: String(formData.get("hero_headline_th") ?? ""),
    hero_subtext: String(formData.get("hero_subtext") ?? ""),
    hero_subtext_th: String(formData.get("hero_subtext_th") ?? ""),
    hero_image_url: String(formData.get("hero_image_url") ?? ""),
    space_label: String(formData.get("space_label") ?? ""),
    space_label_th: String(formData.get("space_label_th") ?? ""),
    space_headline: String(formData.get("space_headline") ?? ""),
    space_headline_th: String(formData.get("space_headline_th") ?? ""),
    space_body: String(formData.get("space_body") ?? ""),
    space_body_th: String(formData.get("space_body_th") ?? ""),
    space_image_url: String(formData.get("space_image_url") ?? ""),
    philosophy_headline: String(formData.get("philosophy_headline") ?? ""),
    philosophy_headline_th: String(formData.get("philosophy_headline_th") ?? ""),
    philosophy_subtext: String(formData.get("philosophy_subtext") ?? ""),
    philosophy_subtext_th: String(formData.get("philosophy_subtext_th") ?? ""),
    craft_label: String(formData.get("craft_label") ?? ""),
    craft_label_th: String(formData.get("craft_label_th") ?? ""),
    craft_headline: String(formData.get("craft_headline") ?? ""),
    craft_headline_th: String(formData.get("craft_headline_th") ?? ""),
    craft_body: String(formData.get("craft_body") ?? ""),
    craft_body_th: String(formData.get("craft_body_th") ?? ""),
    craft_image_url: String(formData.get("craft_image_url") ?? ""),
    menu_section_label: String(formData.get("menu_section_label") ?? ""),
    menu_section_label_th: String(formData.get("menu_section_label_th") ?? ""),
    menu_section_headline: String(formData.get("menu_section_headline") ?? ""),
    menu_section_headline_th: String(formData.get("menu_section_headline_th") ?? ""),
    events_section_label: String(formData.get("events_section_label") ?? ""),
    events_section_label_th: String(formData.get("events_section_label_th") ?? ""),
    events_section_headline: String(formData.get("events_section_headline") ?? ""),
    events_section_headline_th: String(formData.get("events_section_headline_th") ?? ""),
    night_headline: String(formData.get("night_headline") ?? ""),
    night_headline_th: String(formData.get("night_headline_th") ?? ""),
    night_image_url: String(formData.get("night_image_url") ?? ""),
    findus_label: String(formData.get("findus_label") ?? ""),
    findus_label_th: String(formData.get("findus_label_th") ?? ""),
    findus_headline: String(formData.get("findus_headline") ?? ""),
    findus_headline_th: String(formData.get("findus_headline_th") ?? ""),
    findus_image_url: String(formData.get("findus_image_url") ?? ""),
    reserve_headline: String(formData.get("reserve_headline") ?? ""),
    reserve_headline_th: String(formData.get("reserve_headline_th") ?? ""),
    reserve_image_url: String(formData.get("reserve_image_url") ?? ""),
  };

  const { error } = await supabase
    .from("homepage_content")
    .update(payload)
    .eq("id", "default");

  if (error) return { error: error.message };

  revalidatePath("/");
  revalidatePath("/admin/homepage");
  return { error: null, success: true };
}
