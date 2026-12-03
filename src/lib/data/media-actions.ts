"use server";

import heicConvert from "heic-convert";
import sharp from "sharp";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured, SUPABASE_URL } from "@/lib/supabase/env";

const BUCKET = "media";
// Phone-camera photos routinely come in at 4-5MB / 4000px+ wide — way more
// than this site ever displays an image at — which was making every page
// that shows an admin-uploaded photo painfully slow to load.
const MAX_DIMENSION = 2400;
const JPEG_QUALITY = 82;

async function processImage(file: File): Promise<{ buffer: Buffer; contentType: string; extension: string }> {
  const inputBuffer = Buffer.from(await file.arrayBuffer());
  const isHeic =
    file.type === "image/heic" ||
    file.type === "image/heif" ||
    /\.hei[cf]$/i.test(file.name);

  // HEIC isn't decodable by most browsers at all, so it's converted to JPEG
  // up front rather than just resized.
  const sourceBuffer = isHeic
    ? Buffer.from(await heicConvert({ buffer: inputBuffer, format: "JPEG", quality: 0.9 }))
    : inputBuffer;

  const image = sharp(sourceBuffer).rotate(); // .rotate() with no args applies EXIF orientation, then strips it
  const metadata = await image.metadata();
  const isPng = !isHeic && metadata.format === "png";

  const resized = image.resize({
    width: MAX_DIMENSION,
    height: MAX_DIMENSION,
    fit: "inside",
    withoutEnlargement: true,
  });

  if (isPng) {
    return {
      buffer: await resized.png({ compressionLevel: 8 }).toBuffer(),
      contentType: "image/png",
      extension: "png",
    };
  }

  return {
    buffer: await resized.jpeg({ quality: JPEG_QUALITY, mozjpeg: true }).toBuffer(),
    contentType: "image/jpeg",
    extension: "jpg",
  };
}

export interface MediaFile {
  name: string;
  url: string;
  size: number;
  createdAt: string;
}

export async function listMedia(): Promise<MediaFile[]> {
  if (!isSupabaseConfigured) return [];
  const supabase = await createClient();
  const { data, error } = await supabase.storage.from(BUCKET).list("", {
    sortBy: { column: "created_at", order: "desc" },
  });

  if (error || !data) return [];

  return data
    .filter((file) => file.name !== ".emptyFolderPlaceholder")
    .map((file) => {
      const { data: publicUrl } = supabase.storage.from(BUCKET).getPublicUrl(file.name);
      return {
        name: file.name,
        url: publicUrl.publicUrl,
        size: file.metadata?.size ?? 0,
        createdAt: file.created_at ?? "",
      };
    });
}

export interface UploadMediaState {
  error: string | null;
  url?: string;
}

export async function uploadMedia(
  _prevState: UploadMediaState,
  formData: FormData
): Promise<UploadMediaState> {
  const supabase = await createClient();
  const file = formData.get("file") as File | null;

  if (!file || file.size === 0) return { error: "Choose a file to upload." };
  if (!file.type.startsWith("image/")) return { error: "Only image files can be uploaded." };

  let processed: Awaited<ReturnType<typeof processImage>>;
  try {
    processed = await processImage(file);
  } catch {
    return { error: "Couldn't read that image. Try a JPEG, PNG, or HEIC file." };
  }

  const baseName = file.name.replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9._-]/g, "-");
  const safeName = `${Date.now()}-${baseName}.${processed.extension}`;
  const { error } = await supabase.storage.from(BUCKET).upload(safeName, processed.buffer, {
    cacheControl: "3600",
    upsert: false,
    contentType: processed.contentType,
  });

  if (error) return { error: error.message };

  const { data: publicUrl } = supabase.storage.from(BUCKET).getPublicUrl(safeName);

  revalidatePath("/admin/media");
  return { error: null, url: publicUrl.publicUrl };
}

export async function deleteMedia(name: string) {
  const supabase = await createClient();
  await supabase.storage.from(BUCKET).remove([name]);
  revalidatePath("/admin/media");
}

/**
 * Deletes an uploaded photo from storage, but only if nothing else on the
 * site still points at it — the same uploaded URL can be reused across a
 * menu item, an event, a homepage section, a story section, or the Find Us
 * background, so deleting one piece of content must never silently break
 * a photo that something else still depends on.
 */
export async function deleteMediaByUrlIfUnused(url: string) {
  if (!url || !SUPABASE_URL) return;

  const prefix = `${SUPABASE_URL}/storage/v1/object/public/${BUCKET}/`;
  if (!url.startsWith(prefix)) return; // not one of our uploaded files
  const objectName = url.slice(prefix.length);

  const supabase = await createClient();

  const [menuItems, events, settings, homepage, story] = await Promise.all([
    supabase.from("menu_items").select("id", { count: "exact", head: true }).eq("image_url", url),
    supabase.from("events").select("id", { count: "exact", head: true }).eq("image_url", url),
    supabase
      .from("site_settings")
      .select("id", { count: "exact", head: true })
      .eq("find_us_image_url", url),
    supabase
      .from("homepage_content")
      .select(
        "hero_image_url, space_image_url, craft_image_url, night_image_url, findus_image_url, reserve_image_url"
      )
      .eq("id", "default")
      .maybeSingle(),
    supabase.from("story_content").select("sections").eq("id", "default").maybeSingle(),
  ]);

  const homepageUsesIt = Object.values(homepage.data ?? {}).includes(url);
  const storyUsesIt = JSON.stringify(story.data?.sections ?? []).includes(url);

  const stillUsed =
    (menuItems.count ?? 0) > 0 ||
    (events.count ?? 0) > 0 ||
    (settings.count ?? 0) > 0 ||
    homepageUsesIt ||
    storyUsesIt;

  if (stillUsed) return;

  await supabase.storage.from(BUCKET).remove([objectName]);
  revalidatePath("/admin/media");
}
