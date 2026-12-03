"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { signOut } from "@/lib/supabase/auth-actions";
import { createClient } from "@/lib/supabase/client";

const GROUPS = [
  {
    heading: "Content",
    links: [
      { href: "/admin", label: "Overview", hint: "Quick stats" },
      { href: "/admin/reservations", label: "Reservations", hint: "Table requests" },
      { href: "/admin/homepage", label: "Homepage", hint: "Text & images" },
      { href: "/admin/story", label: "Story Page", hint: "Text & images" },
      { href: "/admin/menu", label: "Menu", hint: "Drinks & prices" },
      { href: "/admin/categories", label: "Menu Categories", hint: "Menu tabs" },
      { href: "/admin/events", label: "Events", hint: "What's on" },
      { href: "/admin/events/categories", label: "Event Categories", hint: "Event tabs" },
    ],
  },
  {
    heading: "Site",
    links: [
      { href: "/admin/media", label: "Media", hint: "Photo uploads" },
      { href: "/admin/settings", label: "Settings", hint: "Contact & hours" },
    ],
  },
];

const ALL_LINKS = GROUPS.flatMap((group) => group.links);

interface ReservationToast {
  id: string;
  name: string;
  date: string;
  time: string;
  partySize: number;
}

// Reused across chimes instead of a fresh AudioContext each time — browsers
// cap how many contexts can exist at once, and a new one always starts
// "suspended" until explicitly resumed.
let chimeCtx: AudioContext | null = null;

// A short chime, synthesized rather than loaded as an audio file so a
// brand-new reservation can be heard with zero extra assets.
function playChime() {
  try {
    if (!chimeCtx) chimeCtx = new AudioContext();
    const ctx = chimeCtx;
    const fire = () => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    };
    // A fresh AudioContext starts "suspended" until resumed after a user
    // gesture — without this it schedules silently and nothing is heard.
    if (ctx.state === "suspended") {
      ctx.resume().then(fire);
    } else {
      fire();
    }
  } catch {
    // Browsers can block audio (autoplay policy) — the badge/toast still work without it.
  }
}

export function AdminSidebar({
  email,
  initialPendingReservations = 0,
}: {
  email?: string;
  initialPendingReservations?: number;
}) {
  const pathname = usePathname();
  const [pendingCount, setPendingCount] = useState(initialPendingReservations);
  const [toasts, setToasts] = useState<ReservationToast[]>([]);

  // Try to unlock the chime the instant this page mounts, with no click
  // needed: signing in already involved clicking "Sign In", and that click's
  // page-activation carries over through the redirect into /admin (it's a
  // soft, same-document navigation) — so the browser usually still counts
  // it as "the user interacted with this page" and allows audio right away.
  useEffect(() => {
    try {
      if (!chimeCtx) chimeCtx = new AudioContext();
      if (chimeCtx.state === "suspended") chimeCtx.resume().catch(() => {});
    } catch {
      // Ignored — the click/keypress fallback below will unlock it instead.
    }
  }, []);

  // Fallback for sessions where that doesn't carry over (e.g. /admin was
  // opened fresh from a bookmark/address bar, with no click yet on this
  // page) — unlocks on the first click/keypress anywhere in admin instead.
  useEffect(() => {
    const unlock = () => {
      try {
        if (!chimeCtx) chimeCtx = new AudioContext();
        if (chimeCtx.state === "suspended") chimeCtx.resume();
      } catch {
        // Ignored — playChime() will just try again (and no-op) next time.
      }
    };
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, []);

  // Longest matching href wins, so a nested route like /admin/events/categories
  // only lights up that link, not its /admin/events parent too.
  const activeHref = ALL_LINKS.filter((link) =>
    link.href === "/admin" ? pathname === "/admin" : pathname.startsWith(link.href)
  ).sort((a, b) => b.href.length - a.href.length)[0]?.href;

  // Lives in the sidebar (not the Reservations page itself) so the badge/toast/chime
  // fire no matter which admin page is open — this layout is mounted on all of them.
  useEffect(() => {
    const supabase = createClient();
    let channel: ReturnType<typeof supabase.channel> | null = null;
    let cancelled = false;

    (async () => {
      // RLS only lets the `authenticated` role read reservations, and a
      // realtime channel joins as the public `anon` role until its JWT is
      // attached — subscribing before that finishes looks "connected" but
      // silently receives nothing. Await the session and set it explicitly
      // first so the channel always joins already-authenticated.
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();
      console.log("[reservations-realtime] session found:", !!session, sessionError);
      if (cancelled) return;
      if (session) supabase.realtime.setAuth(session.access_token);

      channel = supabase
        .channel("admin-reservations-watch")
        .on(
          "postgres_changes",
          { event: "INSERT", schema: "public", table: "reservations" },
          (payload) => {
            const row = payload.new as {
              id: string;
              name: string;
              date: string;
              time: string;
              party_size: number;
              status: string;
            };
            if (row.status !== "pending") return;
            setPendingCount((c) => c + 1);
            setToasts((prev) => [
              ...prev,
              { id: row.id, name: row.name, date: row.date, time: row.time, partySize: row.party_size },
            ]);
            playChime();
            setTimeout(() => {
              setToasts((prev) => prev.filter((t) => t.id !== row.id));
            }, 10000);
          }
        )
        .on(
          "postgres_changes",
          { event: "UPDATE", schema: "public", table: "reservations" },
          (payload) => {
            const wasPending = (payload.old as { status?: string }).status === "pending";
            const isPending = (payload.new as { status: string }).status === "pending";
            if (wasPending && !isPending) setPendingCount((c) => Math.max(0, c - 1));
            if (!wasPending && isPending) setPendingCount((c) => c + 1);
          }
        )
        .on(
          "postgres_changes",
          { event: "DELETE", schema: "public", table: "reservations" },
          (payload) => {
            if ((payload.old as { status?: string }).status === "pending") {
              setPendingCount((c) => Math.max(0, c - 1));
            }
          }
        )
        .subscribe((status, err) => {
          console.log("[reservations-realtime] channel status:", status, err);
        });
    })();

    return () => {
      cancelled = true;
      if (channel) supabase.removeChannel(channel);
    };
  }, []);

  return (
    <aside className="flex min-h-screen w-full flex-col justify-between border-r border-walnut/50 bg-chocolate p-6 md:w-60">
      <div>
        <Link href="/admin" className="font-serif text-lg tracking-[0.08em] text-ivory">
          FREEMIND <span className="text-brass">BKK</span>
        </Link>
        <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.2em] text-taupe">
          Admin
        </p>

        <nav className="mt-10 flex flex-col gap-8">
          {GROUPS.map((group) => (
            <div key={group.heading}>
              <p className="px-3 font-sans text-[10px] uppercase tracking-[0.24em] text-taupe/70">
                {group.heading}
              </p>
              <div className="mt-2 flex flex-col gap-1">
                {group.links.map((link) => {
                  const active = link.href === activeHref;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`flex items-baseline justify-between gap-3 rounded-sm px-3 py-2 transition-colors ${
                        active ? "bg-espresso" : "hover:bg-espresso/40"
                      }`}
                    >
                      <span
                        className={`flex items-center gap-2 font-sans text-xs uppercase tracking-[0.18em] ${
                          active ? "text-ivory" : "text-cream"
                        }`}
                      >
                        {link.label}
                        {link.href === "/admin/reservations" && pendingCount > 0 && (
                          <span className="rounded-full bg-[#a5433a] px-1.5 py-0.5 font-sans text-[9px] font-semibold normal-case tracking-normal text-white">
                            {pendingCount}
                          </span>
                        )}
                      </span>
                      <span className="font-sans text-[10px] text-taupe/70">{link.hint}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      <div className="flex flex-col gap-3 border-t border-walnut/40 pt-4">
        {email && <p className="truncate font-sans text-[11px] text-taupe">{email}</p>}
        <Link
          href="/"
          target="_blank"
          className="font-sans text-[11px] uppercase tracking-[0.18em] text-taupe transition-colors hover:text-cream"
        >
          ← View site
        </Link>
        <form action={signOut}>
          <button
            type="submit"
            className="font-sans text-[11px] uppercase tracking-[0.18em] text-taupe transition-colors hover:text-cream"
          >
            Sign out
          </button>
        </form>
      </div>

      {toasts.length > 0 && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
          {toasts.map((toast) => (
            <Link
              key={toast.id}
              href="/admin/reservations"
              onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
              className="block w-72 border border-brass/50 bg-espresso px-4 py-3 shadow-lg transition-colors hover:border-brass"
            >
              <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-brass">
                New Reservation
              </p>
              <p className="mt-1 font-sans text-sm text-ivory">
                {toast.name} · {toast.partySize} {toast.partySize === 1 ? "person" : "people"}
              </p>
              <p className="font-sans text-xs text-taupe">
                {toast.date} at {toast.time}
              </p>
            </Link>
          ))}
        </div>
      )}
    </aside>
  );
}
