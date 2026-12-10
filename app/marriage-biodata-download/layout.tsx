import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Marriage Biodata Download Free | Instant PDF Without Login or Watermark",
  description:
    "Download your marriage biodata PDF free in 2 minutes. Customize editable matrimonial templates online from mobile or desktop with no sign-up and no watermark.",
  path: "/marriage-biodata-download",
  keywords: [
    "marriage biodata download",
    "marriage biodata pdf download",
    "marriage biodata format download free",
    "biodata download",
    "marriage biodata maker without watermark",
    "marriage biodata maker without login",
  ],
  ogImage: "/images/marriage-biodata-hero.png",
});

export default function MarriageBiodataDownloadLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
