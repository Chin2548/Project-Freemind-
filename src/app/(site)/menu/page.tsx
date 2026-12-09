import type { Metadata } from "next";
import { getMenuItems } from "@/lib/data/menu";
import { getMenuCategories } from "@/lib/data/categories";
import { MenuBrowser } from "@/components/menu/MenuBrowser";

export const metadata: Metadata = {
  title: "The Menu",
  description: "Drinks with a story — the full cocktail catalogue at Freemind BKK.",
};

export default async function MenuPage() {
  const [items, categories] = await Promise.all([getMenuItems(), getMenuCategories()]);

  return (
    <div className="min-h-screen bg-obsidian pt-32 pb-24 md:pt-40 md:pb-36">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <h1 className="font-sans text-4xl font-light uppercase tracking-wide text-ivory md:text-5xl">
          The Menu
        </h1>
        <div className="mt-5 h-px w-16 bg-brass" />
        <p className="mt-6 font-serif text-sm italic text-taupe">
          All prices are net — inclusive of tax and service charge.
        </p>

        <div className="mt-12">
          <MenuBrowser items={items} categories={categories} />
        </div>
      </div>
    </div>
  );
}
