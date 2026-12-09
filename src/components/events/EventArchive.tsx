"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { BarEvent, EventCategoryDef } from "@/lib/types";
import { formatEventDate } from "@/lib/utils";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/locale";

export function EventArchive({
  events,
  categories,
  locale,
}: {
  events: BarEvent[];
  categories: EventCategoryDef[];
  locale: Locale;
}) {
  const dict = getDictionary(locale);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const labelFor = (id: string) => categories.find((c) => c.id === id)?.label ?? id;

  const filtered = useMemo(
    () =>
      activeCategory === "all"
        ? events
        : events.filter((e) => e.category === activeCategory),
    [events, activeCategory]
  );

  const grouped = useMemo(() => {
    const map = new Map<string, BarEvent[]>();
    const intlLocale = locale === "th" ? "th-TH" : "en-US";
    for (const event of filtered) {
      const d = new Date(`${event.date}T00:00:00`);
      const key = d.toLocaleDateString(intlLocale, { month: "long", year: "numeric" });
      map.set(key, [...(map.get(key) ?? []), event]);
    }
    return Array.from(map.entries());
  }, [filtered, locale]);

  const availableCategories = categories.filter((c) => events.some((e) => e.category === c.id));

  return (
    <div className="max-w-4xl">
      <nav className="flex flex-wrap gap-x-8 gap-y-3 border-b border-walnut/50 pb-6">
        <button
          onClick={() => setActiveCategory("all")}
          className={`font-sans text-xs uppercase tracking-[0.24em] transition-colors ${
            activeCategory === "all" ? "text-ivory" : "text-taupe hover:text-cream"
          }`}
        >
          {dict.eventArchive.all}
        </button>
        {availableCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`font-sans text-xs uppercase tracking-[0.24em] transition-colors ${
              activeCategory === cat.id ? "text-ivory" : "text-taupe hover:text-cream"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </nav>

      <div className="mt-6">
        {grouped.length === 0 && (
          <p className="py-12 font-serif italic text-taupe">
            {dict.eventArchive.nothingScheduled}
          </p>
        )}
        {grouped.map(([month, monthEvents]) => (
          <div key={month} className="mt-14 first:mt-0">
            <p className="font-sans text-xs uppercase tracking-[0.28em] text-brass">
              {month}
            </p>
            <div className="mt-5 flex flex-col divide-y divide-walnut/40 border-t border-walnut/40">
              {monthEvents.map((event) => {
                const d = formatEventDate(event.date, locale);
                return (
                  <Link
                    key={event.id}
                    href={`/events/${event.id}`}
                    data-cursor="open"
                    className="group flex items-center justify-between gap-6 py-8"
                  >
                    <div className="flex items-start gap-6">
                      <div className="w-16 shrink-0">
                        <span className="block font-serif text-5xl text-ivory">
                          {d.day}
                        </span>
                        <span className="mt-1 block font-sans text-[10px] uppercase tracking-[0.16em] text-taupe">
                          {d.weekday.slice(0, 3)}
                        </span>
                      </div>
                      <div>
                        <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-brass">
                          {labelFor(event.category)}
                        </p>
                        <h3 className="mt-2 font-serif text-2xl text-ivory transition-colors group-hover:text-cream">
                          {event.title}
                        </h3>
                      </div>
                    </div>
                    <p className="shrink-0 font-sans text-sm tabular-nums text-taupe">
                      {event.startTime} — {event.endTime}
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
