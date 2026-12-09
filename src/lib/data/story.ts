import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import type { AdminStoryContent, StoryContent, StorySectionContent } from "@/lib/types";
import { getLocale, pick, type Locale } from "@/lib/locale";
import { SAMPLE_STORY_CONTENT } from "./sample-story";

interface StoryContentRow {
  id: string;
  eyebrow: string;
  eyebrow_th: string | null;
  headline_line1: string;
  headline_line1_th: string | null;
  headline_line2: string;
  headline_line2_th: string | null;
  sections: StorySectionContent[];
  updated_at: string;
}

function mapRow(row: StoryContentRow, locale: Locale): StoryContent {
  return {
    id: row.id,
    eyebrow: pick(row.eyebrow, row.eyebrow_th, locale),
    headlineLine1: pick(row.headline_line1, row.headline_line1_th, locale),
    headlineLine2: pick(row.headline_line2, row.headline_line2_th, locale),
    sections: (row.sections ?? []).map((section) => ({
      label: pick(section.label, section.labelTh, locale),
      title: pick(section.title, section.titleTh, locale),
      body: pick(section.body, section.bodyTh, locale),
      image: section.image,
      reverse: section.reverse,
    })),
    updatedAt: row.updated_at,
  };
}

function mapRowAdmin(row: StoryContentRow): AdminStoryContent {
  return {
    id: row.id,
    eyebrow: row.eyebrow,
    eyebrowTh: row.eyebrow_th ?? "",
    headlineLine1: row.headline_line1,
    headlineLine1Th: row.headline_line1_th ?? "",
    headlineLine2: row.headline_line2,
    headlineLine2Th: row.headline_line2_th ?? "",
    sections: (row.sections ?? []).map((section) => ({
      label: section.label,
      labelTh: section.labelTh ?? "",
      title: section.title,
      titleTh: section.titleTh ?? "",
      body: section.body,
      bodyTh: section.bodyTh ?? "",
      image: section.image,
      reverse: section.reverse,
    })),
    updatedAt: row.updated_at,
  };
}

export async function getStoryContent(locale?: Locale): Promise<StoryContent> {
  const resolvedLocale = locale ?? (await getLocale());

  if (!isSupabaseConfigured) {
    return SAMPLE_STORY_CONTENT;
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("story_content")
      .select("*")
      .eq("id", "default")
      .single();

    if (error) throw error;
    return mapRow(data as StoryContentRow, resolvedLocale);
  } catch {
    return SAMPLE_STORY_CONTENT;
  }
}

/** Admin-only: both languages at once, read with the caller's session. */
export async function getStoryContentAdmin(): Promise<AdminStoryContent> {
  if (!isSupabaseConfigured) {
    return {
      ...SAMPLE_STORY_CONTENT,
      eyebrowTh: "",
      headlineLine1Th: "",
      headlineLine2Th: "",
      sections: SAMPLE_STORY_CONTENT.sections.map((section) => ({
        ...section,
        labelTh: "",
        titleTh: "",
        bodyTh: "",
      })),
    };
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("story_content")
      .select("*")
      .eq("id", "default")
      .single();

    if (error) throw error;
    return mapRowAdmin(data as StoryContentRow);
  } catch {
    return {
      ...SAMPLE_STORY_CONTENT,
      eyebrowTh: "",
      headlineLine1Th: "",
      headlineLine2Th: "",
      sections: SAMPLE_STORY_CONTENT.sections.map((section) => ({
        ...section,
        labelTh: "",
        titleTh: "",
        bodyTh: "",
      })),
    };
  }
}
