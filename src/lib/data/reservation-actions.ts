"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { getBusinessHours, todayInBangkok } from "@/lib/business-hours";
import { getSiteSettings } from "@/lib/data/settings";
import type { ReservationStatus } from "@/lib/types";

// The bar only has this many physical tables, so no more than this many
// reservations can hold the same date + time slot at once.
const MAX_TABLES_PER_SLOT = 5;
// The date picker UI already caps this at 4, but that's only client-side —
// a direct form submission could still carry a larger number.
const MAX_PARTY_SIZE = 4;

export interface ReservationFormState {
  error: string | null;
  success?: boolean;
}

export async function createReservation(
  _prevState: ReservationFormState,
  formData: FormData
): Promise<ReservationFormState> {
  if (!isSupabaseConfigured) {
    return {
      error: "Online booking isn't connected yet. Please call us directly to reserve.",
    };
  }

  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const partySize = Number(formData.get("party_size") ?? 2);
  const date = String(formData.get("date") ?? "");
  const time = String(formData.get("time") ?? "");

  if (!name || !phone || !date || !time) {
    return { error: "Please fill in your name, phone, date, and time." };
  }
  if (!/^\d{10}$/.test(phone)) {
    return { error: "Phone number must be exactly 10 digits." };
  }
  if (!Number.isFinite(partySize) || partySize < 1 || partySize > MAX_PARTY_SIZE) {
    return { error: `Party size must be between 1 and ${MAX_PARTY_SIZE}.` };
  }
  // The date picker UI already clamps to today, but that's only client-side
  // — a direct form submission could still carry a past date.
  const todayStr = todayInBangkok();
  if (date < todayStr) {
    return { error: "Please pick a date that hasn't already passed." };
  }
  // The time picker UI already restricts itself to the bar's opening hours
  // for the chosen date, but that's only client-side — a direct form
  // submission could still carry a time outside business hours.
  const settings = await getSiteSettings();
  const businessHours = getBusinessHours(date, settings.openingHours);
  if (time < businessHours.open || time > businessHours.close) {
    return {
      error: `Please pick a time between ${businessHours.open} and ${businessHours.close} on that date.`,
    };
  }

  // Public submissions can only INSERT (see the RLS policy in schema.sql),
  // so checking how many tables are already taken for this slot needs the
  // admin client to read existing reservations.
  const admin = createAdminClient();
  const { count, error: countError } = await admin
    .from("reservations")
    .select("id", { count: "exact", head: true })
    .eq("date", date)
    .eq("time", time)
    .neq("status", "cancelled");

  if (countError) return { error: "Something went wrong. Please try again." };
  if ((count ?? 0) >= MAX_TABLES_PER_SLOT) {
    return { error: "That time is fully booked. Please pick another time." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("reservations").insert({
    name,
    phone,
    party_size: partySize,
    date,
    time,
  });

  if (error) return { error: "Something went wrong. Please try again." };

  revalidatePath("/admin/reservations");
  return { error: null, success: true };
}

/**
 * Public-facing table availability for a date + time, shown on the
 * reservation form. Counts only `confirmed` reservations (not `pending`
 * ones still awaiting a call back) against the bar's 5 physical tables, so
 * it needs the admin client the same way the overbooking check above does —
 * public visitors have no read access to the reservations table.
 */
export async function getAvailableTables(date: string, time: string): Promise<number> {
  if (!isSupabaseConfigured || !date || !time) return MAX_TABLES_PER_SLOT;

  const admin = createAdminClient();
  const { count, error } = await admin
    .from("reservations")
    .select("id", { count: "exact", head: true })
    .eq("date", date)
    .eq("time", time)
    .eq("status", "confirmed");

  if (error) return MAX_TABLES_PER_SLOT;
  return Math.max(0, MAX_TABLES_PER_SLOT - (count ?? 0));
}

export async function updateReservationStatus(id: string, status: ReservationStatus) {
  const supabase = await createClient();
  await supabase.from("reservations").update({ status }).eq("id", id);
  revalidatePath("/admin/reservations");
}

export async function deleteReservation(id: string) {
  const supabase = await createClient();
  await supabase.from("reservations").delete().eq("id", id);
  revalidatePath("/admin/reservations");
}
