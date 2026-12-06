import React from "react";
import Link from "next/link";

export interface TemplateSeoContent {
  title: string;
  subtitle: string;
  palette: string;
  bestFor: string;
  styleLabel: string;
  blocks: Array<{ title: string; text: React.ReactNode[] }>;
  benefits: string[];
  faqs: Array<{ q: string; a: string }>;
}

export const templateLongContent: Record<string, TemplateSeoContent> = {
  "hindu-biodata-template": {
    title: "Honoring Tradition: The Royal Maroon Hindu Biodata Template",
    subtitle:
      "Deep maroon borders paired with auspicious gold accents and dedicated space for Gotra, Rashi, Nakshatra, and family heritage.",
    palette: "Deep Maroon, Antique Gold & Warm Ivory",
    bestFor: "Traditional Hindu grooms, cultural introductions, and families prioritizing Kundali matching",
    styleLabel: "Traditional & Ornate",
    blocks: [
      {
        title: "A Design Rooted in Auspicious Indian Heritage",
        text: [
          <>
            For families where cultural values and astrological compatibility are central, the{" "}
            <strong>Royal Maroon (Hindu Biodata)</strong> template offers a dignified and ceremonial first impression.
            Maroon and gold are auspicious colors in Indian weddings, immediately signaling warmth, respect, and
            seriousness to elders and prospective parents.
          </>,
          <>
            Unlike cluttered scanned sheets, this layout balances traditional styling with crisp, modern spacing so your
            name, portrait, career, and family lineage remain effortless to read on mobile phones and A4 printouts. For
            more inspiration, browse our{" "}
            <Link href="/blog/what-is-kundali-matching-details-before-arranged-marriage" className="text-[#b11e24] hover:underline">
              Kundali matching biodata guide
            </Link>
            .
          </>,
        ],
      },
      {
        title: "Dedicated Sections for Horoscope & Family Lineage",
        text: [
          <>
            This format accommodates exact birth time, birth place, Gotra, Rashi, Nakshatra, and Manglik status without
            crowding your educational or career highlights. You can also add custom fields for Naniyal (maternal uncle)
            details or switch headings into Devanagari using our{" "}
            <Link href="/hindi-biodata" className="text-[#b11e24] hover:underline">
              Hindi biodata builder
            </Link>
            .
          </>,
        ],
      },
    ],
    benefits: [
      "Auspicious maroon and gold header styling suited for Hindu & traditional proposals",
      "Room for Date, Time & Place of Birth alongside Gotra, Rashi, and Manglik fields",
      "Supports both English and Hindi (Devanagari) text seamlessly",
      "Locked single-page A4 proportions for crisp WhatsApp sharing and printing",
    ],
    faqs: [
      {
        q: "Can I add a religious header like Ganeshaye Namah to Royal Maroon?",
        a: "Yes. Inside the RishtaMaker builder, you can edit section titles or add custom top fields in English or Hindi before downloading your PDF.",
      },
      {
        q: "Is the Royal Maroon Hindu biodata template free to download?",
        a: "Yes, Royal Maroon is one of our 10 standard templates and is 100% free to customize and export as a high-resolution PDF without logging in.",
      },
      {
        q: "Can I remove caste or Gotra fields if my family doesn't need them?",
        a: "Yes. Every field row and section in the builder can be edited, renamed, or deleted with one click.",
      },
    ],
  },

  "floral-cream": {
    title: "Graceful & Timeless: The Golden Floral Cream Biodata Template",
    subtitle:
      "A warm ivory-cream canvas framed with delicate golden floral corners—loved for elegant bride introductions.",
    palette: "Warm Cream, Champagne Gold & Soft Crimson",
    bestFor: "Brides and families wanting a gentle, festive, and refined presentation",
    styleLabel: "Floral & Elegant",
    blocks: [
      {
        title: "Why Golden Floral Is Our Most Popular Bride Format",
        text: [
          <>
            The <strong>Golden Floral</strong> template combines a soothing cream background with delicate golden corner
            florals that feel celebratory yet understated. Instead of heavy borders that overpower your text, the botanical
            corners naturally draw attention to your portrait and personal introduction.
          </>,
          <>
            It pairs effortlessly with both ethnic portraits (saree or salwar-kurta) and smart-casual photographs, making it a
            favorite for working women and family-oriented brides alike. Explore writing ideas in our{" "}
            <Link href="/biodata-for-girl" className="text-[#b11e24] hover:underline">
              biodata format for girl
            </Link>{" "}
            guide.
          </>,
        ],
      },
      {
        title: "Balanced Space for Education, Career & Family Values",
        text: [
          <>
            With clean horizontal spacing and refined typography, Golden Floral gives equal prominence to academic
            degrees, career roles, hobbies, and family background. Share it cleanly on WhatsApp or print it on ivory matte
            paper for family meetings.
          </>,
        ],
      },
    ],
    benefits: [
      "Soft cream and champagne-gold floral corner framing",
      "Designed to flatter warm, sunlit bride portraits",
      "Clean hierarchy for qualifications, profession, and family details",
      "Zero watermarks and instant free A4 PDF download",
    ],
    faqs: [
      {
        q: "Who is the Golden Floral biodata template best suited for?",
        a: "It is especially popular for girls' matrimonial profiles, offering a graceful, warm, and festive aesthetic without feeling cluttered.",
      },
      {
        q: "What outfit colors look best in a photo for Golden Floral?",
        a: "Maroon, emerald, pastel pink, mustard, or royal blue ethnic and formal outfits contrast beautifully against the cream and gold frame.",
      },
      {
        q: "Can I add an About Me or Partner Expectations section to Golden Floral?",
        a: "Yes. Click Add New Section in the builder to include About Me, Hobbies, or Partner Expectations and watch the preview update live.",
      },
    ],
  },

  "simple-biodata-format": {
    title: "The Power of Clarity: Sacred Classic Simple Biodata Format",
    subtitle:
      "A crisp white traditional layout with clean side portrait placement and top mantra styling for effortless readability.",
    palette: "Pure White, Classic Maroon & Charcoal Ink",
    bestFor: "Civil service aspirants, doctors, teachers, and families preferring pure clarity",
    styleLabel: "Simple & Classic",
    blocks: [
      {
        title: "Why a Simple Biodata Format Builds Instant Trust",
        text: [
          <>
            Sometimes, less truly is more. The <strong>Sacred Classic</strong> format is crafted for families who value
            transparency, readability, and calm elegance over heavy ornamentation. On a clean white background, every line
            of personal, educational, and family information stands out immediately.
          </>,
          <>
            Older family members and elders find white-background biodatas especially easy to read on smartphones and
            printouts, making this layout universally respected across communities. Read more in our{" "}
            <Link href="/simple-biodata-format" className="text-[#b11e24] hover:underline">
              simple biodata format overview
            </Link>
            .
          </>,
        ],
      },
      {
        title: "Ink-Friendly Printing & Fast Mobile Loading",
        text: [
          <>
            Because Sacred Classic avoids dense background fills, it prints cleanly on any home or office printer with crisp
            edges and zero ink smudging—ideal for government employees, doctors, and traditional family introductions.
          </>,
        ],
      },
    ],
    benefits: [
      "Ultra-readable white canvas that elders can scan without zooming",
      "Side portrait placement keeps personal details neatly aligned",
      "Most ink-friendly layout for frequent printing at home or print shops",
      "Ideal for Hindi, Marathi, English, and regional language input",
    ],
    faqs: [
      {
        q: "Is Sacred Classic good for both boys and girls?",
        a: "Yes. While tagged primarily for grooms, its clean white layout and classic header make it a timeless gender-neutral choice.",
      },
      {
        q: "Why choose Sacred Classic over an ornate border template?",
        a: "Sacred Classic maximizes text clarity, prints cheaply without heavy ink coverage, and appeals strongly to academic and government-service families.",
      },
      {
        q: "Can I customize the fields in Sacred Classic?",
        a: "Yes. Every label, section heading, and value can be added, renamed, or removed inside the RishtaMaker builder.",
      },
    ],
  },

  "elegant-heritage": {
    title: "Warm Sophistication: The Elegant Heritage Biodata Template",
    subtitle:
      "Refined heritage brown and warm sand tones crafted for dignified, cultured family introductions.",
    palette: "Heritage Umber, Antique Bronze & Sand Cream",
    bestFor: "Grooms and traditional-modern families seeking understated class",
    styleLabel: "Traditional & Heritage",
    blocks: [
      {
        title: "Understated Heritage Without Visual Clutter",
        text: [
          <>
            The <strong>Elegant Heritage</strong> template bridges classic Indian warmth and modern restraint. Instead of
            bright reds or dark blacks, it uses earthy heritage brown and sand-cream tones that communicate maturity,
            stability, and quiet confidence.
          </>,
          <>
            It is widely chosen by business owners, chartered accountants, architects, and grooms who want a traditional
            sense of respect without overly ornate graphics. See how to craft a matching family section in our{" "}
            <Link href="/blog/how-to-introduce-your-family-in-marriage-biodata" className="text-[#b11e24] hover:underline">
              family introduction guide
            </Link>
            .
          </>,
        ],
      },
      {
        title: "Built for Both Business & Corporate Backgrounds",
        text: [
          <>
            Structured field rows allow parents to review education, business or job credentials, native place, and
            siblings in seconds—whether viewed on WhatsApp or printed on cream textured paper.
          </>,
        ],
      },
    ],
    benefits: [
      "Sophisticated umber-brown and warm sand palette",
      "Projects maturity and stability for business and professional grooms",
      "Clean row spacing for family background and ancestral hometown details",
      "Instant PDF download with zero sign-up required",
    ],
    faqs: [
      {
        q: "What makes Elegant Heritage different from Royal Maroon?",
        a: "Royal Maroon features festive deep red and bright gold accents, while Elegant Heritage uses calmer earthy brown and sand tones for a quieter, classic look.",
      },
      {
        q: "Does Elegant Heritage fit on a single page?",
        a: "Yes, standard personal, education, family, and contact sections fit cleanly on one A4-proportioned page.",
      },
      {
        q: "Can I switch to another template after typing my details?",
        a: "Yes. Your entered details and uploaded photo remain intact as you switch across all 10 templates in the builder.",
      },
    ],
  },

  "floral-pink": {
    title: "Soft & Graceful: The Blossom Pink Floral Biodata Template",
    subtitle:
      "Delicate rose-pink accents and gentle botanical framing crafted for warm, cheerful bride profiles.",
    palette: "Blossom Rose, Blush Ivory & Warm Plum",
    bestFor: "Brides seeking a soft, approachable, and feminine matrimonial design",
    styleLabel: "Floral & Soft",
    blocks: [
      {
        title: "A Warm, Welcoming Aesthetic for Bride Profiles",
        text: [
          <>
            <strong>Blossom Pink</strong> brings a gentle, joyful touch to your matrimonial introduction. With soft blush
            tints, subtle floral ornaments, and warm plum headings, it feels personal and graceful—ideal for brides who want
            their profile to feel approachable rather than overly formal.
          </>,
          <>
            Pair this design with a warm, sunlit portrait and a 3-sentence introduction using tips from our{" "}
            <Link href="/blog/best-marriage-biodata-format-for-girl-with-samples" className="text-[#b11e24] hover:underline">
              marriage biodata format for girl
            </Link>{" "}
            guide.
          </>,
        ],
      },
      {
        title: "Effortless Customization for Modern & Traditional Brides",
        text: [
          <>
            Whether you are highlighting an MBA, medical degree, creative profession, or family values and hobbies like
            painting and classical music, Blossom Pink keeps every detail legible and balanced on mobile screens.
          </>,
        ],
      },
    ],
    benefits: [
      "Gentle blush-pink floral borders that look warm on screens and in print",
      "Clear portrait framing with balanced section padding",
      "Great match for both working professionals and homemaker profiles",
      "100% free live preview and instant PDF export",
    ],
    faqs: [
      {
        q: "Is Blossom Pink too bright when printed on paper?",
        a: "No. Blossom Pink uses soft pastel blush tones and dark legible text, so it prints cleanly without looking neon or washed out.",
      },
      {
        q: "Can I protect my privacy while using Blossom Pink?",
        a: "Yes—you can list only your city instead of a full street address and enter a parent's contact number in the Contact Details section.",
      },
      {
        q: "How long does it take to generate the Blossom Pink PDF?",
        a: "Less than two minutes. Fill in the form, upload your photo, and click Download PDF.",
      },
    ],
  },

  "golden-vintage": {
    title: "Regal & Ornate: The Golden Vintage Marriage Biodata Template",
    subtitle:
      "Intricate vintage golden filigree frames and classic serif styling suited for both grooms and brides.",
    palette: "Antique Gold, Warm Parchment & Deep Burgundy",
    bestFor: "Formal family introductions, printed keepsakes, and traditional weddings",
    styleLabel: "Vintage & Royal",
    blocks: [
      {
        title: "Timeless Golden Filigree for Grand First Impressions",
        text: [
          <>
            Inspired by classic Indian wedding stationery, <strong>Golden Vintage</strong> frames your matrimonial details
            inside intricate antique-gold borders. It delivers a celebratory, heirloom quality that immediately catches the
            eye when forwarded across family groups.
          </>,
          <>
            Because its gold-and-parchment palette is gender-neutral, families frequently use Golden Vintage for both sons
            and daughters. Explore more comparisons in our{" "}
            <Link href="/blog/traditional-vs-modern-marriage-biodata-which-is-better" className="text-[#b11e24] hover:underline">
              Traditional vs Modern biodata guide
            </Link>
            .
          </>,
        ],
      },
      {
        title: "Made to Shine on Textured Paper & WhatsApp",
        text: [
          <>
            If you plan to print copies for temple pandits or formal home visits, Golden Vintage looks extraordinary on
            120–170 GSM ivory paper—while still remaining sharp and readable on smartphones.
          </>,
        ],
      },
    ],
    benefits: [
      "Intricate antique gold border inspired by royal Indian invitations",
      "Versatile gender-neutral design suitable for both boys and girls",
      "Ideal for printing on cream or textured A4 stationery",
      "Free instant PDF download with customizable cultural fields",
    ],
    faqs: [
      {
        q: "Can both boys and girls use the Golden Vintage template?",
        a: "Yes. Golden Vintage is designed as a gender-neutral royal layout that looks equally distinguished for grooms and brides.",
      },
      {
        q: "Does Golden Vintage support Kundali and Gotra fields?",
        a: "Yes. You can add Time of Birth, Place of Birth, Gotra, Rashi, and Nakshatra using the Add Field button in the builder.",
      },
      {
        q: "Is Golden Vintage a paid premium template?",
        a: "No—Golden Vintage is included among our 10 free standard templates on RishtaMaker.",
      },
    ],
  },

  "maroon-split": {
    title: "Structured & Crisp: The Maroon Split Marriage Biodata Template",
    subtitle:
      "A two-column split layout pairing a bold maroon profile sidebar with a clean white details column.",
    palette: "Rich Maroon, Crisp White & Warm Gold",
    bestFor: "Engineers, managers, and professionals who want quick scannability",
    styleLabel: "Modern Split",
    blocks: [
      {
        title: "Why Two-Column Split Layouts Are Easy to Scan",
        text: [
          <>
            Borrowed from modern executive resumes, the <strong>Maroon Split</strong> template separates your photo and
            key identity highlights into a rich maroon left sidebar while presenting your personal, career, and family
            details on a crisp white right panel.
          </>,
          <>
            Busy parents and matches can immediately spot your name, photo, and contact details on the left while reading
            qualifications and family background comfortably on the right. See career tips in our{" "}
            <Link href="/blog/marriage-biodata-for-it-professionals-software-engineers" className="text-[#b11e24] hover:underline">
              IT &amp; software engineer biodata guide
            </Link>
            .
          </>,
        ],
      },
      {
        title: "Balanced Blend of Modern Structure and Indian Color",
        text: [
          <>
            Even though the layout is modern and structured, the deep maroon sidebar retains a distinctly Indian wedding
            warmth—appealing equally to young professionals and traditional parents.
          </>,
        ],
      },
    ],
    benefits: [
      "Two-column executive layout keeps information scannable in seconds",
      "Deep maroon sidebar blends cultural warmth with modern structure",
      "High-contrast white content column for effortless reading",
      "Instant browser-based PDF generation with total privacy",
    ],
    faqs: [
      {
        q: "Who should choose the Maroon Split biodata template?",
        a: "Maroon Split is ideal for corporate professionals, engineers, MBAs, and grooms who want a modern structured layout without losing traditional maroon warmth.",
      },
      {
        q: "Does the two-column layout stay aligned when I add extra fields?",
        a: "Yes. Our builder keeps column alignment locked automatically even when you add or rename sections.",
      },
      {
        q: "Can I use Maroon Split for an NRI biodata?",
        a: "Yes, the sidebar and structured right panel work wonderfully for highlighting visa status, overseas city, and Indian family roots.",
      },
    ],
  },

  "modern-marriage-biodata": {
    title: "Sleek & Contemporary: The Midnight Modern Biodata Template",
    subtitle:
      "A bold dark-themed executive layout crafted for modern professionals, tech leaders, and urban matches.",
    palette: "Midnight Charcoal, Slate Gray & Crisp White",
    bestFor: "Software engineers, doctors, architects, NRIs, and corporate professionals",
    styleLabel: "Modern & Dark",
    blocks: [
      {
        title: "Why Choose the Midnight Modern Marriage Biodata?",
        text: [
          <>
            In today&apos;s digital-first matchmaking, the first impression happens on a smartphone screen. The{" "}
            <strong>Midnight Modern</strong> template breaks away from traditional floral borders with a sleek,
            dark-toned header, sharp geometric framing, and contemporary typography.
          </>,
          <>
            It is especially popular among software engineers, consultants, architects, and NRI professionals who want their
            profile to look polished, progressive, and effortless to read on WhatsApp. Read our{" "}
            <Link href="/modern-marriage-biodata-template" className="text-[#b11e24] hover:underline">
              modern marriage biodata overview
            </Link>{" "}
            for more styling ideas.
          </>,
        ],
      },
      {
        title: "Clean Hierarchy for Career & Lifestyle Details",
        text: [
          <>
            Structured sections keep your education, job role, hobbies, and family background crisp without visual noise—so
            your personality and achievements remain the center of attention.
          </>,
        ],
      },
    ],
    benefits: [
      "Distinctive dark-slate aesthetic that stands out from traditional cream templates",
      "Tailored for IT professionals, MBAs, doctors, and urban grooms",
      "Optimized typography for crisp mobile WhatsApp viewing",
      "100% free customization and instant PDF export",
    ],
    faqs: [
      {
        q: "Is Midnight Modern suitable for sharing on WhatsApp?",
        a: "Yes, its high-contrast typography and structured blocks look razor-sharp on both dark-mode and light-mode phone screens.",
      },
      {
        q: "Should I print Midnight Modern or share it digitally?",
        a: "Midnight Modern looks phenomenal as a digital PDF on WhatsApp and email; if you plan to print many copies at home, Sacred Classic or Ocean Minimal uses less printer ink.",
      },
      {
        q: "Can I customize Midnight Modern for a girl or NRI profile?",
        a: "Yes. Every section and field can be edited freely for any gender, profession, or country.",
      },
    ],
  },

  "ocean-wave": {
    title: "Fresh & Minimalist: The Ocean Minimal Marriage Biodata Template",
    subtitle:
      "Calm ocean-blue accents, airy whitespace, and rounded borders for a modern, gender-neutral profile.",
    palette: "Ocean Blue, Crisp White & Slate Navy",
    bestFor: "Modern boys and girls seeking a clean, approachable, clutter-free layout",
    styleLabel: "Modern & Minimal",
    blocks: [
      {
        title: "Calm, Clean & Effortlessly Approachable",
        text: [
          <>
            <strong>Ocean Minimal</strong> swaps heavy traditional motifs for serene ocean-blue accents, gentle rounded
            frames, and generous breathing room. The result is a refreshing, optimistic biodata that feels modern and warm
            without trying too hard.
          </>,
          <>
            Because its blue-and-white palette is completely gender-neutral, Ocean Minimal works equally well for both
            grooms and brides—especially in urban, dual-career, or NRI introductions. Compare styles in our{" "}
            <Link href="/blog/10-best-marriage-biodata-designs-for-boys-and-girls" className="text-[#b11e24] hover:underline">
              10 best marriage biodata designs
            </Link>{" "}
            guide.
          </>,
        ],
      },
      {
        title: "Designed for Rapid Mobile Scanning",
        text: [
          <>
            High-contrast navy text over a pure white canvas ensures parents and matches can read every field smoothly on
            any phone screen—and it prints cleanly on standard A4 paper too.
          </>,
        ],
      },
    ],
    benefits: [
      "Refreshing ocean-blue palette suitable for both boys and girls",
      "Generous whitespace prevents visual fatigue on mobile screens",
      "Clean, ink-friendly white body for easy printing",
      "Editable fields for About Me, Partner Preferences, and Family Details",
    ],
    faqs: [
      {
        q: "Is Ocean Minimal good for both boys and girls?",
        a: "Yes. Ocean Minimal is one of our most versatile gender-neutral designs, loved by both young men and women.",
      },
      {
        q: "Can I include horoscope details in Ocean Minimal?",
        a: "Yes—you can add Gotra, Rashi, Time of Birth, and Place of Birth using Add Field, or omit them for a purely modern bio.",
      },
      {
        q: "How do I download Ocean Minimal as a PDF?",
        a: "Click Use This Template to open Ocean Minimal directly in the builder, edit your details, and click Download PDF.",
      },
    ],
  },

  "teal-gold": {
    title: "Distinctive & Polished: The Teal Gold Marriage Biodata Template",
    subtitle:
      "Rich jewel-toned teal accented with refined gold lines—crafted for confident, modern bride profiles.",
    palette: "Deep Teal, Warm Gold & Ivory White",
    bestFor: "Working women, doctors, architects, and brides wanting a unique royal-modern mix",
    styleLabel: "Elegant & Unique",
    blocks: [
      {
        title: "Why Teal & Gold Stands Out From Typical Pink Templates",
        text: [
          <>
            While cream and pink are classic favorites, the <strong>Teal Gold</strong> template offers a refreshing jewel-toned
            alternative that feels both graceful and confident. Deep teal radiates calm sophistication, while subtle gold
            accents preserve the warmth of an Indian celebration.
          </>,
          <>
            It is a standout pick for doctors, architects, designers, finance professionals, and modern brides who want a
            unique aesthetic. Pair it with thoughtful expectations from our{" "}
            <Link href="/blog/how-to-write-partner-preferences-without-sounding-demanding" className="text-[#b11e24] hover:underline">
              partner preferences writing guide
            </Link>
            .
          </>,
        ],
      },
      {
        title: "Tailored Balance of Career & Family Warmth",
        text: [
          <>
            Teal Gold organizes your education, profession, hobbies, and family background into crisp, structured sections
            so nothing gets overlooked—whether reviewed on WhatsApp or printed in color.
          </>,
        ],
      },
    ],
    benefits: [
      "Unique jewel-toned teal and gold palette that stands out immediately",
      "Balances modern professional confidence with festive Indian warmth",
      "Flattering portrait frame and clear multi-section typography",
      "Free to customize and download instantly without registration",
    ],
    faqs: [
      {
        q: "Who is the Teal Gold marriage biodata template designed for?",
        a: "Teal Gold is tailored especially for modern brides and working professionals who want a distinctive, refined alternative to traditional pink or maroon formats.",
      },
      {
        q: "Can a boy also use the Teal Gold template?",
        a: "Yes—all templates on RishtaMaker are fully customizable, and teal with gold works well for anyone who likes the color palette.",
      },
      {
        q: "Will my uploaded photo fit cleanly inside Teal Gold?",
        a: "Yes. Our built-in ImagePicker automatically frames your uploaded portrait neatly inside the template layout.",
      },
    ],
  },
};
