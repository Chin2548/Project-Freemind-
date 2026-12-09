"use client";

import { useActionState } from "react";
import { updateHomepageContent } from "@/lib/data/homepage-actions";
import { AdminSection } from "./AdminSection";
import { FormField, inputClass } from "./FormField";
import { ImageUrlField } from "./ImageUrlField";
import { LanguageTabs } from "./LanguageTabs";
import type { AdminHomepageContent } from "@/lib/types";

export function HomepageForm({ content }: { content: AdminHomepageContent }) {
  const [state, formAction, pending] = useActionState(updateHomepageContent, {
    error: null,
    success: false,
  });

  return (
    <form action={formAction} className="flex max-w-3xl flex-col gap-5">
      <div className="flex items-center justify-between gap-4 border border-walnut/50 bg-chocolate/40 px-5 py-4">
        <p className="font-sans text-xs text-taupe">
          {state.success ? (
            <span className="text-brass">บันทึกหน้าแรกเรียบร้อยแล้ว</span>
          ) : (
            "ขยายส่วนด้านล่าง แก้ไขข้อมูล แล้วกดบันทึก"
          )}
        </p>
        <button
          type="submit"
          disabled={pending}
          className="shrink-0 border border-brass/60 px-5 py-2 font-sans text-xs uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-brass/10 disabled:opacity-50"
        >
          {pending ? "กำลังบันทึก…" : "บันทึก"}
        </button>
      </div>

      <AdminSection title="ฮีโร่" description="ฉากเปิดแบบเต็มหน้าจอ" defaultOpen>
        <LanguageTabs
          en={
            <>
              <FormField label="ป้ายข้อความเล็ก (English)">
                <input name="hero_label" defaultValue={content?.heroLabel} className={inputClass} />
              </FormField>
              <FormField label="พาดหัว (English)">
                <input
                  name="hero_headline"
                  defaultValue={content?.heroHeadline}
                  className={inputClass}
                />
              </FormField>
              <FormField label="ข้อความรอง (English)">
                <textarea
                  name="hero_subtext"
                  defaultValue={content?.heroSubtext}
                  rows={2}
                  className={inputClass}
                />
              </FormField>
            </>
          }
          th={
            <>
              <FormField label="ป้ายข้อความเล็ก (ไทย)">
                <input
                  name="hero_label_th"
                  defaultValue={content?.heroLabelTh}
                  className={inputClass}
                />
              </FormField>
              <FormField label="พาดหัว (ไทย)">
                <input
                  name="hero_headline_th"
                  defaultValue={content?.heroHeadlineTh}
                  className={inputClass}
                />
              </FormField>
              <FormField label="ข้อความรอง (ไทย)">
                <textarea
                  name="hero_subtext_th"
                  defaultValue={content?.heroSubtextTh}
                  rows={2}
                  className={inputClass}
                />
              </FormField>
            </>
          }
        />
        <ImageUrlField name="hero_image_url" defaultValue={content?.heroImageUrl} />
      </AdminSection>

      <AdminSection title="พื้นที่ร้าน" description="ส่วนแรกหลังจากฮีโร่">
        <LanguageTabs
          en={
            <>
              <FormField label="ป้ายข้อความเล็ก (English)">
                <input name="space_label" defaultValue={content?.spaceLabel} className={inputClass} />
              </FormField>
              <FormField label="พาดหัว (English)">
                <input
                  name="space_headline"
                  defaultValue={content?.spaceHeadline}
                  className={inputClass}
                />
              </FormField>
              <FormField label="เนื้อหา (English)">
                <textarea
                  name="space_body"
                  defaultValue={content?.spaceBody}
                  rows={2}
                  className={inputClass}
                />
              </FormField>
            </>
          }
          th={
            <>
              <FormField label="ป้ายข้อความเล็ก (ไทย)">
                <input
                  name="space_label_th"
                  defaultValue={content?.spaceLabelTh}
                  className={inputClass}
                />
              </FormField>
              <FormField label="พาดหัว (ไทย)">
                <input
                  name="space_headline_th"
                  defaultValue={content?.spaceHeadlineTh}
                  className={inputClass}
                />
              </FormField>
              <FormField label="เนื้อหา (ไทย)">
                <textarea
                  name="space_body_th"
                  defaultValue={content?.spaceBodyTh}
                  rows={2}
                  className={inputClass}
                />
              </FormField>
            </>
          }
        />
        <ImageUrlField name="space_image_url" defaultValue={content?.spaceImageUrl} />
      </AdminSection>

      <AdminSection title="ปรัชญา" description="ส่วนที่เน้นตัวอักษรขนาดใหญ่">
        <LanguageTabs
          en={
            <>
              <FormField label="พาดหัว (English)" hint="ขึ้นบรรทัดใหม่สำหรับการตัดบรรทัดแต่ละครั้ง">
                <textarea
                  name="philosophy_headline"
                  defaultValue={content?.philosophyHeadline}
                  rows={3}
                  className={inputClass}
                />
              </FormField>
              <FormField label="ข้อความรอง (English)">
                <textarea
                  name="philosophy_subtext"
                  defaultValue={content?.philosophySubtext}
                  rows={2}
                  className={inputClass}
                />
              </FormField>
            </>
          }
          th={
            <>
              <FormField label="พาดหัว (ไทย)" hint="ขึ้นบรรทัดใหม่สำหรับการตัดบรรทัดแต่ละครั้ง">
                <textarea
                  name="philosophy_headline_th"
                  defaultValue={content?.philosophyHeadlineTh}
                  rows={3}
                  className={inputClass}
                />
              </FormField>
              <FormField label="ข้อความรอง (ไทย)">
                <textarea
                  name="philosophy_subtext_th"
                  defaultValue={content?.philosophySubtextTh}
                  rows={2}
                  className={inputClass}
                />
              </FormField>
            </>
          }
        />
      </AdminSection>

      <AdminSection title="งานฝีมือ" description="ส่วนที่พูดถึงความพิถีพิถันในการทำค็อกเทล">
        <LanguageTabs
          en={
            <>
              <FormField label="ป้ายข้อความเล็ก (English)">
                <input name="craft_label" defaultValue={content?.craftLabel} className={inputClass} />
              </FormField>
              <FormField label="พาดหัว (English)">
                <input
                  name="craft_headline"
                  defaultValue={content?.craftHeadline}
                  className={inputClass}
                />
              </FormField>
              <FormField label="เนื้อหา (English)">
                <textarea
                  name="craft_body"
                  defaultValue={content?.craftBody}
                  rows={2}
                  className={inputClass}
                />
              </FormField>
            </>
          }
          th={
            <>
              <FormField label="ป้ายข้อความเล็ก (ไทย)">
                <input
                  name="craft_label_th"
                  defaultValue={content?.craftLabelTh}
                  className={inputClass}
                />
              </FormField>
              <FormField label="พาดหัว (ไทย)">
                <input
                  name="craft_headline_th"
                  defaultValue={content?.craftHeadlineTh}
                  className={inputClass}
                />
              </FormField>
              <FormField label="เนื้อหา (ไทย)">
                <textarea
                  name="craft_body_th"
                  defaultValue={content?.craftBodyTh}
                  rows={2}
                  className={inputClass}
                />
              </FormField>
            </>
          }
        />
        <ImageUrlField name="craft_image_url" defaultValue={content?.craftImageUrl} />
      </AdminSection>

      <AdminSection
        title="หัวข้อเมนูและกิจกรรม"
        description="ป้ายข้อความเล็กที่แสดงด้านบนส่วนเมนูซิกเนเจอร์และกิจกรรมที่กำลังจะมาถึง"
      >
        <LanguageTabs
          en={
            <>
              <FormField label="ส่วนเมนู — ป้ายข้อความเล็ก (English)">
                <input
                  name="menu_section_label"
                  defaultValue={content?.menuSectionLabel}
                  className={inputClass}
                />
              </FormField>
              <FormField label="ส่วนเมนู — พาดหัว (English)">
                <input
                  name="menu_section_headline"
                  defaultValue={content?.menuSectionHeadline}
                  className={inputClass}
                />
              </FormField>
              <FormField label="ส่วนกิจกรรม — ป้ายข้อความเล็ก (English)">
                <input
                  name="events_section_label"
                  defaultValue={content?.eventsSectionLabel}
                  className={inputClass}
                />
              </FormField>
              <FormField label="ส่วนกิจกรรม — พาดหัว (English)">
                <input
                  name="events_section_headline"
                  defaultValue={content?.eventsSectionHeadline}
                  className={inputClass}
                />
              </FormField>
            </>
          }
          th={
            <>
              <FormField label="ส่วนเมนู — ป้ายข้อความเล็ก (ไทย)">
                <input
                  name="menu_section_label_th"
                  defaultValue={content?.menuSectionLabelTh}
                  className={inputClass}
                />
              </FormField>
              <FormField label="ส่วนเมนู — พาดหัว (ไทย)">
                <input
                  name="menu_section_headline_th"
                  defaultValue={content?.menuSectionHeadlineTh}
                  className={inputClass}
                />
              </FormField>
              <FormField label="ส่วนกิจกรรม — ป้ายข้อความเล็ก (ไทย)">
                <input
                  name="events_section_label_th"
                  defaultValue={content?.eventsSectionLabelTh}
                  className={inputClass}
                />
              </FormField>
              <FormField label="ส่วนกิจกรรม — พาดหัว (ไทย)">
                <input
                  name="events_section_headline_th"
                  defaultValue={content?.eventsSectionHeadlineTh}
                  className={inputClass}
                />
              </FormField>
            </>
          }
        />
      </AdminSection>

      <AdminSection title="ยามค่ำคืน" description="ส่วนภาพกว้างแบบภาพยนตร์">
        <LanguageTabs
          en={
            <FormField label="พาดหัว (English)" hint="ขึ้นบรรทัดใหม่สำหรับการตัดบรรทัดแต่ละครั้ง">
              <textarea
                name="night_headline"
                defaultValue={content?.nightHeadline}
                rows={2}
                className={inputClass}
              />
            </FormField>
          }
          th={
            <FormField label="พาดหัว (ไทย)" hint="ขึ้นบรรทัดใหม่สำหรับการตัดบรรทัดแต่ละครั้ง">
              <textarea
                name="night_headline_th"
                defaultValue={content?.nightHeadlineTh}
                rows={2}
                className={inputClass}
              />
            </FormField>
          }
        />
        <ImageUrlField name="night_image_url" defaultValue={content?.nightImageUrl} />
      </AdminSection>

      <AdminSection title="แผนที่ร้าน" description="ป้ายข้อความเล็กที่แสดงด้านบนตัวอย่างที่อยู่">
        <LanguageTabs
          en={
            <>
              <FormField label="ป้ายข้อความเล็ก (English)">
                <input
                  name="findus_label"
                  defaultValue={content?.findusLabel}
                  className={inputClass}
                />
              </FormField>
              <FormField label="พาดหัว (English)">
                <input
                  name="findus_headline"
                  defaultValue={content?.findusHeadline}
                  className={inputClass}
                />
              </FormField>
            </>
          }
          th={
            <>
              <FormField label="ป้ายข้อความเล็ก (ไทย)">
                <input
                  name="findus_label_th"
                  defaultValue={content?.findusLabelTh}
                  className={inputClass}
                />
              </FormField>
              <FormField label="พาดหัว (ไทย)">
                <input
                  name="findus_headline_th"
                  defaultValue={content?.findusHeadlineTh}
                  className={inputClass}
                />
              </FormField>
            </>
          }
        />
        <ImageUrlField name="findus_image_url" defaultValue={content?.findusImageUrl} />
      </AdminSection>

      <AdminSection title="จองโต๊ะ" description="ส่วนเรียกร้องให้จองโต๊ะส่วนสุดท้าย">
        <LanguageTabs
          en={
            <FormField label="พาดหัว (English)">
              <input
                name="reserve_headline"
                defaultValue={content?.reserveHeadline}
                className={inputClass}
              />
            </FormField>
          }
          th={
            <FormField label="พาดหัว (ไทย)">
              <input
                name="reserve_headline_th"
                defaultValue={content?.reserveHeadlineTh}
                className={inputClass}
              />
            </FormField>
          }
        />
        <ImageUrlField name="reserve_image_url" defaultValue={content?.reserveImageUrl} />
      </AdminSection>

      {state.error && <p className="font-sans text-xs text-[#a5433a]">{state.error}</p>}
      {state.success && (
        <p className="font-sans text-xs text-brass">บันทึกหน้าแรกเรียบร้อยแล้ว</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-fit border border-brass/60 px-6 py-3 font-sans text-xs uppercase tracking-[0.24em] text-ivory transition-colors hover:bg-brass/10 disabled:opacity-50"
      >
        {pending ? "กำลังบันทึก…" : "บันทึก"}
      </button>
    </form>
  );
}
