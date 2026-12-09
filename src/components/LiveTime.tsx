"use client";

import { useEffect, useState } from "react";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/locale";

export function LiveTime({ className, locale }: { className?: string; locale: Locale }) {
  const dict = getDictionary(locale);
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      const formatted = new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "Asia/Bangkok",
      }).format(new Date());
      setTime(formatted);
    };

    update();
    const interval = setInterval(update, 15000);
    return () => clearInterval(interval);
  }, []);

  if (!time) return null;

  return (
    <span className={className} suppressHydrationWarning>
      {dict.liveTime.bangkok} &nbsp;{time}
    </span>
  );
}
