"use client";

import Link from "next/link";
import { SeoLandingPage } from "@/components/marketing/seo-landing-page";

export default function CommunityMarriageBiodataFormatsPage() {
  const heroData = {
    badge: "Customizable Cultural Sections",
    title: (
      <>
        Community &amp; Religion{" "}
        <span className="text-[#b11e24] italic">Biodata Formats</span>
      </>
    ),
    subtitle:
      "Every family tradition highlights slightly different details. Customize fields for Hindu, Muslim, Christian, Sikh, Jain, Bengali, and South Indian marriage biodata formats online and export a clean PDF free.",
    ctaText: "Customize Fields Free",
    ctaHref: "/#builder",
    secondaryCtaText: "View All Templates",
    secondaryCtaHref: "/templates",
    imageSrc: "/images/bioDataImg1.webp",
    imageAlt: "Traditional Indian Community Marriage Biodata Format Sample",
  };

  const seoContentData = {
    title: "How to Tailor Your Marriage Biodata by Community & Cultural Traditions",
    blocks: [
      {
        title: "Hindu Marriage Biodata Format (Gotra, Rashi & Kundli)",
        text: [
          <>
            A traditional <strong>Hindu marriage biodata format</strong> includes a brief Cultural &amp; Horoscope block right after Personal Details. Common rows include Date of Birth, Exact Time of Birth, Place of Birth, Gotra, Rashi (Moon Sign), Nakshatra, and Manglik status so elders can match horoscopes smoothly.
          </>,
          <>
            You can preview our dedicated{" "}
            <Link href="/template/hindu-biodata-template" className="text-[#b11e24] hover:underline">
              Royal Maroon Hindu biodata template
            </Link>{" "}
            or read our detailed{" "}
            <Link href="/blog/hindu-marriage-biodata-gotra-rashi-kundli" className="text-[#b11e24] hover:underline">
              Gotra, Rashi, and Kundli spacing guide
            </Link>{" "}
            before exporting your PDF.
          </>,
        ],
      },
      {
        title: "Muslim Marriage Biodata Format for Nikah",
        text: [
          <>
            In a respectful <strong>Muslim marriage biodata format</strong>, families usually replace horoscope lines with Sect/Maslak (e.g., Sunni or Shia, optional), Deen and family values, native hometown, parent details, and guardian or Wali contact information.
          </>,
          <>
            Inside RishtaMaker&apos;s builder, remove unwanted rows with one click and rename section titles freely. Explore section wording examples in our{" "}
            <Link href="/blog/muslim-marriage-biodata-format-nikah" className="text-[#b11e24] hover:underline">
              Muslim Nikah biodata guide
            </Link>
            .
          </>,
        ],
      },
      {
        title: "Sikh & Christian Marriage Biodata Formats",
        text: [
          <>
            For a <strong>Sikh marriage biodata format</strong>, families often highlight Turban/Keshdhari or Amritdhari preference, native village (Pind) in Punjab, family business or service background, and Anand Karaj values alongside education and career details.
          </>,
          <>
            For a <strong>Christian marriage biodata format</strong>, helpful custom fields include Denomination (Catholic, Protestant, Mar Thoma, Pentecostal), Home Parish/Church name, native town, and shared values in the Partner Expectations block.
          </>,
        ],
      },
      {
        title: "Jain, Bengali & South Indian Biodata Fields",
        text: [
          <>
            • <strong>Jain marriage biodata format:</strong> Add Sect (Digambar/Svetambar), Sub-sect, dietary lifestyle (strict Jain / vegetarian), and hometown roots cleanly under Personal Details.
          </>,
          <>
            • <strong>Bengali marriage biodata format:</strong> Many Bengali families add Gothra, native ancestral origin (Ghoti/Bangal), Mamabari (maternal uncle&apos;s family details), and academic/creative pursuits.
          </>,
          <>
            • <strong>South Indian marriage biodata format:</strong> Include Gothram, Janma Nakshatram (Star), Raasi, Padam, and clear bilingual or English career/family headings for Tamil, Telugu, Kannada, and Malayalam families.
          </>,
        ],
      },
    ],
    benefitsTitle: "Why One Customizable Builder Works for Every Community",
    benefits: [
      "Add, rename, or remove any religious or cultural field in seconds",
      "Support for Unicode Hindi and regional script typing inside custom fields",
      "Clean single-page A4 templates with zero login and no watermark",
      "Works smoothly for Hindu, Muslim, Sikh, Christian, Jain & regional families",
      "Live preview ensures Gotra, Parish, or Family blocks fit cleanly on page 1",
      "Instant print-ready PDF download ready for WhatsApp family sharing",
    ],
  };

  const faqs = [
    {
      q: "Can I remove caste or horoscope fields for a modern or non-religious biodata?",
      a: "Yes. Every section and individual field row in RishtaMaker's builder has a delete icon, so you can remove Caste, Gotra, or Horoscope fields in one click and add fields tailored to your community or modern preferences.",
    },
    {
      q: "Does RishtaMaker work for Muslim, Christian, and Sikh biodatas?",
      a: "Yes. Because you can edit section titles and field labels freely, families routinely customize templates for Nikah, Parish/Denomination, Anand Karaj, Jain, Bengali, and South Indian biodatas.",
    },
    {
      q: "Can I type community or regional terms in Hindi?",
      a: "Yes. Any text field accepts Unicode Devanagari input alongside English, or you can start from our dedicated Hindi Biodata guide.",
    },
  ];

  const relatedLinks = [
    { label: "Hindu Biodata Template", href: "/template/hindu-biodata-template" },
    { label: "Hindu Kundli & Gotra Guide", href: "/blog/hindu-marriage-biodata-gotra-rashi-kundli" },
    { label: "Muslim Nikah Biodata Guide", href: "/blog/muslim-marriage-biodata-format-nikah" },
    { label: "Marathi Biodata Customs", href: "/blog/marathi-marriage-biodata-format-customs" },
    { label: "Hindi Biodata (हिंदी)", href: "/hindi-biodata" },
    { label: "Full Marriage Biodata Format", href: "/marriage-biodata-format" },
    { label: "Browse All Templates", href: "/templates" },
  ];

  return (
    <SeoLandingPage
      hero={heroData}
      seoContent={seoContentData}
      faqs={faqs}
      relatedLinks={relatedLinks}
      breadcrumbItems={[
        { name: "Home", url: "https://rishtamaker.in" },
        { name: "Community Marriage Biodata Formats", url: "https://rishtamaker.in/community-marriage-biodata-formats" },
      ]}
    />
  );
}
