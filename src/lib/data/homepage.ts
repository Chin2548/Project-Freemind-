import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import type { AdminHomepageContent, HomepageContent } from "@/lib/types";
import { getLocale, pick, type Locale } from "@/lib/locale";
import { SAMPLE_HOMEPAGE_CONTENT } from "./sample-homepage";

interface HomepageContentRow {
  id: string;
  hero_label: string;
  hero_label_th: string | null;
  hero_headline: string;
  hero_headline_th: string | null;
  hero_subtext: string;
  hero_subtext_th: string | null;
  hero_image_url: string;
  space_label: string;
  space_label_th: string | null;
  space_headline: string;
  space_headline_th: string | null;
  space_body: string;
  space_body_th: string | null;
  space_image_url: string;
  philosophy_headline: string;
  philosophy_headline_th: string | null;
  philosophy_subtext: string;
  philosophy_subtext_th: string | null;
  craft_label: string;
  craft_label_th: string | null;
  craft_headline: string;
  craft_headline_th: string | null;
  craft_body: string;
  craft_body_th: string | null;
  craft_image_url: string;
  menu_section_label: string;
  menu_section_label_th: string | null;
  menu_section_headline: string;
  menu_section_headline_th: string | null;
  events_section_label: string;
  events_section_label_th: string | null;
  events_section_headline: string;
  events_section_headline_th: string | null;
  night_headline: string;
  night_headline_th: string | null;
  night_image_url: string;
  findus_label: string;
  findus_label_th: string | null;
  findus_headline: string;
  findus_headline_th: string | null;
  findus_image_url: string;
  reserve_headline: string;
  reserve_headline_th: string | null;
  reserve_image_url: string;
  updated_at: string;
}

function mapRow(row: HomepageContentRow, locale: Locale): HomepageContent {
  return {
    id: row.id,
    heroLabel: pick(row.hero_label, row.hero_label_th, locale),
    heroHeadline: pick(row.hero_headline, row.hero_headline_th, locale),
    heroSubtext: pick(row.hero_subtext, row.hero_subtext_th, locale),
    heroImageUrl: row.hero_image_url,
    spaceLabel: pick(row.space_label, row.space_label_th, locale),
    spaceHeadline: pick(row.space_headline, row.space_headline_th, locale),
    spaceBody: pick(row.space_body, row.space_body_th, locale),
    spaceImageUrl: row.space_image_url,
    philosophyHeadline: pick(row.philosophy_headline, row.philosophy_headline_th, locale),
    philosophySubtext: pick(row.philosophy_subtext, row.philosophy_subtext_th, locale),
    craftLabel: pick(row.craft_label, row.craft_label_th, locale),
    craftHeadline: pick(row.craft_headline, row.craft_headline_th, locale),
    craftBody: pick(row.craft_body, row.craft_body_th, locale),
    craftImageUrl: row.craft_image_url,
    menuSectionLabel: pick(row.menu_section_label, row.menu_section_label_th, locale),
    menuSectionHeadline: pick(row.menu_section_headline, row.menu_section_headline_th, locale),
    eventsSectionLabel: pick(row.events_section_label, row.events_section_label_th, locale),
    eventsSectionHeadline: pick(
      row.events_section_headline,
      row.events_section_headline_th,
      locale
    ),
    nightHeadline: pick(row.night_headline, row.night_headline_th, locale),
    nightImageUrl: row.night_image_url,
    findusLabel: pick(row.findus_label, row.findus_label_th, locale),
    findusHeadline: pick(row.findus_headline, row.findus_headline_th, locale),
    findusImageUrl: row.findus_image_url,
    reserveHeadline: pick(row.reserve_headline, row.reserve_headline_th, locale),
    reserveImageUrl: row.reserve_image_url,
    updatedAt: row.updated_at,
  };
}

function mapRowAdmin(row: HomepageContentRow): AdminHomepageContent {
  return {
    id: row.id,
    heroLabel: row.hero_label,
    heroLabelTh: row.hero_label_th ?? "",
    heroHeadline: row.hero_headline,
    heroHeadlineTh: row.hero_headline_th ?? "",
    heroSubtext: row.hero_subtext,
    heroSubtextTh: row.hero_subtext_th ?? "",
    heroImageUrl: row.hero_image_url,
    spaceLabel: row.space_label,
    spaceLabelTh: row.space_label_th ?? "",
    spaceHeadline: row.space_headline,
    spaceHeadlineTh: row.space_headline_th ?? "",
    spaceBody: row.space_body,
    spaceBodyTh: row.space_body_th ?? "",
    spaceImageUrl: row.space_image_url,
    philosophyHeadline: row.philosophy_headline,
    philosophyHeadlineTh: row.philosophy_headline_th ?? "",
    philosophySubtext: row.philosophy_subtext,
    philosophySubtextTh: row.philosophy_subtext_th ?? "",
    craftLabel: row.craft_label,
    craftLabelTh: row.craft_label_th ?? "",
    craftHeadline: row.craft_headline,
    craftHeadlineTh: row.craft_headline_th ?? "",
    craftBody: row.craft_body,
    craftBodyTh: row.craft_body_th ?? "",
    craftImageUrl: row.craft_image_url,
    menuSectionLabel: row.menu_section_label,
    menuSectionLabelTh: row.menu_section_label_th ?? "",
    menuSectionHeadline: row.menu_section_headline,
    menuSectionHeadlineTh: row.menu_section_headline_th ?? "",
    eventsSectionLabel: row.events_section_label,
    eventsSectionLabelTh: row.events_section_label_th ?? "",
    eventsSectionHeadline: row.events_section_headline,
    eventsSectionHeadlineTh: row.events_section_headline_th ?? "",
    nightHeadline: row.night_headline,
    nightHeadlineTh: row.night_headline_th ?? "",
    nightImageUrl: row.night_image_url,
    findusLabel: row.findus_label,
    findusLabelTh: row.findus_label_th ?? "",
    findusHeadline: row.findus_headline,
    findusHeadlineTh: row.findus_headline_th ?? "",
    findusImageUrl: row.findus_image_url,
    reserveHeadline: row.reserve_headline,
    reserveHeadlineTh: row.reserve_headline_th ?? "",
    reserveImageUrl: row.reserve_image_url,
    updatedAt: row.updated_at,
  };
}

export async function getHomepageContent(locale?: Locale): Promise<HomepageContent> {
  const resolvedLocale = locale ?? (await getLocale());

  if (!isSupabaseConfigured) {
    return SAMPLE_HOMEPAGE_CONTENT;
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("homepage_content")
      .select("*")
      .eq("id", "default")
      .single();

    if (error) throw error;
    return mapRow(data as HomepageContentRow, resolvedLocale);
  } catch {
    return SAMPLE_HOMEPAGE_CONTENT;
  }
}

/** Admin-only: both languages at once, read with the caller's session. */
export async function getHomepageContentAdmin(): Promise<AdminHomepageContent> {
  if (!isSupabaseConfigured) {
    return { ...SAMPLE_HOMEPAGE_CONTENT, ...SAMPLE_HOMEPAGE_CONTENT_TH_FALLBACK };
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("homepage_content")
      .select("*")
      .eq("id", "default")
      .single();

    if (error) throw error;
    return mapRowAdmin(data as HomepageContentRow);
  } catch {
    return { ...SAMPLE_HOMEPAGE_CONTENT, ...SAMPLE_HOMEPAGE_CONTENT_TH_FALLBACK };
  }
}

const SAMPLE_HOMEPAGE_CONTENT_TH_FALLBACK = {
  heroLabelTh: "",
  heroHeadlineTh: "",
  heroSubtextTh: "",
  spaceLabelTh: "",
  spaceHeadlineTh: "",
  spaceBodyTh: "",
  philosophyHeadlineTh: "",
  philosophySubtextTh: "",
  craftLabelTh: "",
  craftHeadlineTh: "",
  craftBodyTh: "",
  menuSectionLabelTh: "",
  menuSectionHeadlineTh: "",
  eventsSectionLabelTh: "",
  eventsSectionHeadlineTh: "",
  nightHeadlineTh: "",
  findusLabelTh: "",
  findusHeadlineTh: "",
  reserveHeadlineTh: "",
};
