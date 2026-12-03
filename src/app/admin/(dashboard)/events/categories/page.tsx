import { getEventCategories } from "@/lib/data/event-categories";
import {
  createEventCategory,
  deleteEventCategory,
  renameEventCategory,
  reorderEventCategories,
} from "@/lib/data/event-category-actions";
import { CategoryManager } from "@/components/admin/CategoryManager";

export default async function AdminEventCategoriesPage() {
  const categories = await getEventCategories();

  return (
    <div>
      <h1 className="font-serif text-3xl text-ivory">Event Categories</h1>
      <p className="mt-2 max-w-lg font-sans text-sm text-taupe">
        The filter tabs shown on the Events page, in order. Drag order with
        the arrows, rename in place, or add a new one below.
      </p>
      <div className="mt-10">
        <CategoryManager
          categories={categories}
          createAction={createEventCategory}
          renameAction={renameEventCategory}
          deleteAction={deleteEventCategory}
          reorderAction={reorderEventCategories}
          addPlaceholder="e.g. Pop-up"
        />
      </div>
    </div>
  );
}
