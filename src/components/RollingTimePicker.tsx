"use client";

import { useEffect, useRef, useState } from "react";
import { RollingColumn } from "./RollingColumn";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/locale";

const MINUTES = Array.from({ length: 12 }, (_, i) => i * 5);

function pad2(n: number) {
  return n.toString().padStart(2, "0");
}

function toMinutesOfDay(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

export function RollingTimePicker({
  name,
  defaultTime = "19:00",
  minTime = "00:00",
  maxTime = "23:55",
  onChange,
  locale,
}: {
  name: string;
  // Both in 24h "HH:MM" — Thai convention, no AM/PM.
  defaultTime?: string;
  // Restricts selectable times to this window (e.g. the bar's opening
  // hours for whatever date is currently picked).
  minTime?: string;
  maxTime?: string;
  onChange?: (value: string) => void;
  locale: Locale;
}) {
  const dict = getDictionary(locale);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const minMinutes = toMinutesOfDay(minTime);
  const maxMinutes = toMinutesOfDay(maxTime);
  const minHour = Math.floor(minMinutes / 60);
  const maxHour = Math.floor(maxMinutes / 60);

  const hours = Array.from({ length: maxHour - minHour + 1 }, (_, i) => i + minHour);

  const minutesForHour = (h: number) => {
    let lo = 0;
    let hi = 55;
    if (h === minHour) lo = Math.ceil((minMinutes - h * 60) / 5) * 5;
    if (h === maxHour) hi = Math.floor((maxMinutes - h * 60) / 5) * 5;
    return MINUTES.filter((m) => m >= lo && m <= hi);
  };

  // Snaps a candidate hour/minute to the nearest one actually inside
  // [minTime, maxTime] — used for the initial value and whenever the window
  // itself shifts (e.g. switching to a day with different closing hours).
  const clamp = (candidateHour: number, candidateMinute: number) => {
    const hour = hours.includes(candidateHour)
      ? candidateHour
      : Math.min(maxHour, Math.max(minHour, candidateHour));
    const minutes = minutesForHour(hour);
    if (minutes.length === 0) return { hour, minute: candidateMinute };
    const minute = minutes.includes(candidateMinute)
      ? candidateMinute
      : minutes.reduce((best, m) =>
          Math.abs(m - candidateMinute) < Math.abs(best - candidateMinute) ? m : best
        );
    return { hour, minute };
  };

  const [defH, defM] = defaultTime.split(":").map(Number);
  const initial = clamp(defH, Math.round(defM / 5) * 5);

  const [hour, setHour] = useState(initial.hour);
  const [minute, setMinute] = useState(initial.minute);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  // Re-clamp whenever the allowed window itself changes.
  useEffect(() => {
    const next = clamp(hour, minute);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- re-clamping to a new minTime/maxTime window is external-prop-driven, not derivable during render
    if (next.hour !== hour) setHour(next.hour);
    if (next.minute !== minute) setMinute(next.minute);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [minTime, maxTime]);

  const handleHourChange = (idx: number) => {
    const next = clamp(hours[idx], minute);
    setHour(next.hour);
    setMinute(next.minute);
  };

  const handleMinuteChange = (idx: number) => {
    setMinute(minutesForHour(hour)[idx]);
  };

  const minutes = minutesForHour(hour);
  const hourIdx = Math.max(0, hours.indexOf(hour));
  const minuteIdx = Math.max(0, minutes.indexOf(minute));

  const value24 = `${pad2(hour)}:${pad2(minute)}`;

  useEffect(() => {
    onChange?.(value24);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value24]);

  return (
    <div ref={rootRef} className="relative">
      <label className="sr-only" htmlFor={`${name}_button`}>
        {dict.datePicker.timeLabel}
      </label>
      <input type="hidden" name={name} value={value24} />
      <button
        id={`${name}_button`}
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full border border-[#c9beac] bg-transparent px-5 py-4 text-left font-sans text-base tabular-nums text-[#1a1512] outline-none focus:border-[#b4976a]"
      >
        {value24}
      </button>

      {open && (
        <div className="absolute left-0 top-full z-10 mt-1 flex justify-center gap-1 border border-[#c9beac] bg-[#f6f2ec] px-2 py-2 shadow-lg">
          <div className="pointer-events-none absolute left-2 right-2 top-1/2 h-9 -translate-y-1/2 rounded-sm border-y border-[#b4976a]/50 bg-[#b4976a]/10" />
          <RollingColumn options={hours} index={hourIdx} onChange={handleHourChange} format={pad2} />
          <RollingColumn
            options={minutes}
            index={minuteIdx}
            onChange={handleMinuteChange}
            format={pad2}
          />
        </div>
      )}
    </div>
  );
}
