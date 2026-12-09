import type { Metadata } from "next";
import { ReservationForm } from "@/components/ReservationForm";
import { getSiteSettings } from "@/lib/data/settings";
import { todayInBangkok } from "@/lib/business-hours";

export const metadata: Metadata = {
  title: "Reserve",
  description: "Reserve your table at Freemind BKK.",
};

export default async function ReservePage() {
  const settings = await getSiteSettings();
  const today = todayInBangkok();
  return (
    <div className="bg-[#f0ebe4] py-28 md:py-36">
      <div className="mx-auto max-w-3xl px-6 text-center md:px-10">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-[#b4976a]">
          Get Your Experience
        </p>
        <h1 className="mt-5 whitespace-nowrap text-[7.2vw] font-light uppercase leading-[1.1] tracking-wide text-[#1a1512] sm:text-5xl md:text-6xl">
          Request a Reservation
        </h1>

        <div className="mt-12">
          <ReservationForm today={today} openingHours={settings.openingHours} />
        </div>
      </div>
    </div>
  );
}
