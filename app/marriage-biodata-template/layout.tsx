import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Marriage Biodata Template | Free Matrimonial Formats & Designs",
  description:
    "Browse and customize free marriage biodata templates online. Pick from traditional maroon, floral frames, or minimalist designs and download PDF without watermark.",
  path: "/marriage-biodata-template",
  keywords: [
    "marriage biodata template",
    "free marriage biodata template",
    "marriage biodata design",
    "editable marriage biodata",
  ],
  ogImage: "/images/marriage-biodata-hero.png",
});

export default function MarriageBiodataTemplateLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
