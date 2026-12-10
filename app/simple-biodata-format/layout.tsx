import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Simple Marriage Biodata Format | Clean One-Page Matrimonial Design",
  description:
    "Create a simple marriage biodata format with clean typography and clutter-free layout. Ideal for boy and girl matrimonial profiles with instant free PDF download.",
  path: "/simple-biodata-format",
  keywords: [
    "simple marriage biodata format",
    "simple marriage biodata design",
    "one page marriage biodata format",
    "clean biodata format for marriage",
  ],
  ogImage: "/images/simple-biodata-hero.png",
});

export default function SimpleBiodataLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
