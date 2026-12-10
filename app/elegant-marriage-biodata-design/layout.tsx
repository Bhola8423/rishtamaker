import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Elegant Marriage Biodata Design | Floral & Classic Layouts",
  description:
    "Create an elegant marriage biodata design online. Choose from graceful floral, heritage border, and modern templates with free PDF download.",
  path: "/elegant-marriage-biodata-design",
  keywords: [
    "elegant marriage biodata design",
    "marriage biodata design",
    "beautiful biodata for marriage",
    "elegant matrimonial profile templates",
  ],
  ogImage: "/images/marriage-biodata-hero.png",
});

export default function ElegantMarriageLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
