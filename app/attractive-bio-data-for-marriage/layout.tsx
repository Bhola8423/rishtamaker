import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Attractive Bio Data for Marriage | Modern Matrimonial Designs",
  description:
    "Create an attractive bio data for marriage online. Choose from clean floral, traditional, and modern template designs with free no-watermark PDF downloads.",
  path: "/attractive-bio-data-for-marriage",
  keywords: [
    "attractive bio data for marriage",
    "beautiful bio data for marriage",
    "attractive matrimonial profile",
    "attractive marriage biodata design",
  ],
  ogImage: "/images/marriage-biodata-hero.png",
});

export default function AttractiveBioDataLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
