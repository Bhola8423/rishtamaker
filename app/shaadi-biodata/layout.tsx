import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Shaadi Biodata Maker | Free Matrimonial Biodata Format & PDF",
  description:
    "Create a clean shaadi biodata online with our free shaadi biodata maker. Customize traditional or modern designs and download a crisp PDF in minutes.",
  path: "/shaadi-biodata",
  keywords: [
    "shaadi biodata",
    "shaadi biodata maker",
    "matrimonial biodata",
    "wedding biodata format",
  ],
  ogImage: "/images/marriage-biodata-hero.png",
});

export default function ShaadiBiodataLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
