"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useScrollLock } from "@/lib/useScrollLock";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/locale";

const MIN_AGE = 20;
const STORAGE_KEY = "freemind-age-verified";
const VERIFIED_FOR_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

function readStoredVerification(): boolean {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    const verifiedAt = Number(raw);
    return Number.isFinite(verifiedAt) && Date.now() - verifiedAt < VERIFIED_FOR_MS;
  } catch {
    // Storage blocked (private mode, cookies disabled, etc.) — fail safe by
    // asking again rather than silently skipping the legal gate.
    return false;
  }
}

function storeVerification() {
  try {
    localStorage.setItem(STORAGE_KEY, String(Date.now()));
  } catch {
    // Nothing we can do if storage is blocked; the gate will just show
    // again next visit.
  }
}

export function AgeGate({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const [visible, setVisible] = useState(false);
  const [declined, setDeclined] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!readStoredVerification()) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time check of browser-only storage on mount, SSR-safe default above
      setVisible(true);
    }
  }, []);

  useScrollLock(visible);

  useEffect(() => {
    if (!declined) return;
    const timer = setTimeout(() => {
      window.location.href = "https://www.google.com";
    }, 2200);
    return () => clearTimeout(timer);
  }, [declined]);

  useEffect(() => {
    // Focus the dialog itself, not a button — moving focus straight onto
    // "Yes" paints its focus ring the instant the gate opens, which reads
    // as a stray border rather than a real keyboard-focus state.
    if (visible) dialogRef.current?.focus();
  }, [visible]);

  const handleConfirm = () => {
    storeVerification();
    setVisible(false);
  };

  const fadeDuration = shouldReduceMotion ? 0.01 : 0.3;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: fadeDuration }}
          className="fixed inset-0 z-[300] flex items-center justify-center bg-black/35 px-6 outline-none backdrop-blur-[6px] [-webkit-backdrop-filter:blur(6px)]"
          role="dialog"
          aria-modal="true"
          aria-label="Age verification"
          tabIndex={-1}
          ref={dialogRef}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: fadeDuration }}
            className="w-full max-w-[380px] rounded-lg bg-[#faf7f2]/90 px-7 py-9 text-center shadow-[0_12px_40px_-8px_rgba(0,0,0,0.35)] backdrop-blur-md [-webkit-backdrop-filter:blur(12px)]"
          >
            {declined ? (
              <p className="font-sans text-sm leading-relaxed text-[#140e0a]">
                {dict.ageGate.declinedMessage}
              </p>
            ) : (
              <>
                {/* The source mark is white-on-transparent (made to sit on a
                    dark surface); inverting it renders dark strokes so it
                    reads clearly on this light card instead. */}
                <div className="mx-auto mb-5 flex justify-center invert">
                  <Image src="/images/freemind-mark.png" alt="Freemind BKK" width={56} height={76} priority />
                </div>

                <p className="text-[23px] font-light leading-snug text-[#140e0a]">
                  {dict.ageGate.question(MIN_AGE)}
                </p>
                <p className="mt-3 font-sans text-sm text-[#6f6154]">
                  {dict.ageGate.notice}
                </p>

                <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleConfirm}
                    className="w-28 rounded-md border border-[#9c824f] bg-brass px-6 py-3 font-sans text-sm font-medium text-[#140e0a] transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
                  >
                    {dict.ageGate.yes}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeclined(true)}
                    className="w-28 rounded-md border border-[#c9beac] px-6 py-3 font-sans text-sm text-[#6f6154] transition-colors hover:border-[#a8977e] hover:text-[#140e0a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
                  >
                    {dict.ageGate.no}
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
