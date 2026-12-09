"use client";

import { useActionState } from "react";
import { FormField, inputClass } from "./FormField";
import { ImageUrlField } from "./ImageUrlField";
import { LanguageTabs } from "./LanguageTabs";
import type { AdminMenuItem, MenuCategoryDef } from "@/lib/types";

type FormAction = (
  prevState: { error: string | null },
  formData: FormData
) => Promise<{ error: string | null }>;

export function MenuItemForm({
  action,
  item,
  categories,
}: {
  action: FormAction;
  item?: AdminMenuItem;
  categories: MenuCategoryDef[];
}) {
  const [state, formAction, pending] = useActionState(action, { error: null });

  return (
    <form action={formAction} className="flex max-w-xl flex-col gap-6">
      <LanguageTabs
        en={
          <FormField label="ชื่อ (English)">
            <input name="name" defaultValue={item?.name} required className={inputClass} />
          </FormField>
        }
        th={
          <FormField label="ชื่อ (ไทย)">
            <input name="name_th" defaultValue={item?.nameTh} className={inputClass} />
          </FormField>
        }
      />

      <FormField
        label="หมวดหมู่"
        hint={
          categories.length === 0
            ? "ยังไม่มีหมวดหมู่ — ไปเพิ่มที่ เมนู → จัดการหมวดหมู่ ก่อน"
            : undefined
        }
      >
        <select name="category" defaultValue={item?.category ?? categories[0]?.id} className={inputClass}>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
      </FormField>

      <div className="flex gap-4">
        <FormField label="ราคา">
          <input
            type="number"
            step="0.01"
            name="price"
            defaultValue={item?.price}
            required
            className={inputClass}
          />
        </FormField>
        <div className="w-24 shrink-0">
          <FormField label="สกุลเงิน">
            <input name="currency" defaultValue={item?.currency ?? "฿"} className={inputClass} />
          </FormField>
        </div>
      </div>

      <ImageUrlField name="image_url" defaultValue={item?.imageUrl} />

      <LanguageTabs
        en={
          <FormField label="ส่วนผสม (English)" hint="คั่นด้วยจุลภาค เช่น Gin, Jasmine, Bitter Orange">
            <input
              name="ingredients"
              defaultValue={item?.ingredients.join(", ")}
              className={inputClass}
            />
          </FormField>
        }
        th={
          <FormField label="ส่วนผสม (ไทย)" hint="คั่นด้วยจุลภาค">
            <input
              name="ingredients_th"
              defaultValue={item?.ingredientsTh.join(", ")}
              className={inputClass}
            />
          </FormField>
        }
      />

      <LanguageTabs
        en={
          <FormField label="คำอธิบายสั้น (English)">
            <textarea
              name="description"
              defaultValue={item?.description}
              rows={2}
              className={inputClass}
            />
          </FormField>
        }
        th={
          <FormField label="คำอธิบายสั้น (ไทย)">
            <textarea
              name="description_th"
              defaultValue={item?.descriptionTh}
              rows={2}
              className={inputClass}
            />
          </FormField>
        }
      />

      <LanguageTabs
        en={
          <FormField label="เรื่องราว (English)">
            <textarea name="story" defaultValue={item?.story} rows={5} className={inputClass} />
          </FormField>
        }
        th={
          <FormField label="เรื่องราว (ไทย)">
            <textarea name="story_th" defaultValue={item?.storyTh} rows={5} className={inputClass} />
          </FormField>
        }
      />

      <LanguageTabs
        en={
          <FormField label="รสชาติ (English)" hint="คั่นด้วยจุลภาค เช่น Floral, Citrus, Dry">
            <input
              name="flavor_profile"
              defaultValue={item?.flavorProfile.join(", ")}
              className={inputClass}
            />
          </FormField>
        }
        th={
          <FormField label="รสชาติ (ไทย)" hint="คั่นด้วยจุลภาค">
            <input
              name="flavor_profile_th"
              defaultValue={item?.flavorProfileTh.join(", ")}
              className={inputClass}
            />
          </FormField>
        }
      />

      <LanguageTabs
        en={
          <FormField label="เหมาะกับโอกาส (English)">
            <input
              name="recommended_occasion"
              defaultValue={item?.recommendedOccasion}
              className={inputClass}
            />
          </FormField>
        }
        th={
          <FormField label="เหมาะกับโอกาส (ไทย)">
            <input
              name="recommended_occasion_th"
              defaultValue={item?.recommendedOccasionTh}
              className={inputClass}
            />
          </FormField>
        }
      />

      <div className="flex gap-8">
        <label className="flex items-center gap-2 font-sans text-xs uppercase tracking-[0.18em] text-taupe">
          <input
            type="checkbox"
            name="featured"
            defaultChecked={item?.featured}
            className="accent-brass"
          />
          แนะนำ
        </label>
        <label className="flex items-center gap-2 font-sans text-xs uppercase tracking-[0.18em] text-taupe">
          <input
            type="checkbox"
            name="available"
            defaultChecked={item?.available ?? true}
            className="accent-brass"
          />
          พร้อมขาย
        </label>
      </div>

      {state.error && <p className="font-sans text-xs text-[#a5433a]">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="mt-2 w-fit border border-brass/60 px-6 py-3 font-sans text-xs uppercase tracking-[0.24em] text-ivory transition-colors hover:bg-brass/10 disabled:opacity-50"
      >
        {pending ? "กำลังบันทึก…" : "บันทึก"}
      </button>
    </form>
  );
}
