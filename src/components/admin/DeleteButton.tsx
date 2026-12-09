"use client";

export function DeleteButton({
  action,
  confirmMessage = "ลบรายการนี้? การลบจะย้อนกลับไม่ได้",
}: {
  action: () => void;
  confirmMessage?: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(confirmMessage)) e.preventDefault();
      }}
    >
      <button
        type="submit"
        className="font-sans text-[11px] uppercase tracking-[0.18em] text-taupe transition-colors hover:text-[#a5433a]"
      >
        ลบ
      </button>
    </form>
  );
}
