import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function SiteLoading() {
  const dict = getDictionary(await getLocale());
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
      <p className="font-sans text-[10px] uppercase tracking-[0.32em] text-taupe">
        {dict.errors.loading}
      </p>
      <span className="h-px w-16 animate-pulse bg-brass/60" />
    </div>
  );
}
