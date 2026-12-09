import type { Metadata } from "next";
import { ReservationForm } from "@/components/ReservationForm";
import { getSiteSettings } from "@/lib/data/settings";
import { todayInBangkok } from "@/lib/business-hours";
import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export const metadata: Metadata = {
  title: "Reserve",
  description: "Reserve your table at Freemind BKK.",
};

export default async function ReservePage() {
  const [settings, locale] = await Promise.all([getSiteSettings(), getLocale()]);
  const dict = getDictionary(locale);
  const today = todayInBangkok();
  return (
    <div className="bg-[#f0ebe4] py-28 md:py-36">
      <div className="mx-auto max-w-3xl px-6 text-center md:px-10">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-[#b4976a]">
          {dict.pages.reserve.eyebrow}
        </p>
        <h1 className="mt-5 whitespace-nowrap text-[7.2vw] font-light uppercase leading-[1.1] tracking-wide text-[#1a1512] sm:text-5xl md:text-6xl">
          {dict.pages.reserve.heading}
        </h1>

        <div className="mt-12">
          <ReservationForm today={today} openingHours={settings.openingHours} locale={locale} />
        </div>
      </div>
    </div>
  );
}
