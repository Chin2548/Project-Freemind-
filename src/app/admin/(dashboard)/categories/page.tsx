import { getMenuCategoriesAdmin } from "@/lib/data/categories";
import {
  createCategory,
  deleteCategory,
  renameCategory,
  reorderCategories,
} from "@/lib/data/category-actions";
import { CategoryManager } from "@/components/admin/CategoryManager";

export default async function AdminCategoriesPage() {
  const categories = await getMenuCategoriesAdmin();

  return (
    <div>
      <h1 className="font-serif text-3xl text-ivory">หมวดหมู่เมนู</h1>
      <p className="mt-2 max-w-lg font-sans text-sm text-taupe">
        แท็บที่แสดงบนหน้าเมนู เรียงตามลำดับนี้ ลากลำดับด้วยปุ่มลูกศร
        แก้ชื่อได้ทันที หรือเพิ่มหมวดหมู่ใหม่ด้านล่าง
      </p>
      <div className="mt-10">
        <CategoryManager
          categories={categories}
          createAction={createCategory}
          renameAction={renameCategory}
          deleteAction={deleteCategory}
          reorderAction={reorderCategories}
          addPlaceholder="เช่น Mocktails"
        />
      </div>
    </div>
  );
}
