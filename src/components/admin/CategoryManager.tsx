"use client";

import { useActionState, useEffect, useRef, useState, useTransition } from "react";
import { inputClass } from "./FormField";
import { LanguageTabs } from "./LanguageTabs";

interface CategoryDef {
  id: string;
  label: string;
  labelTh: string;
  sortOrder: number;
}

interface CreateCategoryState {
  error: string | null;
  category?: CategoryDef;
}

export function CategoryManager({
  categories,
  createAction: createActionProp,
  renameAction,
  deleteAction,
  reorderAction,
  addPlaceholder = "เช่น Mocktails",
}: {
  categories: CategoryDef[];
  createAction: (
    prevState: CreateCategoryState,
    formData: FormData
  ) => Promise<CreateCategoryState>;
  renameAction: (id: string, fields: { label: string; labelTh: string }) => void | Promise<void>;
  deleteAction: (id: string) => Promise<{ error: string | null }>;
  reorderAction: (orderedIds: string[]) => void | Promise<void>;
  addPlaceholder?: string;
}) {
  const [createState, createAction, createPending] = useActionState(createActionProp, {
    error: null,
  });
  const [list, setList] = useState(categories);
  const [deleteError, setDeleteError] = useState<Record<string, string>>({});
  const [, startTransition] = useTransition();
  const addFormRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (createState.category) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing local list with the server action's result, not derivable during render
      setList((prev) => [...prev, createState.category!]);
      addFormRef.current?.reset();
    }
  }, [createState]);

  const move = (index: number, direction: -1 | 1) => {
    const next = [...list];
    const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setList(next);
    startTransition(() => {
      reorderAction(next.map((c) => c.id));
    });
  };

  const handleRename = (id: string, field: "label" | "labelTh", value: string) => {
    setList((prev) => prev.map((c) => (c.id === id ? { ...c, [field]: value } : c)));
  };

  const handleRenameCommit = (id: string) => {
    const current = list.find((c) => c.id === id);
    if (!current) return;
    startTransition(() => {
      renameAction(id, { label: current.label, labelTh: current.labelTh });
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("ลบหมวดหมู่นี้? การลบจะย้อนกลับไม่ได้")) return;
    const result = await deleteAction(id);
    if (result.error) {
      setDeleteError((prev) => ({ ...prev, [id]: result.error! }));
    } else {
      setList((prev) => prev.filter((c) => c.id !== id));
      setDeleteError((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }
  };

  return (
    <div className="flex max-w-xl flex-col gap-10">
      <div>
        <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-brass">
          หมวดหมู่ที่มีอยู่
        </p>
        <div className="mt-4 flex flex-col divide-y divide-walnut/40 border-y border-walnut/40">
          {list.length === 0 && (
            <p className="py-6 font-sans text-sm text-taupe">ยังไม่มีหมวดหมู่</p>
          )}
          {list.map((cat, i) => (
            <div key={cat.id} className="flex flex-col gap-3 py-4">
              <div className="flex items-start gap-3">
                <div className="flex flex-col pt-2.5">
                  <button
                    type="button"
                    onClick={() => move(i, -1)}
                    disabled={i === 0}
                    className="font-sans text-xs text-taupe transition-colors hover:text-cream disabled:opacity-20"
                    aria-label="เลื่อนขึ้น"
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    onClick={() => move(i, 1)}
                    disabled={i === list.length - 1}
                    className="font-sans text-xs text-taupe transition-colors hover:text-cream disabled:opacity-20"
                    aria-label="เลื่อนลง"
                  >
                    ↓
                  </button>
                </div>
                <div className="flex-1">
                  <LanguageTabs
                    en={
                      <input
                        defaultValue={cat.label}
                        onChange={(e) => handleRename(cat.id, "label", e.target.value)}
                        onBlur={() => handleRenameCommit(cat.id)}
                        className={inputClass}
                      />
                    }
                    th={
                      <input
                        defaultValue={cat.labelTh}
                        onChange={(e) => handleRename(cat.id, "labelTh", e.target.value)}
                        onBlur={() => handleRenameCommit(cat.id)}
                        className={inputClass}
                      />
                    }
                  />
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(cat.id)}
                  className="shrink-0 pt-2.5 font-sans text-[11px] uppercase tracking-[0.18em] text-taupe transition-colors hover:text-[#a5433a]"
                >
                  ลบ
                </button>
              </div>
              {deleteError[cat.id] && (
                <p className="pl-9 font-sans text-xs text-[#a5433a]">{deleteError[cat.id]}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      <div>
        <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-brass">
          เพิ่มหมวดหมู่
        </p>
        <form ref={addFormRef} action={createAction} className="mt-4 flex flex-col gap-3">
          <div className="flex items-start gap-3">
            <input
              name="label"
              placeholder={addPlaceholder}
              required
              className={inputClass}
            />
            <input
              name="label_th"
              placeholder="ชื่อภาษาไทย"
              className={inputClass}
            />
            <button
              type="submit"
              disabled={createPending}
              className="shrink-0 border border-brass/60 px-5 py-2.5 font-sans text-xs uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-brass/10 disabled:opacity-50"
            >
              {createPending ? "กำลังเพิ่ม…" : "เพิ่ม"}
            </button>
          </div>
        </form>
        {createState.error && (
          <p className="mt-2 font-sans text-xs text-[#a5433a]">{createState.error}</p>
        )}
      </div>
    </div>
  );
}
