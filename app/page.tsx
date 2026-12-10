import { Metadata } from "next";
import { Homepage } from "@/components/marketing/homepage";
import { getPostSummaries } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Free Marriage Biodata Maker Online | Format & PDF for Boy & Girl",
  description: "Create your marriage biodata online for free with no login and no watermark. Choose modern or traditional marriage biodata templates for boy and girl, upload a photo, and download a print-ready PDF in 2 minutes.",
  keywords: "marriage biodata maker, free marriage biodata maker, online marriage biodata maker, marriage biodata format, marriage biodata template, shaadi biodata maker, matrimonial biodata maker, marriage biodata generator, marriage biodata pdf, biodata for boy, biodata for girl",
  alternates: {
    canonical: "https://rishtamaker.in",
  },
  openGraph: {
    title: "Free Marriage Biodata Maker Online | Format & PDF for Boy & Girl",
    description: "Create your marriage biodata online for free with no login and no watermark. Choose templates for boy and girl and download a print-ready PDF in 2 minutes.",
    url: "https://rishtamaker.in",
    siteName: "RishtaMaker",
    images: [
      {
        url: "https://rishtamaker.in/images/templates-hero-3d.png",
        width: 1200,
        height: 630,
        alt: "RishtaMaker Marriage Biodata Templates Preview",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Marriage Biodata Maker Online | RishtaMaker",
    description: "Create a free marriage biodata online with no login or watermark and download a crisp PDF.",
    images: ["https://rishtamaker.in/images/templates-hero-3d.png"],
  },
};

export default function Home() {
  const recentPosts = getPostSummaries(3);
  return <Homepage recentPosts={recentPosts} />;
}
