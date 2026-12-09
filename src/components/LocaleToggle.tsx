"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { setLocale } from "@/lib/locale-actions";
import type { Locale } from "@/lib/locale";

export function LocaleToggle({ locale, className }: { locale: Locale; className?: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const next: Locale = locale === "en" ? "th" : "en";

  const toggle = () => {
    startTransition(async () => {
      await setLocale(next);
      router.refresh();
    });
  };

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={pending}
      className={className}
      aria-pressed={locale === "th"}
      data-cursor="view"
    >
      <span className="font-sans text-[10px] uppercase tracking-[0.28em] text-taupe transition-colors hover:text-ivory">
        {locale === "en" ? "TH" : "EN"}
      </span>
    </button>
  );
}
