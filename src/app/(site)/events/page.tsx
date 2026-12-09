import type { Metadata } from "next";
import { getEvents } from "@/lib/data/events";
import { getEventCategories } from "@/lib/data/event-categories";
import { EventArchive } from "@/components/events/EventArchive";
import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export const metadata: Metadata = {
  title: "What's Happening",
  description: "Music, collaborations, tastings, and nights worth staying out for.",
};

export default async function EventsPage() {
  const [events, categories, locale] = await Promise.all([
    getEvents(),
    getEventCategories(),
    getLocale(),
  ]);
  const dict = getDictionary(locale);

  return (
    <div className="light-theme min-h-screen bg-obsidian pt-32 pb-24 md:pt-40 md:pb-36">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <p className="font-sans text-xs uppercase tracking-[0.32em] text-brass">
          {dict.pages.events.eyebrow}
        </p>
        <h1 className="mt-6 max-w-3xl font-sans text-4xl font-light uppercase leading-[1.1] tracking-wide text-ivory md:text-5xl">
          {dict.pages.events.headingLine1}
          <br />
          {dict.pages.events.headingLine2}
        </h1>

        <div className="mt-14">
          <EventArchive events={events} categories={categories} locale={locale} />
        </div>
      </div>
    </div>
  );
}
