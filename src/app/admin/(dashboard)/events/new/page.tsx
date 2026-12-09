import { EventForm } from "@/components/admin/EventForm";
import { createEvent } from "@/lib/data/event-actions";
import { getEventCategories } from "@/lib/data/event-categories";

export default async function NewEventPage() {
  const categories = await getEventCategories("th");

  return (
    <div>
      <h1 className="font-serif text-3xl text-ivory">เพิ่มอีเวนต์ใหม่</h1>
      <div className="mt-10">
        <EventForm action={createEvent} categories={categories} />
      </div>
    </div>
  );
}
