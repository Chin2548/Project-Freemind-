import Link from "next/link";
import { ImageReveal } from "@/components/ImageReveal";
import { Price } from "@/components/Price";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { SectionLabel } from "@/components/SectionLabel";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/locale";
import type { MenuItem } from "@/lib/types";

export function SignatureCocktails({
  items,
  label,
  headline,
  locale,
}: {
  items: MenuItem[];
  label: string;
  headline: string;
  locale: Locale;
}) {
  const dict = getDictionary(locale);
  return (
    <section className="relative bg-obsidian py-24 md:py-36">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <RevealOnScroll>
              <SectionLabel>{label}</SectionLabel>
            </RevealOnScroll>
            <RevealOnScroll delay={0.1}>
              <h2 className="mt-6 font-sans text-4xl font-light uppercase leading-[1.05] tracking-wide text-ivory md:text-5xl">
                {headline}
              </h2>
            </RevealOnScroll>
          </div>
          <RevealOnScroll delay={0.15}>
            <Link
              href="/menu"
              data-cursor="explore"
              className="font-sans text-xs uppercase tracking-[0.28em] text-taupe underline decoration-brass/50 decoration-1 underline-offset-8 transition-colors hover:text-ivory"
            >
              {dict.home.readFullStory}
            </Link>
          </RevealOnScroll>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-6">
          {items.slice(0, 3).map((item, i) => (
            <RevealOnScroll key={item.id} delay={0.1 * i}>
              <Link href={`/menu/${item.id}`} data-cursor="read" className="group block">
                {item.imageUrl ? (
                  <>
                    <ImageReveal
                      src={item.imageUrl}
                      alt={item.name}
                      className="aspect-[4/5] w-full"
                    />
                    <div className="mt-5">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-serif text-2xl text-ivory">{item.name}</h3>
                        <Price price={item.price} currency={item.currency} className="text-lg text-brass" />
                      </div>
                      <p className="mt-2 font-sans text-xs uppercase tracking-[0.16em] text-taupe">
                        {item.ingredients.join(" / ")}
                      </p>
                      <p className="mt-3 font-serif italic text-sm text-taupe">
                        {item.description}
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="flex aspect-[4/5] w-full flex-col items-center justify-center gap-4 border border-walnut/40 px-6 text-center transition-colors group-hover:border-brass/40">
                    <h3 className="font-serif text-2xl text-ivory">{item.name}</h3>
                    <Price price={item.price} currency={item.currency} className="text-lg text-brass" />
                    {item.ingredients.length > 0 && (
                      <p className="font-sans text-xs uppercase tracking-[0.16em] text-taupe">
                        {item.ingredients.join(" / ")}
                      </p>
                    )}
                  </div>
                )}
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
