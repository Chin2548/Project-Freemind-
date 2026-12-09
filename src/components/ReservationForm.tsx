"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import {
  createReservation,
  getAvailableTables,
  type ReservationFormState,
} from "@/lib/data/reservation-actions";
import { getBusinessHours } from "@/lib/business-hours";
import { RollingDatePicker } from "@/components/RollingDatePicker";
import { RollingTimePicker } from "@/components/RollingTimePicker";
import type { OpeningHoursEntry } from "@/lib/types";

const boxClass =
  "w-full border border-[#c9beac] bg-transparent px-5 py-4 font-sans text-base text-[#1a1512] outline-none focus:border-[#b4976a] appearance-none";
// Numeric fields (date, time, phone) add tabular figures so digits stay
// fixed-width and line up cleanly as they change.
const numericBoxClass =
  "w-full border border-[#c9beac] bg-transparent px-5 py-4 font-sans text-base tabular-nums text-[#1a1512] outline-none focus:border-[#b4976a] appearance-none";

const initialState: ReservationFormState = { error: null };

const MAX_PARTY_SIZE = 4; // Largest physical table seats 4.
const PARTY_SIZES = Array.from({ length: MAX_PARTY_SIZE }, (_, i) => i + 1);
const TOTAL_TABLES = 5; // Keep in sync with MAX_TABLES_PER_SLOT in reservation-actions.ts.

interface ReviewData {
  name: string;
  phone: string;
  date: string;
  time: string;
  partySize: string;
}

function formatReviewDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-[#c9beac]/50 pb-2">
      <dt className="font-sans text-xs uppercase tracking-[0.12em] text-[#6b6055]">{label}</dt>
      <dd className="font-sans text-sm font-medium text-[#1a1512]">{value}</dd>
    </div>
  );
}

function PartySizeField() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(1);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <div ref={rootRef} className="relative">
      <label className="sr-only" htmlFor="party_size_button">
        Party Size
      </label>
      <input type="hidden" name="party_size" value={value} />
      <button
        id="party_size_button"
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`${boxClass} text-left`}
      >
        <span className="font-sans tabular-nums">{value}</span>{" "}
        {value === 1 ? "Person" : "People"}
      </button>

      {open && (
        <ul className="absolute left-0 right-0 top-full z-10 mt-1 max-h-56 overflow-y-auto border border-[#c9beac] bg-[#f6f2ec] shadow-lg">
          {PARTY_SIZES.map((n) => (
            <li key={n}>
              <button
                type="button"
                onClick={() => {
                  setValue(n);
                  setOpen(false);
                }}
                className="block w-full px-5 py-2.5 text-left text-base text-[#1a1512] transition-colors hover:bg-[#e9e2d6]"
              >
                <span className="font-sans tabular-nums">{n}</span>{" "}
                {n === 1 ? "Person" : "People"}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function ReservationForm({
  today,
  openingHours,
}: {
  today: string;
  openingHours: OpeningHoursEntry[];
}) {
  const [state, formAction, pending] = useActionState(createReservation, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const [review, setReview] = useState<ReviewData | null>(null);
  const [selectedDate, setSelectedDate] = useState(today);
  const [selectedTime, setSelectedTime] = useState("19:00");
  const [availableTables, setAvailableTables] = useState<number | null>(null);
  const businessHours = getBusinessHours(selectedDate, openingHours);

  useEffect(() => {
    let cancelled = false;
    getAvailableTables(selectedDate, selectedTime).then((count) => {
      if (!cancelled) setAvailableTables(count);
    });
    return () => {
      cancelled = true;
    };
  }, [selectedDate, selectedTime]);

  const handleReviewClick = () => {
    const form = formRef.current;
    if (!form || !form.reportValidity()) return;
    const data = new FormData(form);
    setReview({
      name: String(data.get("name") ?? ""),
      phone: String(data.get("phone") ?? ""),
      date: String(data.get("date") ?? ""),
      time: String(data.get("time") ?? ""),
      partySize: String(data.get("party_size") ?? "1"),
    });
  };

  const handleConfirm = () => {
    setReview(null);
    formRef.current?.requestSubmit();
  };

  if (state.success) {
    return (
      <div className="border border-[#c9beac] bg-white/40 px-6 py-10 text-center">
        <p className="font-sans text-xs uppercase tracking-[0.28em] text-[#b4976a]">
          Request Sent
        </p>
        <h2 className="mt-4 text-3xl uppercase text-[#1a1512]">
          We&apos;ll see you soon.
        </h2>
        <p className="mx-auto mt-4 max-w-sm font-sans text-sm leading-relaxed text-[#6b6055]">
          Your table request has been sent. We&apos;ll call or message you
          shortly to confirm.
        </p>
      </div>
    );
  }

  return (
    <>
    <form ref={formRef} action={formAction} className="flex flex-col items-center gap-4">
      <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
        <PartySizeField />

        <RollingDatePicker
          name="date"
          defaultDate={today}
          minDate={today}
          onChange={setSelectedDate}
        />

        <RollingTimePicker
          name="time"
          defaultTime="19:00"
          minTime={businessHours.open}
          maxTime={businessHours.close}
          onChange={setSelectedTime}
        />
      </div>

      <div className="flex w-full items-center gap-3">
        <div className="flex shrink-0 gap-1.5">
          {Array.from({ length: TOTAL_TABLES }).map((_, i) => (
            <span
              key={i}
              className={`h-2 w-2 rounded-full transition-colors ${
                availableTables !== null && i < availableTables
                  ? "bg-[#b4976a]"
                  : "bg-[#c9beac]/50"
              }`}
            />
          ))}
        </div>
        <p className="font-sans text-xs text-[#6b6055]">
          {availableTables === null
            ? "Checking table availability…"
            : availableTables > 0
              ? `${availableTables} of ${TOTAL_TABLES} tables confirmed available at this time`
              : "No tables confirmed yet at this time — send a request and we'll reach out"}
        </p>
      </div>

      <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="sr-only" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            placeholder="Full Name"
            className={`${boxClass} placeholder:text-[#8a8072]`}
          />
        </div>
        <div>
          <label className="sr-only" htmlFor="phone">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            pattern="\d{10}"
            title="Enter a 10-digit phone number"
            placeholder="Phone Number"
            onChange={(e) => {
              e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10);
            }}
            className={`${numericBoxClass} placeholder:text-[#8a8072]`}
          />
        </div>
      </div>

      {state.error && <p className="font-sans text-xs text-[#a5433a]">{state.error}</p>}

      <button
        type="button"
        onClick={handleReviewClick}
        disabled={pending}
        className="mt-6 bg-[#b4976a] px-10 py-4 text-base font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
        style={{ clipPath: "polygon(16px 0, 100% 0, 100% 100%, 0 100%, 0 16px)" }}
      >
        {pending ? "Sending…" : "Book Now"}
      </button>
    </form>

    {review && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
        <div className="w-full max-w-sm border border-[#c9beac] bg-[#f6f2ec] p-6">
          <p className="font-sans text-xs uppercase tracking-[0.28em] text-[#b4976a]">
            Please Confirm
          </p>
          <h2 className="mt-2 text-2xl uppercase text-[#1a1512]">Review Your Request</h2>
          <dl className="mt-6 flex flex-col gap-3">
            <ReviewRow label="Name" value={review.name} />
            <ReviewRow label="Phone" value={review.phone} />
            <ReviewRow label="Date" value={formatReviewDate(review.date)} />
            <ReviewRow label="Time" value={review.time} />
            <ReviewRow
              label="Party Size"
              value={`${review.partySize} ${review.partySize === "1" ? "Person" : "People"}`}
            />
          </dl>
          <div className="mt-8 flex gap-3">
            <button
              type="button"
              onClick={() => setReview(null)}
              className="flex-1 border border-[#c9beac] px-5 py-3 font-sans text-sm uppercase tracking-[0.12em] text-[#1a1512] transition-colors hover:bg-[#e9e2d6]"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              className="flex-1 bg-[#b4976a] px-5 py-3 font-sans text-sm uppercase tracking-[0.12em] text-white transition-opacity hover:opacity-90"
            >
              Confirm &amp; Send
            </button>
          </div>
        </div>
      </div>
    )}
    </>
  );
}
