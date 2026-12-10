import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Royal Marriage Biodata Template | Traditional Golden & Maroon Designs",
  description:
    "Create a traditional or royal marriage biodata template online. Golden borders, maroon heritage frames, and free print-ready PDF downloads.",
  path: "/royal-marriage-biodata-template",
  keywords: [
    "royal marriage biodata template",
    "royal marriage biodata design",
    "traditional marriage biodata format",
    "golden marriage biodata template",
  ],
  ogImage: "/images/marriage-biodata-hero.png",
});

export default function RoyalMarriageLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
