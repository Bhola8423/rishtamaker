import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Marriage Biodata Templates | 10+ Free Modern & Traditional Designs",
  description:
    "Browse 10+ free marriage biodata templates and royal designs for boy and girl. Preview floral, modern slate, and traditional formats and export PDF without watermark.",
  path: "/templates",
  keywords: [
    "marriage biodata template",
    "free marriage biodata template",
    "marriage biodata design",
    "modern marriage biodata template",
    "royal marriage biodata template",
    "floral marriage biodata template",
  ],
  ogImage: "/images/templates-hero-3d.png",
});

export default function TemplatesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
