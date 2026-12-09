import { ImageReveal } from "@/components/ImageReveal";
import { ReservationButton } from "@/components/ReservationButton";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { SectionLabel } from "@/components/SectionLabel";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/locale";
import type { HomepageContent, SiteSettings } from "@/lib/types";

export function FindUsPreview({
  settings,
  content,
  locale,
}: {
  settings: SiteSettings;
  content: HomepageContent;
  locale: Locale;
}) {
  const dict = getDictionary(locale);
  return (
    <section className="relative bg-obsidian py-24 md:py-36">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 px-6 md:grid-cols-12 md:gap-8 md:px-10">
        <div className="md:col-span-5 md:col-start-1 md:pt-16">
          <RevealOnScroll>
            <SectionLabel>{content.findusLabel}</SectionLabel>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <h2 className="mt-6 font-sans text-4xl font-light uppercase leading-[1.05] tracking-wide text-ivory md:text-5xl">
              {content.findusHeadline}
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delay={0.2}>
            <p className="mt-6 max-w-sm font-sans text-sm leading-relaxed text-taupe md:text-base">
              {settings.address}
            </p>
          </RevealOnScroll>
          <RevealOnScroll delay={0.3}>
            <div className="mt-8">
              <ReservationButton href="/find-us">{dict.home.getDirections}</ReservationButton>
            </div>
          </RevealOnScroll>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <ImageReveal
            src={content.findusImageUrl}
            alt={dict.home.findUsPreviewImageAlt}
            className="aspect-[4/5] w-full"
          />
        </div>
      </div>
    </section>
  );
}
