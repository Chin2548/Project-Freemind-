"use client";

import { useActionState, useState } from "react";
import { updateStoryContent } from "@/lib/data/story-actions";
import { FormField, inputClass } from "./FormField";
import { ImageUrlField } from "./ImageUrlField";
import { LanguageTabs } from "./LanguageTabs";
import type { AdminStoryContent } from "@/lib/types";

type StorySectionField = AdminStoryContent["sections"][number];

export function StoryForm({ content }: { content: AdminStoryContent }) {
  const [state, formAction, pending] = useActionState(updateStoryContent, {
    error: null,
    success: false,
  });
  const [sections, setSections] = useState<StorySectionField[]>(
    content.sections.length
      ? content.sections
      : [
          {
            label: "",
            labelTh: "",
            title: "",
            titleTh: "",
            body: "",
            bodyTh: "",
            image: "",
            reverse: false,
          },
        ]
  );

  return (
    <form action={formAction} className="flex max-w-xl flex-col gap-8">
      <div className="flex flex-col gap-6 border border-walnut/50 bg-chocolate/40 p-5">
        <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-brass">
          ข้อความเปิด
        </p>
        <LanguageTabs
          en={
            <>
              <FormField label="ป้ายข้อความเล็ก (English)">
                <input name="eyebrow" defaultValue={content.eyebrow} className={inputClass} />
              </FormField>
              <FormField label="พาดหัว — บรรทัด 1 (English)">
                <input
                  name="headline_line1"
                  defaultValue={content.headlineLine1}
                  className={inputClass}
                />
              </FormField>
              <FormField label="พาดหัว — บรรทัด 2 (ตัวเอียง) (English)">
                <input
                  name="headline_line2"
                  defaultValue={content.headlineLine2}
                  className={inputClass}
                />
              </FormField>
            </>
          }
          th={
            <>
              <FormField label="ป้ายข้อความเล็ก (ไทย)">
                <input name="eyebrow_th" defaultValue={content.eyebrowTh} className={inputClass} />
              </FormField>
              <FormField label="พาดหัว — บรรทัด 1 (ไทย)">
                <input
                  name="headline_line1_th"
                  defaultValue={content.headlineLine1Th}
                  className={inputClass}
                />
              </FormField>
              <FormField label="พาดหัว — บรรทัด 2 (ตัวเอียง) (ไทย)">
                <input
                  name="headline_line2_th"
                  defaultValue={content.headlineLine2Th}
                  className={inputClass}
                />
              </FormField>
            </>
          }
        />
      </div>

      <div>
        <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-brass">หัวข้อย่อย</p>
        <p className="mt-1 font-sans text-xs text-taupe">
          แต่ละหัวข้อจะสลับข้อความและรูปภาพลงมาตามหน้า
        </p>

        <div className="mt-4 flex flex-col gap-6">
          {sections.map((section, i) => (
            <div key={i} className="flex flex-col gap-3 border border-walnut/40 p-4">
              <div className="flex items-center justify-between">
                <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-brass">
                  หัวข้อ {i + 1}
                </p>
                <button
                  type="button"
                  onClick={() => setSections((s) => s.filter((_, idx) => idx !== i))}
                  className="font-sans text-[11px] uppercase tracking-[0.16em] text-taupe transition-colors hover:text-[#a5433a]"
                >
                  ลบ
                </button>
              </div>
              <LanguageTabs
                en={
                  <>
                    <FormField label="ป้ายข้อความเล็ก (English)" hint="e.g. 01 / Philosophy">
                      <input
                        name="section_label"
                        defaultValue={section.label}
                        className={inputClass}
                      />
                    </FormField>
                    <FormField label="หัวข้อ (English)">
                      <input
                        name="section_title"
                        defaultValue={section.title}
                        className={inputClass}
                      />
                    </FormField>
                    <FormField label="เนื้อหา (English)">
                      <textarea
                        name="section_body"
                        defaultValue={section.body}
                        rows={3}
                        className={inputClass}
                      />
                    </FormField>
                  </>
                }
                th={
                  <>
                    <FormField label="ป้ายข้อความเล็ก (ไทย)">
                      <input
                        name="section_label_th"
                        defaultValue={section.labelTh}
                        className={inputClass}
                      />
                    </FormField>
                    <FormField label="หัวข้อ (ไทย)">
                      <input
                        name="section_title_th"
                        defaultValue={section.titleTh}
                        className={inputClass}
                      />
                    </FormField>
                    <FormField label="เนื้อหา (ไทย)">
                      <textarea
                        name="section_body_th"
                        defaultValue={section.bodyTh}
                        rows={3}
                        className={inputClass}
                      />
                    </FormField>
                  </>
                }
              />
              <ImageUrlField name="section_image" label="ลิงก์รูปภาพ" defaultValue={section.image} />
              <label className="flex items-center gap-2 font-sans text-xs uppercase tracking-[0.18em] text-taupe">
                <input
                  type="checkbox"
                  name={`section_reverse_${i}`}
                  defaultChecked={section.reverse}
                  className="accent-brass"
                />
                รูปภาพอยู่ด้านซ้าย (สลับด้าน)
              </label>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() =>
            setSections((s) => [
              ...s,
              {
                label: "",
                labelTh: "",
                title: "",
                titleTh: "",
                body: "",
                bodyTh: "",
                image: "",
                reverse: false,
              },
            ])
          }
          className="mt-4 w-fit font-sans text-[11px] uppercase tracking-[0.18em] text-taupe transition-colors hover:text-cream"
        >
          + เพิ่มหัวข้อ
        </button>
      </div>

      {state.error && <p className="font-sans text-xs text-[#a5433a]">{state.error}</p>}
      {state.success && <p className="font-sans text-xs text-brass">บันทึกหน้า Story แล้ว</p>}

      <button
        type="submit"
        disabled={pending}
        className="w-fit border border-brass/60 px-6 py-3 font-sans text-xs uppercase tracking-[0.24em] text-ivory transition-colors hover:bg-brass/10 disabled:opacity-50"
      >
        {pending ? "กำลังบันทึก…" : "บันทึกหน้า Story"}
      </button>
    </form>
  );
}
