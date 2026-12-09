import { ImageReveal } from "@/components/ImageReveal";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { SectionLabel } from "@/components/SectionLabel";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/locale";
import type { HomepageContent } from "@/lib/types";

export function TheCraft({ content, locale }: { content: HomepageContent; locale: Locale }) {
  const dict = getDictionary(locale);
  return (
    <section className="relative bg-obsidian py-24 md:py-36">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 px-6 md:grid-cols-12 md:gap-8 md:px-10">
        <div className="md:col-span-6 md:col-start-1">
          <ImageReveal
            src={content.craftImageUrl}
            alt={dict.home.craftImageAlt}
            className="aspect-[4/5] w-full"
          />
        </div>

        <div className="md:col-span-5 md:col-start-8 md:pt-16">
          <RevealOnScroll>
            <SectionLabel>{content.craftLabel}</SectionLabel>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <h2 className="mt-6 font-sans text-4xl font-light uppercase leading-[1.05] tracking-wide text-ivory md:text-5xl">
              {content.craftHeadline}
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delay={0.2}>
            <p className="mt-6 max-w-sm font-sans text-sm leading-relaxed text-taupe md:text-base">
              {content.craftBody}
            </p>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
