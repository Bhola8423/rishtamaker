import type { Metadata } from "next";
import { Manrope, Fraunces, Playball, Roboto, Poppins } from "next/font/google";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const playball = Playball({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-playball",
  display: "swap",
  preload: false,
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
  preload: false,
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL('https://rishtamaker.in'),
  title: "RishtaMaker | Free Marriage Biodata Template & Maker Online",
  description: "Create your marriage biodata with our free templates. Best marriage biodata format for boy and girl. Create shaadi biodata, matrimonial profile, and wedding resume in 2 minutes. Free PDF download.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/images/short_logo.png',
    shortcut: '/images/short_logo.png',
    apple: '/images/short_logo.png',
  },
  openGraph: {
    title: "RishtaMaker | Free Marriage Biodata Template & Maker Online",
    description: "Create your marriage biodata with our free templates. Best marriage biodata format for boy and girl. Create shaadi biodata, matrimonial profile, and wedding resume in 2 minutes. Free PDF download.",
    url: "https://rishtamaker.in",
    siteName: "RishtaMaker",
    images: [
      {
        url: "/images/templates-hero-3d.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "RishtaMaker | Free Marriage Biodata Template & Maker Online",
    description: "Create your marriage biodata with our free templates. Best marriage biodata format for boy and girl. Create shaadi biodata, matrimonial profile, and wedding resume in 2 minutes. Free PDF download.",
    images: ["/images/templates-hero-3d.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`h-full antialiased ${manrope.variable} ${fraunces.variable} ${playball.variable} ${roboto.variable} ${poppins.variable}`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900 font-body">
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
