import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Second Marriage & Divorcee Biodata Format | Dignified Editable PDF",
  description:
    "Create a respectful marriage biodata for second marriage or divorcees online with complete privacy, no login, and customizable fields. Download a clean PDF free.",
  path: "/second-marriage-biodata-format",
  keywords: [
    "marriage biodata for second marriage",
    "marriage biodata for divorcees",
    "second marriage biodata format",
    "remarriage biodata format",
    "divorcee marriage biodata pdf",
  ],
  ogImage: "/images/simple-biodata-hero.png",
});

export default function SecondMarriageBiodataLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
