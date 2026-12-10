import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Modern Marriage Biodata Template | Clean Minimalist Designs",
  description:
    "Create a modern marriage biodata format online. Clean typography, structured columns, and sleek designs with instant print-ready PDF downloads.",
  path: "/modern-marriage-biodata-template",
  keywords: [
    "modern marriage biodata template",
    "modern marriage biodata format",
    "modern marriage biodata design",
    "minimalist marriage biodata",
  ],
  ogImage: "/images/marriage-biodata-hero.png",
});

export default function ModernMarriageLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
