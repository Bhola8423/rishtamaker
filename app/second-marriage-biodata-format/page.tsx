"use client";

import Link from "next/link";
import { SeoLandingPage } from "@/components/marketing/seo-landing-page";

export default function SecondMarriageBiodataFormatPage() {
  const heroData = {
    badge: "Private • Respectful • Editable",
    title: (
      <>
        Second Marriage{" "}
        <span className="text-[#b11e24] italic">Biodata Format</span>
      </>
    ),
    subtitle:
      "Create a clear, dignified marriage biodata for second marriage or divorcees without creating an account. Customize marital status, family background, and partner preferences privately in your browser.",
    ctaText: "Create Privately Free",
    ctaHref: "/#builder",
    secondaryCtaText: "Simple Templates",
    secondaryCtaHref: "/simple-biodata-format",
    imageSrc: "/images/simple-biodata-hero.png",
    imageAlt: "Clean Minimalist Second Marriage Biodata Format Preview",
  };

  const seoContentData = {
    title: "How to Structure a Respectful Second Marriage or Divorcee Biodata",
    blocks: [
      {
        title: "Presenting Marital Status With Dignity and Clarity",
        text: [
          <>
            When writing a <strong>marriage biodata for second marriage</strong> or a{" "}
            <strong>marriage biodata for divorcees</strong>, directness paired with warmth builds immediate trust. Under Personal Details, add a clean custom row labeled <strong>Marital Status</strong> (for example: <em>Divorced, No Children</em>, <em>Divorced, 1 Child (custody details)</em>, or <em>Widowed</em>).
          </>,
          <>
            Avoid long explanations of past legal details inside the biodata PDF itself—save personal conversations for direct calls once families establish mutual comfort. Our{" "}
            <Link href="/simple-biodata-format" className="text-[#b11e24] hover:underline">
              simple marriage biodata format
            </Link>{" "}
            and{" "}
            <Link href="/modern-marriage-biodata-template" className="text-[#b11e24] hover:underline">
              modern biodata templates
            </Link>{" "}
            keep the layout composed and forward-looking.
          </>,
        ],
      },
      {
        title: "Essential Sections in a Remarriage Biodata Format",
        text: [
          <>
            <strong>1. Personal &amp; Life Overview:</strong> Full name, age, height, marital status, children (if applicable, stated transparently), current city, and lifestyle habits.
          </>,
          <>
            <strong>2. Education &amp; Financial Stability:</strong> Highlight career role, independence, and workplace city clearly. Working professionals can also check tailored layouts for{" "}
            <Link href="/biodata-for-boy" className="text-[#b11e24] hover:underline">
              groom profiles
            </Link>{" "}
            and{" "}
            <Link href="/biodata-for-girl" className="text-[#b11e24] hover:underline">
              bride profiles
            </Link>
            .
          </>,
          <>
            <strong>3. Family Support &amp; Partner Expectations:</strong> Focus positively on emotional maturity, empathy, shared values, and mutual companionship for this new chapter.
          </>,
        ],
      },
      {
        title: "Positive Examples for 'About Me' & Partner Expectations",
        text: [
          <>
            <strong>About Me Example:</strong>{" "}
            <em>
              &ldquo;Independent, calm, and family-oriented finance professional based in Pune. I enjoy weekend treks, cooking, and meaningful conversations. Legally divorced with an amicable closure, looking forward to building a supportive, respectful partnership.&rdquo;
            </em>
          </>,
          <>
            <strong>Partner Expectations Example:</strong>{" "}
            <em>
              &ldquo;Seeking a mature, emotionally grounded, and compassionate life partner who values honesty, mutual respect, and shared peace of mind. Open to well-settled matches from any city.&rdquo;
            </em>{" "}
            See more ideas in our{" "}
            <Link href="/blog/how-to-write-partner-preferences-without-sounding-demanding" className="text-[#b11e24] hover:underline">
              partner preferences writing guide
            </Link>
            .
          </>,
        ],
      },
      {
        title: "Privacy First: No Login, No Database Storage",
        text: [
          <>
            Privacy matters deeply when sharing sensitive life details online. RishtaMaker does not ask for account signup, phone OTP verification, or email registration. Your text and photo stay inside your browser tab while generating your{" "}
            <Link href="/marriage-biodata-pdf" className="text-[#b11e24] hover:underline">
              free marriage biodata PDF
            </Link>
            .
          </>,
          <>
            When sharing on WhatsApp with relatives or matchmaking coordinators, consider listing a primary phone number or parent/sibling contact rather than sensitive residential street numbers until both families connect.
          </>,
        ],
      },
    ],
    benefitsTitle: "Why Families Trust RishtaMaker for Second Marriage Biodatas",
    benefits: [
      "Complete browser-only privacy — no account, login, or server storage",
      "Editable fields let you add Marital Status cleanly in one click",
      "Clean, dignified modern and simple templates without heavy clutter",
      "High-resolution PDF download without watermark or RishtaMaker branding",
      "Works equally well for divorced, annulled, or widowed profiles",
      "Fast re-editing anytime you want to update details for a match",
    ],
  };

  const faqs = [
    {
      q: "Should I mention divorce details or children in a second marriage biodata?",
      a: "Yes, stating 'Divorced' or 'Widowed' and mentioning children clearly in one short line avoids misunderstandings later while keeping legal specifics private until both families speak.",
    },
    {
      q: "Is my second marriage biodata saved on RishtaMaker servers?",
      a: "No. RishtaMaker requires no login and builds your PDF directly in your browser without storing your personal profile in a public database.",
    },
    {
      q: "Which template works best for a second marriage biodata?",
      a: "Clean single-page layouts like Ocean Minimal, Sacred Classic, or Elegant Heritage keep the focus on maturity, career stability, and warm partner expectations.",
    },
  ];

  const relatedLinks = [
    { label: "Simple Biodata Format", href: "/simple-biodata-format" },
    { label: "Modern Biodata Template", href: "/modern-marriage-biodata-template" },
    { label: "Full Marriage Biodata Format", href: "/marriage-biodata-format" },
    { label: "Marriage Biodata PDF", href: "/marriage-biodata-pdf" },
    { label: "Writing About Yourself", href: "/blog/how-to-write-about-yourself-in-marriage-biodata" },
    { label: "Partner Preferences Guide", href: "/blog/how-to-write-partner-preferences-without-sounding-demanding" },
  ];

  return (
    <SeoLandingPage
      hero={heroData}
      seoContent={seoContentData}
      faqs={faqs}
      relatedLinks={relatedLinks}
      breadcrumbItems={[
        { name: "Home", url: "https://rishtamaker.in" },
        { name: "Second Marriage Biodata Format", url: "https://rishtamaker.in/second-marriage-biodata-format" },
      ]}
    />
  );
}
