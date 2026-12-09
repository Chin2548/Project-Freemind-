import { getEventCategoriesAdmin } from "@/lib/data/event-categories";
import {
  createEventCategory,
  deleteEventCategory,
  renameEventCategory,
  reorderEventCategories,
} from "@/lib/data/event-category-actions";
import { CategoryManager } from "@/components/admin/CategoryManager";

export default async function AdminEventCategoriesPage() {
  const categories = await getEventCategoriesAdmin();

  return (
    <div>
      <h1 className="font-serif text-3xl text-ivory">หมวดหมู่อีเวนต์</h1>
      <p className="mt-2 max-w-lg font-sans text-sm text-taupe">
        แท็บที่แสดงบนหน้าอีเวนต์ เรียงตามลำดับนี้ ลากลำดับด้วยปุ่มลูกศร
        แก้ชื่อได้ทันที หรือเพิ่มหมวดหมู่ใหม่ด้านล่าง
      </p>
      <div className="mt-10">
        <CategoryManager
          categories={categories}
          createAction={createEventCategory}
          renameAction={renameEventCategory}
          deleteAction={deleteEventCategory}
          reorderAction={reorderEventCategories}
          addPlaceholder="เช่น Pop-up"
        />
      </div>
    </div>
  );
}
