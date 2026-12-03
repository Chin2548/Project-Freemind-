import { getFeaturedMenuItems } from "@/lib/data/menu";
import { getUpcomingEvents } from "@/lib/data/events";
import { getEventCategories } from "@/lib/data/event-categories";
import { getSiteSettings } from "@/lib/data/settings";
import { getHomepageContent } from "@/lib/data/homepage";
import { EntryScreen } from "@/components/EntryScreen";
import { Hero } from "@/components/home/Hero";
import { TheSpace } from "@/components/home/TheSpace";
import { Philosophy } from "@/components/home/Philosophy";
import { TheCraft } from "@/components/home/TheCraft";
import { SignatureCocktails } from "@/components/home/SignatureCocktails";
import { WhatsHappening } from "@/components/home/WhatsHappening";
import { TheNight } from "@/components/home/TheNight";
import { FindUsPreview } from "@/components/home/FindUsPreview";
import { ReservationCTA } from "@/components/home/ReservationCTA";

export default async function HomePage() {
  const [settings, featured, events, eventCategories, content] = await Promise.all([
    getSiteSettings(),
    getFeaturedMenuItems(),
    getUpcomingEvents(3),
    getEventCategories(),
    getHomepageContent(),
  ]);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BarOrPub",
    name: settings.barName,
    description:
      "A sophisticated cocktail bar in Bangkok for curious minds, crafted drinks, and intimate nights.",
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address,
      addressLocality: "Bangkok",
      addressCountry: "TH",
    },
    telephone: settings.phone,
    email: settings.email,
    servesCuisine: "Cocktails",
    priceRange: "$$$",
    sameAs: [settings.instagramUrl, settings.facebookUrl, settings.tiktokUrl].filter(Boolean),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <EntryScreen />
      <Hero content={content} />
      <TheSpace content={content} />
      <Philosophy content={content} />
      <TheCraft content={content} />
      <SignatureCocktails
        items={featured}
        label={content.menuSectionLabel}
        headline={content.menuSectionHeadline}
      />
      <WhatsHappening
        events={events}
        categories={eventCategories}
        label={content.eventsSectionLabel}
        headline={content.eventsSectionHeadline}
      />
      <TheNight content={content} />
      <FindUsPreview settings={settings} content={content} />
      <ReservationCTA content={content} />
    </>
  );
}
