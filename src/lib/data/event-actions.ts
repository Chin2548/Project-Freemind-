"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { deleteMediaByUrlIfUnused } from "@/lib/data/media-actions";

function buildPayload(formData: FormData) {
  return {
    title: String(formData.get("title") ?? ""),
    title_th: String(formData.get("title_th") ?? ""),
    date: String(formData.get("date") ?? ""),
    start_time: String(formData.get("start_time") ?? "20:00"),
    end_time: String(formData.get("end_time") ?? "23:00"),
    category: String(formData.get("category") ?? ""),
    description: String(formData.get("description") ?? ""),
    description_th: String(formData.get("description_th") ?? ""),
    image_url: String(formData.get("image_url") ?? ""),
    location: String(formData.get("location") ?? ""),
    location_th: String(formData.get("location_th") ?? ""),
    booking_url: String(formData.get("booking_url") ?? "#reserve"),
    featured: formData.get("featured") === "on",
    published: formData.get("published") === "on",
  };
}

function revalidatePublic() {
  revalidatePath("/");
  revalidatePath("/events");
  revalidatePath("/events/[id]", "page");
}

export async function createEvent(_prevState: { error: string | null }, formData: FormData) {
  const supabase = await createClient();
  const payload = buildPayload(formData);

  if (!payload.title.trim()) return { error: "ต้องใส่ชื่ออีเวนต์" };
  if (!payload.date) return { error: "ต้องใส่วันที่" };
  if (!payload.category) return { error: "ต้องใส่หมวดหมู่" };

  const { error } = await supabase.from("events").insert(payload);
  if (error) return { error: error.message };

  revalidatePublic();
  revalidatePath("/admin/events");
  redirect("/admin/events");
}

export async function updateEvent(
  id: string,
  _prevState: { error: string | null },
  formData: FormData
) {
  const supabase = await createClient();
  const payload = buildPayload(formData);

  if (!payload.title.trim()) return { error: "ต้องใส่ชื่ออีเวนต์" };
  if (!payload.date) return { error: "ต้องใส่วันที่" };
  if (!payload.category) return { error: "ต้องใส่หมวดหมู่" };

  const { error } = await supabase.from("events").update(payload).eq("id", id);
  if (error) return { error: error.message };

  revalidatePublic();
  revalidatePath("/admin/events");
  redirect("/admin/events");
}

export async function deleteEvent(id: string) {
  const supabase = await createClient();

  const { data: event } = await supabase
    .from("events")
    .select("image_url")
    .eq("id", id)
    .maybeSingle();

  await supabase.from("events").delete().eq("id", id);
  revalidatePublic();
  revalidatePath("/admin/events");

  if (event?.image_url) {
    await deleteMediaByUrlIfUnused(event.image_url);
  }
}
