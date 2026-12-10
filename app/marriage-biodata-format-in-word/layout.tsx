import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Marriage Biodata Format in Word vs Editable Online PDF Maker",
  description:
    "Searching for a marriage biodata format in Word? Learn why mobile-friendly, locked-margin online PDF templates look cleaner on WhatsApp than .doc files.",
  path: "/marriage-biodata-format-in-word",
  keywords: [
    "marriage biodata format in word",
    "marriage biodata doc",
    "editable marriage biodata",
    "word biodata alternative",
  ],
  ogImage: "/images/marriage-biodata-hero.png",
});

export default function MarriageBiodataInWordLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
