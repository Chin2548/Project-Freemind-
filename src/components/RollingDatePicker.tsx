"use client";

import { useEffect, useRef, useState } from "react";
import { RollingColumn } from "./RollingColumn";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/locale";

const MONTH_INDICES = Array.from({ length: 12 }, (_, i) => i);

function pad2(n: number) {
  return n.toString().padStart(2, "0");
}

function daysInMonth(month: number, year: number) {
  return new Date(year, month + 1, 0).getDate();
}

function parseISODate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return { year: y, month: m - 1, day: d };
}

export function RollingDatePicker({
  name,
  defaultDate,
  minDate,
  onChange,
  locale,
}: {
  name: string;
  defaultDate: string;
  minDate: string;
  onChange?: (value: string) => void;
  locale: Locale;
}) {
  const dict = getDictionary(locale);
  const MONTH_NAMES = dict.datePicker.monthNames;
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const min = parseISODate(minDate);
  const years = [min.year, min.year + 1, min.year + 2];
  // Keep the initial date within the pickable range (ISO strings compare
  // lexicographically) so `years.indexOf(initial.year)` is always found,
  // instead of silently mixing a clamped year with an unclamped month/day.
  const maxDate = `${years[years.length - 1]}-12-31`;
  const clampedDefaultDate =
    defaultDate < minDate ? minDate : defaultDate > maxDate ? maxDate : defaultDate;
  const initial = parseISODate(clampedDefaultDate);

  const [monthIdx, setMonthIdx] = useState(initial.month);
  const [dayNum, setDayNum] = useState(initial.day);
  const [yearIdx, setYearIdx] = useState(years.indexOf(initial.year));

  const year = years[yearIdx];

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  // Given a candidate month/year, clamp `dayNum` so it never points past
  // the end of that month or before the minimum allowed date.
  const clampDay = (candidateMonth: number, candidateYear: number, candidateDay: number) => {
    const max = daysInMonth(candidateMonth, candidateYear);
    const low = candidateYear === min.year && candidateMonth === min.month ? min.day : 1;
    return Math.min(max, Math.max(low, candidateDay));
  };

  const handleYearChange = (idx: number) => {
    const newYear = years[idx];
    const newMonth = newYear === min.year && monthIdx < min.month ? min.month : monthIdx;
    setYearIdx(idx);
    if (newMonth !== monthIdx) setMonthIdx(newMonth);
    setDayNum(clampDay(newMonth, newYear, dayNum));
  };

  const handleMonthChange = (idx: number) => {
    setMonthIdx(idx);
    setDayNum(clampDay(idx, year, dayNum));
  };

  const maxDay = daysInMonth(monthIdx, year);
  const minDayAllowed = year === min.year && monthIdx === min.month ? min.day : 1;
  const days = Array.from(
    { length: maxDay - minDayAllowed + 1 },
    (_, i) => i + minDayAllowed
  );
  const dayIdx = Math.max(0, days.indexOf(dayNum));

  const value = `${year}-${pad2(monthIdx + 1)}-${pad2(dayNum)}`;
  const label = `${MONTH_NAMES[monthIdx]} ${dayNum}, ${year}`;

  useEffect(() => {
    onChange?.(value);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <div ref={rootRef} className="relative">
      <label className="sr-only" htmlFor={`${name}_button`}>
        {dict.datePicker.dateLabel}
      </label>
      <input type="hidden" name={name} value={value} />
      <button
        id={`${name}_button`}
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full border border-[#c9beac] bg-transparent px-5 py-4 text-left font-sans text-base tabular-nums text-[#1a1512] outline-none focus:border-[#b4976a]"
      >
        {label}
      </button>

      {open && (
        <div className="absolute left-0 top-full z-10 mt-1 flex justify-center gap-1 border border-[#c9beac] bg-[#f6f2ec] px-2 py-2 shadow-lg">
          <div className="pointer-events-none absolute left-2 right-2 top-1/2 h-9 -translate-y-1/2 rounded-sm border-y border-[#b4976a]/50 bg-[#b4976a]/10" />
          <RollingColumn
            options={MONTH_INDICES}
            index={monthIdx}
            onChange={handleMonthChange}
            format={(m) => MONTH_NAMES[m]}
          />
          <RollingColumn
            options={days}
            index={dayIdx}
            onChange={(i) => setDayNum(days[i])}
            width="w-14"
          />
          <RollingColumn
            options={years}
            index={yearIdx}
            onChange={handleYearChange}
            width="w-16"
          />
        </div>
      )}
    </div>
  );
}
