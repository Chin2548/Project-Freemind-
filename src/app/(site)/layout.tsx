import { getSiteSettings } from "@/lib/data/settings";
import { getLocale } from "@/lib/locale";
import { AgeGate } from "@/components/AgeGate";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/CustomCursor";
import { LiveTime } from "@/components/LiveTime";
import { SoundToggle } from "@/components/SoundToggle";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [settings, locale] = await Promise.all([getSiteSettings(), getLocale()]);

  return (
    <div className="relative">
      <AgeGate locale={locale} />
      <CustomCursor />
      <Navbar locale={locale} />
      <main>{children}</main>
      <Footer settings={settings} locale={locale} />

      <div className="pointer-events-none fixed bottom-6 left-6 z-40 hidden items-center gap-4 md:flex">
        <LiveTime
          locale={locale}
          className="pointer-events-auto font-sans text-[10px] uppercase tracking-[0.28em] text-taupe/70"
        />
      </div>
      <div className="pointer-events-none fixed bottom-6 right-6 z-40 hidden md:flex">
        <div className="pointer-events-auto">
          <SoundToggle />
        </div>
      </div>
    </div>
  );
}
