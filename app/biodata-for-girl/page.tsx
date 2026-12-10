"use client";

import Link from "next/link";
import { SeoLandingPage } from "@/components/marketing/seo-landing-page";

export default function BiodataForGirlPage() {
  const heroData = {
    badge: "For Brides",
    title: (
      <>
        Marriage Biodata <br />
        <span className="text-[#b11e24] italic">For Girls</span>
      </>
    ),
    subtitle: "Create a graceful bride biodata format online in 2 minutes. Choose floral or clean simple biodata for girl marriage templates and download your girl marriage biodata PDF free.",
    ctaText: "Create Girl's Biodata",
    ctaHref: "/#builder",
    secondaryCtaText: "Browse Templates",
    secondaryCtaHref: "/templates",
    imageSrc: "/images/biodata-girl-hero.png",
    imageAlt: "Marriage Biodata Format and Templates for Girl",
  };

  const seoContentData = {
    title: "How to Create the Best Bride Biodata Format for Marriage",
    blocks: [
      {
        title: "Key Information in a Marriage Biodata for Girl",
        text: [
          <>A thoughtful <strong>bride matrimonial profile format</strong> balances personal warmth, educational credentials, career highlights, and family values. Include clear Personal Details (name, date and time of birth, place of birth, height), Academic &amp; Career highlights, Family Background, and Hobbies without crowding the page.</>,
          <>If your family matches horoscopes, add Gotra, Rashi, or Nakshatra cleanly using editable custom fields—or remove them with one click for a modern format. Check our <Link href="/marriage-biodata-format" className="text-[#b11e24] hover:underline">marriage biodata format guide</Link> or compare styles with our <Link href="/biodata-for-boy" className="text-[#b11e24] hover:underline">groom biodata format</Link>.</>,
        ],
      },
      {
        title: "Choosing a Floral or Simple Biodata for Girl Marriage",
        text: [
          <>Whether you prefer a delicate floral aesthetic like Blossom Pink and Golden Floral or a crisp minimalist layout, every <strong>bride biodata format</strong> on RishtaMaker keeps text scannable on mobile screens. Families looking for clean single-page layouts can explore our <Link href="/simple-biodata-format" className="text-[#b11e24] hover:underline">simple marriage biodata format</Link> or <Link href="/elegant-marriage-biodata-design" className="text-[#b11e24] hover:underline">elegant marriage biodata design</Link> collection.</>,
          <>Upload a natural, well-lit portrait inside our <Link href="/marriage-biodata-with-photo" className="text-[#b11e24] hover:underline">biodata with photo layouts</Link> and export your <strong>girl marriage biodata PDF</strong> free with no login and no watermark.</>,
        ],
      },
      {
        title: "Crafting a Genuine 'About Me' & Career Summary",
        text: [
          <>Use the About Me section to share your outlook in 3 to 4 warm sentences: your profession or field of study, hobbies like reading, classical music, or travel, and the values you cherish at home. Working brides in medicine, teaching, or corporate fields can also inspect tailored career examples on <Link href="/biodata-for/doctor" className="text-[#b11e24] hover:underline">biodata for doctors</Link> and <Link href="/biodata-for/teacher" className="text-[#b11e24] hover:underline">biodata for teachers</Link>.</>,
          <>For copy-ready wording ideas and complete sample profiles, see our detailed <Link href="/blog/best-marriage-biodata-format-for-girl-with-samples" className="text-[#b11e24] hover:underline">bride biodata format samples guide</Link>.</>,
        ],
      },
      {
        title: "Expressing Partner Expectations Gracefully",
        text: [
          "Describe what matters most in a life partner with warmth and clarity—such as mutual respect, education, supportive family culture, and shared lifestyle values.",
          <>Instead of rigid checkboxes, keep it welcoming: <em>&apos;Seeking an educated, understanding partner who values family bonds and supports mutual personal and career growth.&apos;</em> Ready to generate yours? Export directly via our <Link href="/marriage-biodata-pdf" className="text-[#b11e24] hover:underline">marriage biodata PDF maker</Link>.</>,
        ],
      },
    ],
    benefitsTitle: "Why Use RishtaMaker for a Girl's Biodata?",
    benefits: [
      "Elegant and beautiful template designs",
      "Easy to showcase education, talents, and hobbies",
      "Secure and private - your data is not stored",
      "Download as high-quality PDF for easy sharing",
      "Support for traditional fields like horoscope",
      "Completely free to create standard profiles",
    ],
  };

  const faqs = [
    {
      q: "What should be included in a girl's marriage biodata?",
      a: "Key sections include Personal Details, Educational Qualifications, Professional details (if applicable), Family Background, Hobbies/Interests, and Partner Expectations.",
    },
    {
      q: "Which template is best for a girl's biodata?",
      a: "Templates with soft colors, elegant borders, and clean typography are very popular. RishtaMaker offers many such designs.",
    },
    {
      q: "Is it safe to create a biodata online?",
      a: "Yes, RishtaMaker does not require registration and does not store your personal data on our servers, ensuring your privacy is protected.",
    },
    {
      q: "Can I add a photo to the biodata?",
      a: "Yes, most of our templates have space for a profile photo. You can easily upload it in the builder.",
    },
  ];

  const relatedLinks = [
    { label: "Biodata for Boy", href: "/biodata-for-boy" },
    { label: "Simple Biodata Format", href: "/simple-biodata-format" },
    { label: "Elegant Biodata Designs", href: "/elegant-marriage-biodata-design" },
    { label: "Marriage Biodata PDF", href: "/marriage-biodata-pdf" },
    { label: "Doctor Biodata", href: "/biodata-for/doctor" },
    { label: "Teacher Biodata", href: "/biodata-for/teacher" },
    { label: "Bride Biodata Samples", href: "/blog/best-marriage-biodata-format-for-girl-with-samples" },
  ];

  return (
    <SeoLandingPage
      hero={heroData}
      seoContent={seoContentData}
      faqs={faqs}
      gender="girl"
      relatedLinks={relatedLinks}
      breadcrumbItems={[
        { name: "Home", url: "https://rishtamaker.in" },
        { name: "Biodata for Girl", url: "https://rishtamaker.in/biodata-for-girl" }
      ]}
    />
  );
}
