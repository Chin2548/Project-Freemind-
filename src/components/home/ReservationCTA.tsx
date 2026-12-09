import Image from "next/image";
import { ReservationButton } from "@/components/ReservationButton";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/locale";
import type { HomepageContent } from "@/lib/types";

export function ReservationCTA({ content, locale }: { content: HomepageContent; locale: Locale }) {
  const dict = getDictionary(locale);
  return (
    <section className="relative flex min-h-[60vh] items-center justify-center overflow-hidden bg-obsidian py-24">
      <Image
        src={content.reserveImageUrl}
        alt=""
        fill
        className="object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-obsidian/50" />

      <div className="relative z-10 mx-auto max-w-[1600px] px-6 text-center md:px-10">
        <RevealOnScroll>
          <p className="font-sans text-xs uppercase tracking-[0.32em] text-brass">
            {dict.home.reserveEyebrow}
          </p>
        </RevealOnScroll>
        <RevealOnScroll delay={0.1}>
          <h2 className="mt-6 font-sans text-5xl font-light uppercase leading-[1.05] tracking-wide text-ivory md:text-7xl">
            {content.reserveHeadline}
          </h2>
        </RevealOnScroll>
        <RevealOnScroll delay={0.2}>
          <div className="mt-10 flex justify-center">
            <ReservationButton href="/reserve">
              {dict.home.reserveYourEvening}
            </ReservationButton>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
