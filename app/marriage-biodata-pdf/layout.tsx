import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Free Marriage Biodata PDF | Download Editable Print-Ready Biodata PDF",
  description:
    "Create and download a free marriage biodata PDF online with no login and no watermark. Customize boy or girl biodata format for marriage PDF and export a print-ready A4 file.",
  path: "/marriage-biodata-pdf",
  keywords: [
    "marriage biodata pdf",
    "biodata format for marriage pdf",
    "free marriage biodata pdf",
    "editable marriage biodata",
    "print-ready marriage biodata",
    "marriage biodata pdf maker",
    "shaadi biodata pdf",
  ],
  ogImage: "/images/marriage-biodata-hero.png",
});

export default function PdfLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
