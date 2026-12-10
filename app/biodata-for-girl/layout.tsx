import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Marriage Biodata for Girl | Bride Biodata Format & Free PDF Download",
  description:
    "Create an elegant marriage biodata for girl or bride matrimonial profile format. Customize personal, education, and family details and download girl marriage biodata PDF free.",
  path: "/biodata-for-girl",
  keywords: [
    "marriage biodata for girl",
    "bride biodata format",
    "girl marriage biodata pdf",
    "simple biodata for girl marriage",
    "bride matrimonial profile format",
    "biodata format for girl",
  ],
  ogImage: "/images/biodata-girl-hero.png",
});

export default function GirlLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
