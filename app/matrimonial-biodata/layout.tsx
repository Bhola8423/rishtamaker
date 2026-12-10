import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Matrimonial Biodata Maker | Professional Marriage Profile Format",
  description:
    "Create a clean matrimonial biodata online for free. Choose modern or traditional templates, edit sections live, and download your marriage biodata PDF.",
  path: "/matrimonial-biodata",
  keywords: [
    "matrimonial biodata",
    "matrimonial biodata maker",
    "biodata for marriage",
    "wedding biodata format",
  ],
  ogImage: "/images/marriage-biodata-hero.png",
});

export default function MatrimonialBiodataLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
