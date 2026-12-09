"use client";

import { useActionState } from "react";
import { FormField, inputClass } from "./FormField";
import { ImageUrlField } from "./ImageUrlField";
import { LanguageTabs } from "./LanguageTabs";
import type { AdminBarEvent, EventCategoryDef } from "@/lib/types";

type FormAction = (
  prevState: { error: string | null },
  formData: FormData
) => Promise<{ error: string | null }>;

export function EventForm({
  action,
  event,
  categories,
}: {
  action: FormAction;
  event?: AdminBarEvent;
  categories: EventCategoryDef[];
}) {
  const [state, formAction, pending] = useActionState(action, { error: null });

  return (
    <form action={formAction} className="flex max-w-xl flex-col gap-6">
      <LanguageTabs
        en={
          <FormField label="ชื่ออีเวนต์ (English)">
            <input name="title" defaultValue={event?.title} required className={inputClass} />
          </FormField>
        }
        th={
          <FormField label="ชื่ออีเวนต์ (ไทย)">
            <input name="title_th" defaultValue={event?.titleTh} className={inputClass} />
          </FormField>
        }
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        <FormField label="วันที่">
          <input
            type="date"
            name="date"
            defaultValue={event?.date}
            required
            className={inputClass}
          />
        </FormField>
        <FormField label="เวลาเริ่ม">
          <input
            type="time"
            name="start_time"
            defaultValue={event?.startTime ?? "20:00"}
            className={inputClass}
          />
        </FormField>
        <FormField label="เวลาสิ้นสุด">
          <input
            type="time"
            name="end_time"
            defaultValue={event?.endTime ?? "23:00"}
            className={inputClass}
          />
        </FormField>
      </div>

      <FormField
        label="หมวดหมู่"
        hint={
          categories.length === 0
            ? "ยังไม่มีหมวดหมู่ — ไปเพิ่มที่ อีเวนต์ → จัดการหมวดหมู่ ก่อน"
            : undefined
        }
      >
        <select
          name="category"
          defaultValue={event?.category ?? categories[0]?.id}
          disabled={categories.length === 0}
          className={inputClass}
        >
          {categories.length === 0 && <option value="">—</option>}
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
      </FormField>

      <LanguageTabs
        en={
          <FormField label="คำอธิบาย (English)">
            <textarea
              name="description"
              defaultValue={event?.description}
              rows={3}
              className={inputClass}
            />
          </FormField>
        }
        th={
          <FormField label="คำอธิบาย (ไทย)">
            <textarea
              name="description_th"
              defaultValue={event?.descriptionTh}
              rows={3}
              className={inputClass}
            />
          </FormField>
        }
      />

      <ImageUrlField name="image_url" defaultValue={event?.imageUrl} />

      <LanguageTabs
        en={
          <FormField label="สถานที่ (English)">
            <input
              name="location"
              defaultValue={event?.location ?? "FREEMIND BKK"}
              className={inputClass}
            />
          </FormField>
        }
        th={
          <FormField label="สถานที่ (ไทย)">
            <input
              name="location_th"
              defaultValue={event?.locationTh}
              className={inputClass}
            />
          </FormField>
        }
      />

      <FormField label="ลิงก์จอง" hint="เว้นไว้เป็น #reserve เพื่อใช้ลิงก์จองของเว็บไซต์">
        <input
          name="booking_url"
          defaultValue={event?.bookingUrl ?? "#reserve"}
          className={inputClass}
        />
      </FormField>

      <div className="flex gap-8">
        <label className="flex items-center gap-2 font-sans text-xs uppercase tracking-[0.18em] text-taupe">
          <input
            type="checkbox"
            name="featured"
            defaultChecked={event?.featured}
            className="accent-brass"
          />
          แนะนำ
        </label>
        <label className="flex items-center gap-2 font-sans text-xs uppercase tracking-[0.18em] text-taupe">
          <input
            type="checkbox"
            name="published"
            defaultChecked={event?.published ?? true}
            className="accent-brass"
          />
          เผยแพร่
        </label>
      </div>

      {state.error && <p className="font-sans text-xs text-[#a5433a]">{state.error}</p>}

      <button
        type="submit"
        disabled={pending || categories.length === 0}
        className="mt-2 w-fit border border-brass/60 px-6 py-3 font-sans text-xs uppercase tracking-[0.24em] text-ivory transition-colors hover:bg-brass/10 disabled:opacity-50"
      >
        {pending ? "กำลังบันทึก…" : "บันทึก"}
      </button>
    </form>
  );
}
