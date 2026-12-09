import { getHomepageContentAdmin } from "@/lib/data/homepage";
import { HomepageForm } from "@/components/admin/HomepageForm";

export default async function AdminHomepagePage() {
  const content = await getHomepageContentAdmin();

  return (
    <div>
      <h1 className="font-serif text-3xl text-ivory">หน้าแรก</h1>
      <p className="mt-2 max-w-lg font-sans text-sm text-taupe">
        พาดหัว ข้อความ และรูปภาพพื้นหลังทุกส่วนของหน้าแรก แบ่งเป็นหมวดหมู่
        คลิกเพื่อขยายแต่ละส่วน
      </p>
      <div className="mt-10">
        <HomepageForm content={content} />
      </div>
    </div>
  );
}
