import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Hindi Marriage Biodata Maker | शादी का बायोडाटा फॉर्मेट ऑनलाइन PDF",
  description:
    "शादी का बायोडाटा ऑनलाइन फ्री में बनाएं। हिंदी बायोडाटा फॉर्मेट चुनें, विवरण भरें और बिना लॉगिन के प्रिंट-रेडी PDF डाउनलोड करें।",
  path: "/hindi-biodata",
  keywords: [
    "शादी का बायोडाटा फॉर्मेट",
    "शादी का बायोडाटा ऑनलाइन",
    "hindi marriage biodata",
    "marriage biodata in hindi",
    "हिंदी बायोडाटा",
    "विवाह बायोडाटा",
  ],
  ogImage: "/images/hindi-biodata-hero.png",
});

export default function HindiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
