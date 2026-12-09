import { getStoryContentAdmin } from "@/lib/data/story";
import { StoryForm } from "@/components/admin/StoryForm";

export default async function AdminStoryPage() {
  const content = await getStoryContentAdmin();

  return (
    <div>
      <h1 className="font-serif text-3xl text-ivory">หน้า Story</h1>
      <p className="mt-2 max-w-lg font-sans text-sm text-taupe">
        ข้อความเปิดและหัวข้อแบบข้อความคู่รูปภาพทุกหัวข้อในหน้า Story ตามลำดับ
      </p>
      <div className="mt-10">
        <StoryForm content={content} />
      </div>
    </div>
  );
}
