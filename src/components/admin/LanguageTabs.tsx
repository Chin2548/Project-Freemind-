"use client";

import { useState, type ReactNode } from "react";

/**
 * Both `en` and `th` stay mounted at all times — this wraps fields inside a
 * single native <form>, so every field must be present in FormData on
 * submit regardless of which tab was last viewed.
 */
export function LanguageTabs({ en, th }: { en: ReactNode; th: ReactNode }) {
  const [tab, setTab] = useState<"en" | "th">("en");

  const tabClass = (active: boolean) =>
    `pb-2 font-sans text-xs uppercase tracking-[0.24em] transition-colors ${
      active ? "border-b border-brass text-ivory" : "text-taupe hover:text-cream"
    }`;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex gap-6 border-b border-walnut/40">
        <button type="button" onClick={() => setTab("en")} className={tabClass(tab === "en")}>
          English
        </button>
        <button type="button" onClick={() => setTab("th")} className={tabClass(tab === "th")}>
          ไทย
        </button>
      </div>
      <div className={`flex flex-col gap-5 ${tab === "en" ? "" : "hidden"}`}>{en}</div>
      <div className={`flex flex-col gap-5 ${tab === "th" ? "" : "hidden"}`}>{th}</div>
    </div>
  );
}
