import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMenuItemById, getMenuItems } from "@/lib/data/menu";
import { Price } from "@/components/Price";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export async function generateStaticParams() {
  // Only ids are needed here, and generateStaticParams runs at build time
  // with no request/cookies — pass a fixed locale rather than the default
  // (cookie-reading) one, which would crash the build.
  const items = await getMenuItems("en");
  return items.map((item) => ({ id: item.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const item = await getMenuItemById(id, "en");
  if (!item) return {};
  return {
    title: item.name,
    description: item.description,
  };
}

export default async function CocktailStoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [item, locale] = await Promise.all([getMenuItemById(id), getLocale()]);
  if (!item) notFound();
  const dict = getDictionary(locale);

  const hasDetails =
    item.ingredients.length > 0 ||
    !!item.story ||
    item.flavorProfile.length > 0 ||
    !!item.recommendedOccasion;

  return (
    <div className="min-h-screen bg-obsidian pt-28 pb-24 md:pt-32 md:pb-36">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <Link
          href="/menu"
          data-cursor="explore"
          className="font-sans text-xs uppercase tracking-[0.24em] text-taupe transition-colors hover:text-ivory"
        >
          {dict.pages.menuDetail.backToMenu}
        </Link>

        <div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-10">
          {item.imageUrl && (
            <div className={hasDetails ? "md:col-span-6" : "md:col-span-6 md:col-start-4"}>
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-chocolate">
                <Image src={item.imageUrl} alt={item.name} fill className="object-cover" priority />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian via-obsidian/60 to-transparent pt-24">
                  <div className="flex items-baseline justify-between gap-6 p-6 md:p-8">
                    <h1 className="font-sans text-4xl font-light uppercase leading-[1.02] tracking-wide text-ivory md:text-5xl">
                      {item.name}
                    </h1>
                    <Price
                      price={item.price}
                      currency={item.currency}
                      className="shrink-0 text-xl text-brass"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {(!item.imageUrl || hasDetails) && (
            <div className={item.imageUrl ? "md:col-span-6 md:pt-4" : "md:col-span-12"}>
              {!item.imageUrl && (
                <div className="mb-10 flex items-baseline justify-between gap-6 border-b border-walnut/40 pb-8">
                  <h1 className="font-sans text-4xl font-light uppercase leading-[1.02] tracking-wide text-ivory md:text-5xl">
                    {item.name}
                  </h1>
                  <Price
                    price={item.price}
                    currency={item.currency}
                    className="shrink-0 text-xl text-brass"
                  />
                </div>
              )}

              {item.ingredients.length > 0 && (
                <RevealOnScroll>
                  <p className="font-sans text-xs uppercase tracking-[0.2em] text-taupe">
                    {item.ingredients.join(" / ")}
                  </p>
                </RevealOnScroll>
              )}

              {item.story && (
                <RevealOnScroll delay={0.1}>
                  <p className="mt-10 font-sans text-[10px] uppercase tracking-[0.28em] text-brass">
                    {dict.pages.menuDetail.theStory}
                  </p>
                  <p className="mt-4 font-serif text-lg italic leading-relaxed text-cream md:text-xl">
                    &ldquo;{item.story}&rdquo;
                  </p>
                </RevealOnScroll>
              )}

              {item.flavorProfile.length > 0 && (
                <RevealOnScroll delay={0.2}>
                  <p className="mt-10 font-sans text-[10px] uppercase tracking-[0.28em] text-brass">
                    {dict.pages.menuDetail.flavorProfile}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                    {item.flavorProfile.map((f) => (
                      <span key={f} className="font-sans text-sm text-taupe">
                        {f}
                      </span>
                    ))}
                  </div>
                </RevealOnScroll>
              )}

              {item.recommendedOccasion && (
                <RevealOnScroll delay={0.3}>
                  <p className="mt-10 font-sans text-[10px] uppercase tracking-[0.28em] text-brass">
                    {dict.pages.menuDetail.bestEnjoyed}
                  </p>
                  <p className="mt-4 font-serif italic text-cream">
                    &ldquo;{item.recommendedOccasion}&rdquo;
                  </p>
                </RevealOnScroll>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
