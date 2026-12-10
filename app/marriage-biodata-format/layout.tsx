import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Marriage Biodata Format (2026) | Latest One-Page Format & Examples",
  description:
    "Explore the latest marriage biodata format for boys and girls. Choose simple, modern, or traditional one-page biodata formats with photo and download your free PDF online.",
  path: "/marriage-biodata-format",
  keywords: [
    "marriage biodata format",
    "latest marriage biodata format",
    "one page marriage biodata format",
    "professional marriage biodata format",
    "simple marriage biodata format",
    "modern marriage biodata format",
    "traditional marriage biodata format",
    "marriage biodata format with photo",
    "biodata format for marriage",
  ],
  ogImage: "/images/marriage-biodata-hero.png",
});

export default function FormatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
