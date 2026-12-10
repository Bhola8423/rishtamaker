"use client";

import Link from "next/link";
import { SeoLandingPage } from "@/components/marketing/seo-landing-page";

export default function MarriageBiodataWithPhotoPage() {
  const heroData = {
    badge: "Portrait Framing & Border Styles",
    title: (
      <>
        Marriage Biodata{" "}
        <span className="text-[#b11e24] italic">With Photo</span>
      </>
    ),
    subtitle:
      "Create a clean marriage biodata with photo using curated floral, royal border, and minimalist background designs. Upload any portrait from your phone and export a crisp one-page PDF free.",
    ctaText: "Upload Photo & Create",
    ctaHref: "/#builder",
    secondaryCtaText: "See Border Designs",
    secondaryCtaHref: "#preview",
    imageSrc: "/images/bioDataImg2.webp",
    imageAlt: "Marriage Biodata Sample With Photo and Floral Border Design",
  };

  const seoContentData = {
    title: "Choosing the Right Photo Layout, Border & Background Design",
    blocks: [
      {
        title: "Marriage Biodata With Photo: Rectangular vs Circular Frames",
        text: [
          <>
            Every standard layout on RishtaMaker is engineered as a{" "}
            <strong>marriage biodata format with photo</strong> so you never fight overlapping text boxes in MS Word. Templates such as Royal Maroon and Maroon Split use crisp rectangular portrait framing, while{" "}
            <Link href="/template/floral-cream" className="text-[#b11e24] hover:underline">
              Golden Floral
            </Link>{" "}
            and Sacred Classic feature centered circular portrait frames.
          </>,
          <>
            Simply upload a clear portrait using our built-in image picker—the preview automatically centers and scales your photo with proper proportions inside the selected template.
          </>,
        ],
      },
      {
        title: "Floral, Royal Border & Minimal Background Designs",
        text: [
          <>
            Selecting the right <strong>marriage biodata border design</strong> and{" "}
            <strong>marriage biodata background design</strong> ensures your profile feels harmonious on both WhatsApp screens and printed paper:
          </>,
          <>
            • <strong>Floral &amp; Pastel Backgrounds:</strong> Try{" "}
            <Link href="/template/floral-pink" className="text-[#b11e24] hover:underline">
              Blossom Pink
            </Link>{" "}
            or{" "}
            <Link href="/premium-templates/floral-royal" className="text-[#b11e24] hover:underline">
              Royal Floral Signature
            </Link>{" "}
            for delicate painted corners and soft backgrounds.
          </>,
          <>
            • <strong>Heritage &amp; Gold Borders:</strong> Explore{" "}
            <Link href="/royal-marriage-biodata-template" className="text-[#b11e24] hover:underline">
              royal marriage biodata templates
            </Link>{" "}
            or{" "}
            <Link href="/template/golden-vintage" className="text-[#b11e24] hover:underline">
              Golden Vintage
            </Link>{" "}
            for framed traditional styling.
          </>,
          <>
            • <strong>Minimalist Slate &amp; Modern:</strong> Pick{" "}
            <Link href="/modern-marriage-biodata-template" className="text-[#b11e24] hover:underline">
              modern minimalist layouts
            </Link>{" "}
            when you want high-contrast readability without heavy motifs.
          </>,
        ],
      },
      {
        title: "What If You Prefer a Biodata Without Uploading a Photo?",
        text: [
          <>
            All RishtaMaker templates include a dedicated portrait slot. If you do not upload a photo, templates display a clean circular or framed monogram badge showing your initials rather than a blank broken image box. For families preferring extra privacy before sharing pictures on WhatsApp, you can keep the monogram placeholder or share your{" "}
            <Link href="/marriage-biodata-pdf" className="text-[#b11e24] hover:underline">
              biodata PDF
            </Link>{" "}
            with trusted contacts first.
          </>,
        ],
      },
      {
        title: "5 Quick Tips for a Great Matrimonial Biodata Photograph",
        text: [
          <>
            <strong>1. Natural Daylight &amp; Clean Backdrop:</strong> Stand near a window or outdoors against an uncluttered background; avoid dark indoor flashes.
          </>,
          <>
            <strong>2. Upright Solo Portrait:</strong> Never crop yourself out of a group wedding photo—use a recent solo chest-up or waist-up photograph.
          </>,
          <>
            <strong>3. Neat, Modest Attire:</strong> Solid kurtas, sarees, shirts, or smart formals photograph timelessly against maroon, cream, or slate borders. Read more photo guidelines in our{" "}
            <Link href="/blog/best-photo-ideas-for-marriage-biodata-poses-dress-background" className="text-[#b11e24] hover:underline">
              biodata photo ideas &amp; poses guide
            </Link>
            .
          </>,
        ],
      },
    ],
    benefitsTitle: "Included in Every Photo & Border Template",
    benefits: [
      "Automatic portrait centering & clean edge framing inside every layout",
      "10+ free floral, golden heritage, maroon, and minimalist border designs",
      "Instant monogram initial fallback if no personal photo is selected",
      "High-DPI portrait rendering inside exported A4 PDF files",
      "100% browser-side image handling — photos are never saved on servers",
      "Zero watermarks on your final marriage biodata PDF",
    ],
  };

  const faqs = [
    {
      q: "What photo size works best for a marriage biodata with photo?",
      a: "Any clear portrait photo taken on a modern smartphone works well. Upright chest-up or waist-up photos with your face centered crop cleanly inside both rectangular and circular template frames.",
    },
    {
      q: "Are my uploaded photos stored on RishtaMaker servers?",
      a: "No. Your selected photograph stays inside your local browser session via an object URL and is embedded straight into your PDF download without server storage.",
    },
    {
      q: "Can I preview floral and royal border designs before choosing?",
      a: "Yes. Scroll through the live gallery above or open any template detail page to inspect the full border design and sample layout before clicking Use Template.",
    },
  ];

  const relatedLinks = [
    { label: "All Border & Photo Templates", href: "/templates" },
    { label: "Elegant Biodata Designs", href: "/elegant-marriage-biodata-design" },
    { label: "Royal Marriage Templates", href: "/royal-marriage-biodata-template" },
    { label: "Golden Floral Template", href: "/template/floral-cream" },
    { label: "Blossom Pink Template", href: "/template/floral-pink" },
    { label: "Photo Poses & Dress Tips", href: "/blog/best-photo-ideas-for-marriage-biodata-poses-dress-background" },
  ];

  return (
    <SeoLandingPage
      hero={heroData}
      seoContent={seoContentData}
      faqs={faqs}
      relatedLinks={relatedLinks}
      breadcrumbItems={[
        { name: "Home", url: "https://rishtamaker.in" },
        { name: "Marriage Biodata With Photo", url: "https://rishtamaker.in/marriage-biodata-with-photo" },
      ]}
    />
  );
}
