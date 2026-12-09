import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getEventById, getEvents } from "@/lib/data/events";
import { getEventCategories } from "@/lib/data/event-categories";
import { ReservationButton } from "@/components/ReservationButton";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { formatEventDate } from "@/lib/utils";
import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export async function generateStaticParams() {
  // Only ids are needed here, and generateStaticParams runs at build time
  // with no request/cookies — pass a fixed locale rather than the default
  // (cookie-reading) one, which would crash the build.
  const events = await getEvents("en");
  return events.map((event) => ({ id: event.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const event = await getEventById(id, "en");
  if (!event) return {};
  return { title: event.title, description: event.description };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [event, categories, locale] = await Promise.all([
    getEventById(id),
    getEventCategories(),
    getLocale(),
  ]);
  if (!event) notFound();
  const dict = getDictionary(locale);

  const categoryLabel = categories.find((c) => c.id === event.category)?.label ?? event.category;
  const d = formatEventDate(event.date, locale);
  const bookingUrl = event.bookingUrl === "#reserve" ? "/reserve" : event.bookingUrl;

  return (
    <div className="light-theme min-h-screen bg-obsidian pt-28 pb-24 md:pt-32 md:pb-36">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <Link
          href="/events"
          data-cursor="explore"
          className="font-sans text-xs uppercase tracking-[0.24em] text-taupe transition-colors hover:text-ivory"
        >
          {dict.pages.eventsDetail.backToEvents}
        </Link>

        <div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-chocolate">
              <Image src={event.imageUrl} alt={event.title} fill className="object-cover" priority />
            </div>
          </div>

          <div className="md:col-span-5 md:pt-4">
            <RevealOnScroll>
              <p className="font-sans text-xs uppercase tracking-[0.2em] text-brass">
                {categoryLabel}
              </p>
              <h1 className="mt-4 font-sans text-4xl font-light uppercase leading-[1.05] tracking-wide text-ivory md:text-5xl">
                {event.title}
              </h1>
            </RevealOnScroll>

            <RevealOnScroll delay={0.1}>
              <div className="mt-8 space-y-1 font-sans text-sm text-taupe">
                <p className="text-cream">{d.full}</p>
                <p>{event.startTime} — {event.endTime}</p>
                <p>{event.location}</p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.2}>
              <p className="mt-8 font-serif text-lg italic leading-relaxed text-cream">
                &ldquo;{event.description}&rdquo;
              </p>
            </RevealOnScroll>

            <RevealOnScroll delay={0.3}>
              <div className="mt-10">
                <ReservationButton href={bookingUrl}>
                  {dict.pages.eventsDetail.reserveYourTable}
                </ReservationButton>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </div>
  );
}
