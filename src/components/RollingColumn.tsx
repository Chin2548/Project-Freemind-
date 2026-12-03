"use client";

import { useEffect, useRef } from "react";

export const ROLL_ITEM_HEIGHT = 36;
const VISIBLE_ROWS = 5;
export const ROLL_PAD = Math.floor(VISIBLE_ROWS / 2) * ROLL_ITEM_HEIGHT;

/** A single iOS-style scroll wheel column: scroll, it snaps, the centered item is the value. */
export function RollingColumn<T extends string | number>({
  options,
  index,
  onChange,
  format,
  width = "w-20",
}: {
  options: T[];
  index: number;
  onChange: (index: number) => void;
  format?: (value: T) => string;
  width?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const scrollTimeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const prevIndex = useRef(index);

  useEffect(() => {
    // Keep the wheel in sync when `index` changes for a reason other than
    // the user scrolling it themselves (e.g. clamping the day when the
    // month changes).
    if (ref.current && index !== prevIndex.current) {
      ref.current.scrollTo({ top: index * ROLL_ITEM_HEIGHT, behavior: "smooth" });
      prevIndex.current = index;
    }
  }, [index]);

  useEffect(() => {
    if (ref.current) {
      ref.current.scrollTop = index * ROLL_ITEM_HEIGHT;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleScroll = () => {
    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    scrollTimeout.current = setTimeout(() => {
      if (!ref.current) return;
      const nextIndex = Math.max(
        0,
        Math.min(options.length - 1, Math.round(ref.current.scrollTop / ROLL_ITEM_HEIGHT))
      );
      prevIndex.current = nextIndex;
      onChange(nextIndex);
      ref.current.scrollTo({ top: nextIndex * ROLL_ITEM_HEIGHT, behavior: "smooth" });
    }, 120);
  };

  const selectItem = (i: number) => {
    prevIndex.current = i;
    onChange(i);
    ref.current?.scrollTo({ top: i * ROLL_ITEM_HEIGHT, behavior: "smooth" });
  };

  return (
    // Outer clip: a hard `overflow-hidden` boundary so the wheel can never
    // visually spill past 180px, even during elastic/momentum overscroll on
    // touch devices where the inner scroller's own clipping can render
    // unreliably mid-gesture.
    <div className={`relative h-[180px] ${width} overflow-hidden`}>
      <div
        ref={ref}
        onScroll={handleScroll}
        className="h-full snap-y snap-mandatory overflow-y-scroll scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ paddingTop: ROLL_PAD, paddingBottom: ROLL_PAD }}
      >
        {options.map((opt, i) => (
          <button
            key={String(opt)}
            type="button"
            onClick={() => selectItem(i)}
            className={`flex h-9 w-full snap-center items-center justify-center font-sans text-base tabular-nums transition-all ${
              i === index ? "text-lg font-semibold text-[#1a1512]" : "text-[#8a8072]"
            }`}
          >
            {format ? format(opt) : opt}
          </button>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-9 bg-gradient-to-b from-[#f6f2ec] to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-9 bg-gradient-to-t from-[#f6f2ec] to-transparent" />
    </div>
  );
}
