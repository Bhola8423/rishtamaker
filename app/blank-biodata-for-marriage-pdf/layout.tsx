import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Blank Biodata for Marriage PDF | Fillable Format & Print-Ready PDF",
  description:
    "Skip blank handwritten forms. Fill our blank biodata for marriage PDF online with clean sections, preview live, and export a print-ready A4 PDF instantly.",
  path: "/blank-biodata-for-marriage-pdf",
  keywords: [
    "blank biodata for marriage pdf",
    "blank marriage biodata format",
    "fillable marriage biodata form",
    "matrimonial profile blank template",
  ],
  ogImage: "/images/marriage-biodata-hero.png",
});

export default function BlankBiodataForMarriagePdfLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
