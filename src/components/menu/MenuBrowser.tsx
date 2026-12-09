"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Price } from "@/components/Price";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/locale";
import type { MenuCategoryDef, MenuItem } from "@/lib/types";

export function MenuBrowser({
  items,
  categories,
  locale,
}: {
  items: MenuItem[];
  categories: MenuCategoryDef[];
  locale: Locale;
}) {
  const dict = getDictionary(locale);
  const availableCategories = categories.filter((c) => items.some((item) => item.category === c.id));

  const [activeCategory, setActiveCategory] = useState<string>(availableCategories[0]?.id ?? "");

  const filtered = useMemo(
    () => items.filter((item) => item.category === activeCategory),
    [items, activeCategory]
  );

  // Categories with no photographed items at all (e.g. the cocktail list)
  // read as a plain price list instead of a photo grid — no image frame to
  // leave empty.
  const hasPhotos = filtered.some((item) => item.imageUrl);

  return (
    <div>
      <nav className="flex flex-wrap gap-x-8 gap-y-3 border-b border-walnut/50 pb-6">
        {availableCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`font-sans text-xs uppercase tracking-[0.24em] transition-colors ${
              activeCategory === cat.id ? "text-ivory" : "text-taupe hover:text-cream"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </nav>

      {hasPhotos ? (
        <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-16 sm:grid-cols-3 md:grid-cols-4 md:gap-y-20 lg:grid-cols-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, delay: i * 0.03, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link href={`/menu/${item.id}`} data-cursor="read" className="group block">
                  <div className="relative aspect-square overflow-hidden bg-chocolate">
                    {item.imageUrl && (
                      <Image
                        src={item.imageUrl}
                        alt=""
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        sizes="(min-width: 1024px) 20vw, (min-width: 768px) 25vw, (min-width: 640px) 33vw, 50vw"
                      />
                    )}
                  </div>
                  <div className="mt-6 flex items-baseline justify-between gap-3">
                    <h3 className="font-serif text-lg text-ivory transition-colors group-hover:text-cream md:text-xl">
                      {item.name}
                    </h3>
                    <Price
                      price={item.price}
                      currency={item.currency}
                      className="shrink-0 text-sm text-brass md:text-base"
                    />
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="mt-10 columns-1 gap-x-16 sm:columns-2 lg:columns-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                className="break-inside-avoid"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, delay: i * 0.02, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  href={`/menu/${item.id}`}
                  data-cursor="read"
                  className="group flex items-baseline justify-between gap-6 border-b border-walnut/30 py-4"
                >
                  <div className="min-w-0">
                    <h3 className="font-serif text-lg text-ivory transition-colors group-hover:text-cream">
                      {item.name}
                    </h3>
                    {item.ingredients.length > 0 && (
                      <p className="mt-1 truncate font-sans text-[11px] uppercase tracking-[0.16em] text-taupe">
                        {item.ingredients.join(" + ")}
                      </p>
                    )}
                  </div>
                  <Price
                    price={item.price}
                    currency={item.currency}
                    className="shrink-0 text-sm text-brass"
                  />
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {filtered.length === 0 && (
        <p className="py-12 font-serif italic text-taupe">
          {dict.menuBrowser.categoryReimagined}
        </p>
      )}
    </div>
  );
}
