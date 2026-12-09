import Image from "next/image";
import Link from "next/link";
import { getAllEventsAdmin } from "@/lib/data/events";
import { getEventCategories } from "@/lib/data/event-categories";
import { deleteEvent } from "@/lib/data/event-actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { formatEventDate } from "@/lib/utils";

export default async function AdminEventsPage() {
  const [events, categories] = await Promise.all([
    getAllEventsAdmin(),
    getEventCategories("th"),
  ]);
  const labelFor = (id: string) => categories.find((c) => c.id === id)?.label ?? id;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-3xl text-ivory">อีเวนต์</h1>
        <div className="flex items-center gap-5">
          <Link
            href="/admin/events/categories"
            className="font-sans text-[11px] uppercase tracking-[0.18em] text-taupe transition-colors hover:text-cream"
          >
            จัดการหมวดหมู่
          </Link>
          <Link
            href="/admin/events/new"
            className="border border-brass/60 px-4 py-2 font-sans text-xs uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-brass/10"
          >
            + เพิ่มอีเวนต์
          </Link>
        </div>
      </div>

      <div className="mt-10 flex flex-col divide-y divide-walnut/40 border-t border-walnut/40">
        {events.length === 0 && (
          <p className="py-8 font-sans text-sm text-taupe">
            ยังไม่มีอีเวนต์ สร้างรายการแรกได้เลย
          </p>
        )}
        {events.map((event) => {
          const d = formatEventDate(event.date);
          return (
            <div key={event.id} className="flex items-center gap-4 py-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden border border-walnut bg-espresso">
                {event.imageUrl && (
                  <Image src={event.imageUrl} alt="" fill unoptimized className="object-cover" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-serif text-lg text-ivory">{event.title}</p>
                <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.16em] text-taupe">
                  {d.full} · {labelFor(event.category)}
                  {!event.published && " · ไม่เผยแพร่"}
                  {event.featured && " · แนะนำ"}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-5">
                <Link
                  href={`/admin/events/${event.id}`}
                  className="font-sans text-[11px] uppercase tracking-[0.18em] text-taupe transition-colors hover:text-cream"
                >
                  แก้ไข
                </Link>
                <DeleteButton action={deleteEvent.bind(null, event.id)} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
