import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Hindu, Muslim, Sikh, Christian & Regional Marriage Biodata Formats",
  description:
    "Customize marriage biodata formats for Hindu, Muslim, Sikh, Christian, Jain, Bengali, and South Indian families. Edit community fields live and download PDF free.",
  path: "/community-marriage-biodata-formats",
  keywords: [
    "hindu marriage biodata format",
    "muslim marriage biodata format",
    "christian marriage biodata format",
    "sikh marriage biodata format",
    "jain marriage biodata format",
    "bengali marriage biodata format",
    "south indian marriage biodata format",
  ],
  ogImage: "/images/bioDataImg1.webp",
});

export default function CommunityFormatsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
