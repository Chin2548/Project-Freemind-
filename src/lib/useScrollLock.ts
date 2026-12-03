"use client";

import { useEffect } from "react";

// Reference-counted so multiple overlays (e.g. the age gate and the entry
// screen) can each hold a lock independently — releasing one doesn't
// re-enable scrolling while another overlay still needs it locked.
let lockCount = 0;

export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;

    lockCount += 1;
    document.body.style.overflow = "hidden";

    return () => {
      lockCount = Math.max(0, lockCount - 1);
      if (lockCount === 0) {
        document.body.style.overflow = "";
      }
    };
  }, [locked]);
}
