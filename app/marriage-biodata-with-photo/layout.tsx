import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Marriage Biodata With Photo | Border, Floral & Background Designs",
  description:
    "Explore marriage biodata with photo samples, border designs, floral frames, and clean background templates. Upload your portrait and download a free high-resolution PDF.",
  path: "/marriage-biodata-with-photo",
  keywords: [
    "marriage biodata with photo",
    "marriage biodata format with photo",
    "marriage biodata sample with photo",
    "marriage biodata border design",
    "marriage biodata background design",
    "marriage biodata floral template",
  ],
  ogImage: "/images/bioDataImg2.webp",
});

export default function MarriageBiodataWithPhotoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
