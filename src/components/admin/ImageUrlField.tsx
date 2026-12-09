"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { uploadMedia } from "@/lib/data/media-actions";
import { FormField, inputClass } from "./FormField";

export function ImageUrlField({
  name,
  label = "ลิงก์รูปภาพ",
  defaultValue,
  hint = "วางลิงก์รูป หรืออัปโหลดรูปจากด้านล่างนี้ได้เลย",
  value: controlledValue,
  onChange: controlledOnChange,
}: {
  name: string;
  label?: string;
  defaultValue?: string;
  hint?: string;
  // Only needed when a sibling field (like a crop preview) must react to
  // the same URL — most usages just let this field track its own state.
  value?: string;
  onChange?: (value: string) => void;
}) {
  const [internalPreview, setInternalPreview] = useState(defaultValue ?? "");
  const isControlled = controlledValue !== undefined;
  const preview = isControlled ? controlledValue : internalPreview;
  const setPreview = isControlled ? controlledOnChange! : setInternalPreview;

  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadError(null);
    const formData = new FormData();
    formData.append("file", file);
    const result = await uploadMedia({ error: null }, formData);
    setUploading(false);

    if (result.error || !result.url) {
      setUploadError(result.error ?? "อัปโหลดไม่สำเร็จ กรุณาลองใหม่");
      return;
    }
    setPreview(result.url);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <FormField label={label} hint={hint}>
      <div className="flex items-start gap-4">
        <div className="relative h-20 w-20 shrink-0 overflow-hidden border border-walnut bg-espresso">
          {preview ? (
            <Image
              src={preview}
              alt=""
              fill
              unoptimized
              className="object-cover"
              onError={() => setPreview("")}
            />
          ) : (
            <span className="flex h-full w-full items-center justify-center font-sans text-[9px] uppercase tracking-wider text-taupe/60">
              {uploading ? "กำลังอัปโหลด…" : "ยังไม่มีรูป"}
            </span>
          )}
        </div>
        <div className="flex-1">
          <input
            name={name}
            value={preview}
            onChange={(e) => setPreview(e.target.value)}
            className={inputClass}
          />
          <div className="mt-2 flex items-center gap-3">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              disabled={uploading}
              className="font-sans text-[11px] text-taupe file:mr-3 file:border file:border-walnut file:bg-chocolate file:px-3 file:py-1.5 file:font-sans file:text-[10px] file:uppercase file:tracking-[0.16em] file:text-cream disabled:opacity-50"
            />
            {uploading && <span className="font-sans text-[11px] text-taupe">กำลังอัปโหลด…</span>}
          </div>
          {uploadError && (
            <p className="mt-1 font-sans text-[11px] text-[#a5433a]">{uploadError}</p>
          )}
        </div>
      </div>
    </FormField>
  );
}
