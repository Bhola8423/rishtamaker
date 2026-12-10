import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Biodata for Marriage | Free Marriage Biodata Maker Online",
  description:
    "Create a professional biodata for marriage online without login. Customize sections for graduates, postgraduates, and working professionals and download PDF free.",
  path: "/biodata-for-marriage",
  keywords: [
    "biodata for marriage",
    "bio data for marriage",
    "marriage biodata online",
    "marriage biodata for working professionals",
    "marriage biodata for private employees",
    "free marriage biodata",
  ],
  ogImage: "/images/marriage-biodata-hero.png",
});

export default function BiodataForMarriageLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
