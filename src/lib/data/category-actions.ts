"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

function slugify(label: string) {
  return label
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function revalidatePublic() {
  revalidatePath("/");
  revalidatePath("/menu");
  revalidatePath("/admin/menu");
  revalidatePath("/admin/categories");
}

interface CreateCategoryState {
  error: string | null;
  category?: { id: string; label: string; labelTh: string; sortOrder: number };
}

export async function createCategory(
  _prevState: CreateCategoryState,
  formData: FormData
): Promise<CreateCategoryState> {
  const label = String(formData.get("label") ?? "").trim();
  const labelTh = String(formData.get("label_th") ?? "").trim();
  if (!label) return { error: "ต้องใส่ชื่อหมวดหมู่" };

  const supabase = await createClient();

  const slug = slugify(label);
  if (!slug) return { error: "ชื่อนี้ไม่สามารถใช้สร้างหมวดหมู่ได้" };

  const { count } = await supabase
    .from("menu_categories")
    .select("id", { count: "exact", head: true });

  const sortOrder = count ?? 0;
  const { error } = await supabase.from("menu_categories").insert({
    id: slug,
    label,
    label_th: labelTh,
    sort_order: sortOrder,
  });

  if (error) {
    if (error.code === "23505") {
      return { error: "มีหมวดหมู่ที่ใช้ชื่อคล้ายกันนี้อยู่แล้ว" };
    }
    return { error: error.message };
  }

  revalidatePublic();
  return { error: null, category: { id: slug, label, labelTh, sortOrder } };
}

export async function renameCategory(
  id: string,
  fields: { label: string; labelTh: string }
) {
  if (!fields.label.trim()) return;
  const supabase = await createClient();
  await supabase
    .from("menu_categories")
    .update({ label: fields.label.trim(), label_th: fields.labelTh.trim() })
    .eq("id", id);
  revalidatePublic();
}

export async function deleteCategory(
  id: string
): Promise<{ error: string | null }> {
  const supabase = await createClient();

  const { count } = await supabase
    .from("menu_items")
    .select("id", { count: "exact", head: true })
    .eq("category", id);

  if (count && count > 0) {
    return {
      error: `มีเมนู ${count} รายการที่ยังใช้หมวดหมู่นี้อยู่ กรุณาย้ายหรือลบรายการเหล่านั้นก่อน`,
    };
  }

  const { error } = await supabase.from("menu_categories").delete().eq("id", id);
  if (error) return { error: error.message };

  revalidatePublic();
  return { error: null };
}

export async function reorderCategories(orderedIds: string[]) {
  const supabase = await createClient();
  await Promise.all(
    orderedIds.map((id, index) =>
      supabase.from("menu_categories").update({ sort_order: index }).eq("id", id)
    )
  );
  revalidatePublic();
}
