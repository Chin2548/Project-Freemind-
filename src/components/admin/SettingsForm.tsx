"use client";

import { useActionState, useState } from "react";
import { FormField, inputClass } from "./FormField";
import { ImageUrlField } from "./ImageUrlField";
import { LanguageTabs } from "./LanguageTabs";
import { updateSiteSettings } from "@/lib/data/settings-actions";
import type { AdminSiteSettings } from "@/lib/types";

export function SettingsForm({ settings }: { settings: AdminSiteSettings }) {
  const [state, formAction, pending] = useActionState(updateSiteSettings, {
    error: null,
    success: false,
  });
  const [hours, setHours] = useState(
    settings.openingHours.length
      ? settings.openingHours
      : [{ days: "MON — THU", hours: "18:00 — 00:00", daysTh: "", hoursTh: "" }]
  );

  return (
    <form action={formAction} className="flex max-w-xl flex-col gap-6">
      <LanguageTabs
        en={
          <FormField label="ชื่อบาร์ (English)">
            <input name="bar_name" defaultValue={settings.barName} className={inputClass} />
          </FormField>
        }
        th={
          <FormField label="ชื่อบาร์ (ไทย)">
            <input name="bar_name_th" defaultValue={settings.barNameTh} className={inputClass} />
          </FormField>
        }
      />

      <LanguageTabs
        en={
          <FormField label="แท็กไลน์ (English)">
            <input name="tagline" defaultValue={settings.tagline} className={inputClass} />
          </FormField>
        }
        th={
          <FormField label="แท็กไลน์ (ไทย)">
            <input name="tagline_th" defaultValue={settings.taglineTh} className={inputClass} />
          </FormField>
        }
      />

      <FormField label="เบอร์โทร">
        <input name="phone" defaultValue={settings.phone} className={inputClass} />
      </FormField>

      <FormField label="อีเมล">
        <input name="email" defaultValue={settings.email} className={inputClass} />
      </FormField>

      <LanguageTabs
        en={
          <FormField label="ที่อยู่ (English)">
            <textarea name="address" defaultValue={settings.address} rows={2} className={inputClass} />
          </FormField>
        }
        th={
          <FormField label="ที่อยู่ (ไทย)">
            <textarea
              name="address_th"
              defaultValue={settings.addressTh}
              rows={2}
              className={inputClass}
            />
          </FormField>
        }
      />

      <FormField label="ลิงก์ Instagram">
        <input name="instagram_url" defaultValue={settings.instagramUrl} className={inputClass} />
      </FormField>

      <FormField label="ลิงก์ Facebook">
        <input name="facebook_url" defaultValue={settings.facebookUrl} className={inputClass} />
      </FormField>

      <FormField label="ลิงก์ TikTok">
        <input name="tiktok_url" defaultValue={settings.tiktokUrl} className={inputClass} />
      </FormField>

      <FormField label="ลิงก์ Google Maps">
        <input name="google_maps_url" defaultValue={settings.googleMapsUrl} className={inputClass} />
      </FormField>

      <FormField label="ลิงก์จองโต๊ะ">
        <input name="reservation_url" defaultValue={settings.reservationUrl} className={inputClass} />
      </FormField>

      <ImageUrlField
        name="find_us_image_url"
        label="หน้า Find Us — รูปพื้นหลัง"
        defaultValue={settings.findUsImageUrl}
      />

      <div>
        <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-taupe">
          เวลาเปิด-ปิด
        </p>
        <div className="mt-3 flex flex-col gap-3">
          {hours.map((entry, i) => (
            <div key={i} className="flex flex-col gap-2 border border-walnut/30 p-3 sm:flex-row sm:items-start sm:border-0 sm:p-0">
              <div className="flex flex-1 flex-col gap-2 sm:flex-row">
                <input
                  name="hours_days"
                  defaultValue={entry.days}
                  placeholder="MON — THU"
                  className={inputClass}
                />
                <input
                  name="hours_hours"
                  defaultValue={entry.hours}
                  placeholder="18:00 — 00:00"
                  className={inputClass}
                />
                <input
                  name="hours_days_th"
                  defaultValue={entry.daysTh}
                  placeholder="วัน (ไทย)"
                  className={inputClass}
                />
                <input
                  name="hours_hours_th"
                  defaultValue={entry.hoursTh}
                  placeholder="เวลา (ไทย)"
                  className={inputClass}
                />
              </div>
              <button
                type="button"
                onClick={() => setHours((h) => h.filter((_, idx) => idx !== i))}
                className="shrink-0 self-start px-2 py-2 font-sans text-xs text-taupe transition-colors hover:text-[#a5433a] sm:self-auto"
              >
                ลบ
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setHours((h) => [...h, { days: "", hours: "", daysTh: "", hoursTh: "" }])}
          className="mt-3 font-sans text-[11px] uppercase tracking-[0.18em] text-taupe transition-colors hover:text-cream"
        >
          + เพิ่มแถว
        </button>
      </div>

      {state.error && <p className="font-sans text-xs text-[#a5433a]">{state.error}</p>}
      {state.success && (
        <p className="font-sans text-xs text-brass">บันทึกการตั้งค่าแล้ว</p>
      )}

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
