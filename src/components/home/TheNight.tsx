import Image from "next/image";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/locale";
import type { HomepageContent } from "@/lib/types";

export function TheNight({ content, locale }: { content: HomepageContent; locale: Locale }) {
  const dict = getDictionary(locale);
  const lines = content.nightHeadline.split("\n");

  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-obsidian py-24">
      <Image
        src={content.nightImageUrl}
        alt={dict.home.nightImageAlt}
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-obsidian/55" />

      <div className="relative z-10 mx-auto max-w-[1600px] px-6 text-center md:px-10">
        <RevealOnScroll>
          <h2 className="font-sans text-[8vw] font-light uppercase leading-[1.05] tracking-wide text-ivory sm:text-[5vw] md:text-5xl">
            {lines.map((line, i) => (
              <span key={i}>
                {line}
                {i < lines.length - 1 && <br />}
              </span>
            ))}
          </h2>
        </RevealOnScroll>
      </div>
    </section>
  );
}
