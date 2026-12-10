"use client";

import { SeoLandingPage } from "@/components/marketing/seo-landing-page";
import Link from "next/link";

export default function MarriageBiodataDownloadPage() {
  const heroData = {
    badge: "Free Instant Access",
    title: "Marriage Biodata Download",
    subtitle: "Create, customize, and download your marriage biodata instantly. Choose from premium, print-ready templates and get a high-quality PDF to share on WhatsApp.",
    ctaText: "Download Biodata Now",
    ctaHref: "/#builder",
    secondaryCtaText: "Browse Templates",
    secondaryCtaHref: "/templates",
    imageSrc: "/images/marriage-biodata-hero.png",
    imageAlt: "Matrimonial Biodata PDF Download Gallery",
  };

  const seoContentData = {
    title: "The Easiest Way to Create and Download a Marriage Biodata",
    blocks: [
      {
        title: "The Importance of a High-Quality Marriage Biodata Download",
        text: [
          <>Need a fast <strong>marriage biodata download</strong> without signing up or dealing with watermarked exports? RishtaMaker gives you free <strong>marriage biodata PDF download</strong> access straight from your browser on mobile or desktop. Enter your personal, career, and family details once and generate a clean, print-ready A4 PDF in seconds.</>,
          <>Unlike static template sites that force you to edit broken files offline, our <strong>marriage biodata format download free</strong> workflow keeps margins aligned and portraits cropped neatly inside every design. Browse all styles in our <Link href="/templates" className="text-[#b11e24] hover:underline">matrimonial templates gallery</Link> or compare <Link href="/marriage-biodata-with-photo" className="text-[#b11e24] hover:underline">with-photo border designs</Link>.</>,
          <>Note that the online builder outputs a clean vector PDF file ready for WhatsApp sharing and printing (rather than Word `.doc` files), so your fonts and spacing never shift across devices.</>
        ],
      },
      {
        title: "Key Sections of a Matrimonial Profile Download",
        text: [
          <>To get the best response from your search, format your <strong>marriage resume download</strong> with clear subheadings:</>,
          <><strong>1. Personal Attributes:</strong> Full name, age, height, date of birth, time of birth, native place, and horoscope details (Gotra, Rashi, Nakshatra) if relevant.</>,
          <><strong>2. Academic & Professional Details:</strong> High-resolution representation of your degrees, colleges, current job role, company name, and location. Grooms can read our specialized <Link href="/biodata-for-boy" className="text-[#b11e24] hover:underline">biodata format for boy</Link> guide, and brides can check our <Link href="/biodata-for-girl" className="text-[#b11e24] hover:underline">biodata format for girl</Link> guide.</>,
          <><strong>3. Family Profile:</strong> Occupations and names of parents, siblings' details, and native place to give a comprehensive background overview.</>
        ],
      },
      {
        title: "Writing Clear Partner Expectations in Your Profile",
        text: [
          <>The "Partner Expectations" section allows you to describe what you seek in a spouse. Keep this section positive, polite, and realistic. Focus on values, career support, education, and lifestyle compatibility.</>,
          <>For example: <em>&apos;Looking for a well-educated, progressive partner with strong family values, who supports mutual respect and career growth. A working professional residing in metro cities would be an ideal match.&apos;</em> This keeps expectations clear and welcoming.</>,
          <>For structural layout guidance, view our general <Link href="/marriage-biodata-format" className="text-[#b11e24] hover:underline">marriage biodata format guide</Link>.</>
        ],
      },
      {
        title: "Why Choose Our Free Online Download Builder?",
        text: [
          <>Creating a profile manually in Word often leads to formatting and alignment errors. Our <strong>free marriage biodata download builder</strong> automates all the design work for you:</>,
          <>• <strong>Responsive Editing:</strong> Enter details on your mobile or desktop and see updates instantly on our live preview canvas.</>,
          <>• <strong>No Sign-Up Required:</strong> We prioritize your privacy. Build and download your profile without registering or sharing your email address.</>,
          <>• <strong>Locked Layout Margins:</strong> All templates fit standard details perfectly onto a single A4 page, preventing formatting issues.</>,
          <>• <strong>Instant High-Resolution PDF:</strong> Get a clean vector PDF optimized for fast digital sharing and high-quality printing. Refer to our <Link href="/marriage-biodata-pdf" className="text-[#b11e24] hover:underline">marriage biodata PDF</Link> page for specific download tips.</>
        ],
      },
    ],
    benefitsTitle: "Benefits of Using RishtaMaker's Biodata Exporter",
    benefits: [
      "100% Free standard templates with no registration required",
      "Dynamic section control - add, delete, and rename fields easily",
      "Instant PDF downloads optimized for WhatsApp and print",
      "Safe and secure processing - your personal data is never stored",
      "Multilingual support - type in Hindi, Marathi, and other regional languages",
      "A wide range of design choices from traditional to modern minimalist",
    ],
  };

  const faqs = [
    {
      q: "How can I download my marriage biodata in PDF?",
      a: "Simply fill in your details in our builder form, choose a template you like, and click the 'Confirm Download' button. Your PDF file will be generated and downloaded instantly.",
    },
    {
      q: "Are the download templates free to use?",
      a: "Yes! All standard templates on RishtaMaker are 100% free to build, preview, and download. Some premium designs may carry a small fee.",
    },
    {
      q: "Can I print the downloaded PDF file?",
      a: "Absolutely! The downloaded PDF is in print-ready high-resolution. You can print it on any standard home printer or take it to a print shop. We recommend printing on high-quality, slightly thick paper for a premium feel.",
    },
    {
      q: "How do I edit my profile after downloading the PDF?",
      a: "Since we do not save your details on our servers to ensure privacy, you cannot edit the downloaded PDF file directly. However, you can return to our website, fill out the form again, and download a new PDF in seconds.",
    },
  ];

  const relatedLinks = [
    { label: "Marriage Biodata PDF", href: "/marriage-biodata-pdf" },
    { label: "Marriage Biodata Format", href: "/marriage-biodata-format" },
    { label: "Blank Fillable PDF", href: "/blank-biodata-for-marriage-pdf" },
    { label: "All Free Templates", href: "/templates" },
    { label: "Biodata for Boy", href: "/biodata-for-boy" },
    { label: "Biodata for Girl", href: "/biodata-for-girl" },
    { label: "How to Make Online", href: "/blog/how-to-make-marriage-biodata" },
  ];

  return (
    <SeoLandingPage
      hero={heroData}
      seoContent={seoContentData}
      faqs={faqs}
      relatedLinks={relatedLinks}
      breadcrumbItems={[
        { name: "Home", url: "https://rishtamaker.in" },
        { name: "Marriage Biodata Download", url: "https://rishtamaker.in/marriage-biodata-download" }
      ]}
    />
  );
}
