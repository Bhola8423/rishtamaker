import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Marriage Biodata for Boy | Groom Biodata Format & Free PDF Download",
  description:
    "Create a clean marriage biodata for boy or groom matrimonial profile format. Customize career, education, family details, and download boy marriage biodata PDF free.",
  path: "/biodata-for-boy",
  keywords: [
    "marriage biodata for boy",
    "biodata format for boy",
    "groom biodata format",
    "boy marriage biodata pdf",
    "simple biodata for boy marriage",
    "groom matrimonial profile format",
  ],
  ogImage: "/images/biodata-boy-hero.png",
});

export default function BoyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
