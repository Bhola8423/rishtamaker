import { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/shared/page-shell";
import Link from "next/link";
import Image from "next/image";
import { getPostBySlug, getAllPosts, type BlogCategory, type BlogLayoutVariant } from "@/lib/blog";
import { BlogNavigationHandler } from "@/components/blog/blog-navigation-handler";
import {
  Heart,
  HeartHandshake,
  HandHeart,
  HouseHeart,
  BookHeart,
  FileHeart,
  MessageCircleHeart,
  Sparkles,
  ArrowRight,
  Clock,
  BookOpen,
  ListChecks,
} from "lucide-react";

const LAYOUT_VARIANTS: BlogLayoutVariant[] = [
  "magazine-split",
  "immersive-banner",
  "playbook-cards",
  "classic",
];

function resolveLayoutVariant(slug: string, explicit?: BlogLayoutVariant): BlogLayoutVariant {
  if (explicit) return explicit;
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  }
  return LAYOUT_VARIANTS[hash % LAYOUT_VARIANTS.length];
}

function slugifyHeading(text: string): string {
  return (
    "sec-" +
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      .slice(0, 48)
  );
}

type CategoryVisualTheme = {
  badgeBg: string;
  badgeText: string;
  accentColor: string;
  gradientClass: string;
  patternType: "mandala" | "hearts" | "lotus" | "paisley" | "geometric" | "lattice";
  bondingLabel: string;
};

function getCategoryTheme(category: BlogCategory): CategoryVisualTheme {
  switch (category) {
    case "Biodata Guides":
      return {
        badgeBg: "bg-rose-50 border-rose-200/70",
        badgeText: "text-[#b11e24]",
        accentColor: "#b11e24",
        gradientClass: "from-rose-500/[0.06] via-amber-500/[0.03] to-transparent",
        patternType: "mandala",
        bondingLabel: "Thoughtful First Impressions",
      };
    case "Templates & Formats":
      return {
        badgeBg: "bg-amber-50 border-amber-200/70",
        badgeText: "text-amber-800",
        accentColor: "#b45309",
        gradientClass: "from-amber-500/[0.07] via-rose-500/[0.03] to-transparent",
        patternType: "lattice",
        bondingLabel: "Crafted for Lasting Bonds",
      };
    case "Tips & Advice":
      return {
        badgeBg: "bg-pink-50 border-pink-200/70",
        badgeText: "text-rose-700",
        accentColor: "#be123c",
        gradientClass: "from-pink-500/[0.06] via-red-500/[0.03] to-transparent",
        patternType: "hearts",
        bondingLabel: "Building Trust & Understanding",
      };
    case "Religion-Based Biodata":
      return {
        badgeBg: "bg-orange-50 border-orange-200/70",
        badgeText: "text-orange-800",
        accentColor: "#9a3412",
        gradientClass: "from-orange-500/[0.06] via-amber-500/[0.04] to-transparent",
        patternType: "lotus",
        bondingLabel: "Sacred Traditions & Harmony",
      };
    case "Regional (India-focused)":
      return {
        badgeBg: "bg-emerald-50 border-emerald-200/70",
        badgeText: "text-emerald-800",
        accentColor: "#047857",
        gradientClass: "from-emerald-500/[0.05] via-amber-500/[0.03] to-transparent",
        patternType: "paisley",
        bondingLabel: "Cultural Roots & Family Ties",
      };
    case "Tools & Comparisons":
    default:
      return {
        badgeBg: "bg-indigo-50 border-indigo-200/70",
        badgeText: "text-indigo-800",
        accentColor: "#4338ca",
        gradientClass: "from-indigo-500/[0.05] via-rose-500/[0.03] to-transparent",
        patternType: "geometric",
        bondingLabel: "Modern Matchmaking Clarity",
      };
  }
}

function CategoryBondingIcon({ category, className = "w-4 h-4" }: { category: BlogCategory; className?: string }) {
  switch (category) {
    case "Biodata Guides":
      return <BookHeart className={className} />;
    case "Templates & Formats":
      return <FileHeart className={className} />;
    case "Tips & Advice":
      return <HeartHandshake className={className} />;
    case "Religion-Based Biodata":
      return <HandHeart className={className} />;
    case "Regional (India-focused)":
      return <HouseHeart className={className} />;
    case "Tools & Comparisons":
    default:
      return <MessageCircleHeart className={className} />;
  }
}

function DecorativePatternOverlay({ patternType }: { patternType: CategoryVisualTheme["patternType"] }) {
  const patternId = `blog-pattern-${patternType}`;
  return (
    <svg className="absolute inset-0 h-full w-full opacity-[0.045] pointer-events-none" aria-hidden="true">
      <defs>
        {patternType === "hearts" && (
          <pattern id={patternId} width="64" height="64" patternUnits="userSpaceOnUse">
            <path d="M32 42s-10-6.4-10-13a5.5 5.5 0 0 1 10-3.1A5.5 5.5 0 0 1 42 29c0 6.6-10 13-10 13z" fill="none" stroke="#b11e24" strokeWidth="1.5" />
            <circle cx="8" cy="8" r="1.5" fill="#d7a347" />
          </pattern>
        )}
        {patternType === "mandala" && (
          <pattern id={patternId} width="80" height="80" patternUnits="userSpaceOnUse">
            <circle cx="40" cy="40" r="24" fill="none" stroke="#b11e24" strokeWidth="1.2" strokeDasharray="4 4" />
            <circle cx="40" cy="40" r="10" fill="none" stroke="#d7a347" strokeWidth="1.2" />
            <path d="M40 35s-4-2.5-4-5a2.2 2.2 0 0 1 4-1.2A2.2 2.2 0 0 1 44 30c0 2.5-4 5-4 5z" fill="#b11e24" opacity="0.6" transform="translate(0 8)" />
          </pattern>
        )}
        {patternType === "lattice" && (
          <pattern id={patternId} width="56" height="56" patternUnits="userSpaceOnUse">
            <path d="M28 0L56 28L28 56L0 28Z" fill="none" stroke="#b11e24" strokeWidth="1.2" />
            <circle cx="28" cy="28" r="3" fill="#d7a347" />
          </pattern>
        )}
        {patternType === "lotus" && (
          <pattern id={patternId} width="72" height="72" patternUnits="userSpaceOnUse">
            <path d="M36 16C42 26 42 36 36 44C30 36 30 26 36 16Z" fill="none" stroke="#b11e24" strokeWidth="1.2" />
            <path d="M22 26C30 28 34 36 36 44C28 40 22 34 22 26Z" fill="none" stroke="#d7a347" strokeWidth="1.2" />
            <path d="M50 26C42 28 38 36 36 44C44 40 50 34 50 26Z" fill="none" stroke="#d7a347" strokeWidth="1.2" />
          </pattern>
        )}
        {patternType === "paisley" && (
          <pattern id={patternId} width="70" height="70" patternUnits="userSpaceOnUse">
            <path d="M35 16c9 0 14 7 14 15 0 10-8 18-16 20 3-4 4-8 2-12-3-5-10-4-10-11 0-7 4-12 10-12z" fill="none" stroke="#047857" strokeWidth="1.3" />
            <circle cx="35" cy="27" r="2.5" fill="#d7a347" />
          </pattern>
        )}
        {patternType === "geometric" && (
          <pattern id={patternId} width="60" height="60" patternUnits="userSpaceOnUse">
            <rect x="14" y="14" width="32" height="32" rx="8" fill="none" stroke="#4338ca" strokeWidth="1.2" />
            <path d="M30 25s-4-2.5-4-5a2.2 2.2 0 0 1 4-1.2A2.2 2.2 0 0 1 34 20c0 2.5-4 5-4 5z" fill="#b11e24" transform="translate(0 7)" />
          </pattern>
        )}
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const post = getPostBySlug(resolvedParams.slug);
  
  if (!post) {
    return { title: "Post Not Found" };
  }

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    keywords: post.tags,
    alternates: {
      canonical: `https://rishtamaker.in/blog/${post.slug}`,
    },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      url: `https://rishtamaker.in/blog/${post.slug}`,
      siteName: "RishtaMaker",
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      images: [
        {
          url: post.coverImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.metaDescription,
      images: [post.coverImage],
    },
  };
}

// Generate static paths for all known posts
export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = getPostBySlug(resolvedParams.slug);

  if (!post) {
    notFound();
  }

  const theme = getCategoryTheme(post.category);
  const layoutVariant = resolveLayoutVariant(post.slug, post.layoutVariant);
  const wordCount = post.content.replace(/[#>*`|[\]()-]/g, " ").trim().split(/\s+/).filter(Boolean).length;
  const readingMinutes = Math.max(2, Math.ceil(wordCount / 210));
  const tocItems: { id: string; title: string }[] = [];

  // Format Markdown into styled HTML while supporting headings, tables, numbered lists, bullet lists, blockquotes, bold, italic, and links
  const formatInline = (text: string) =>
    text
      .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" class="text-[#b11e24] font-semibold hover:underline">$1</a>')
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-slate-900">$1</strong>')
      .replace(/\*(.*?)\*/g, '<em class="italic text-slate-800">$1</em>');

  const heartBulletSvg = '<svg class="w-4 h-4 text-[#b11e24] fill-[#b11e24]/15 shrink-0 mt-1.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>';

  const rawLines = post.content.split('\n');
  const renderedBlocks: string[] = [];

  for (let i = 0; i < rawLines.length; i++) {
    const processed = rawLines[i].trim();
    if (!processed) continue;

    // Handle Markdown Tables: | col1 | col2 |
    if (processed.startsWith('|') && processed.endsWith('|')) {
      const tableLines: string[] = [];
      while (i < rawLines.length) {
        const tl = rawLines[i].trim();
        if (tl.startsWith('|') && tl.endsWith('|')) {
          tableLines.push(tl);
          i++;
        } else {
          i--;
          break;
        }
      }
      if (tableLines.length >= 2) {
        const parseCells = (row: string) => row.slice(1, -1).split('|').map((c) => c.trim());
        const headers = parseCells(tableLines[0]);
        const bodyRows = tableLines
          .slice(1)
          .filter((r) => !/^\|[\s:|-]+\|$/.test(r))
          .map(parseCells);
        const headHtml = headers
          .map((h) => `<th class="px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-white whitespace-nowrap">${formatInline(h)}</th>`)
          .join('');
        const bodyHtml = bodyRows
          .map(
            (cols, rIdx) =>
              `<tr class="${rIdx % 2 === 0 ? 'bg-white' : 'bg-rose-50/35'} border-t border-rose-100/70">${cols
                .map((c, cIdx) => `<td class="px-5 py-4 text-sm sm:text-[0.95rem] leading-relaxed ${cIdx === 0 ? 'font-semibold text-slate-900' : 'text-slate-700'}">${formatInline(c)}</td>`)
                .join('')}</tr>`
          )
          .join('');
        renderedBlocks.push(
          `<div class="my-8 overflow-x-auto rounded-2xl border border-rose-100 shadow-sm bg-white"><table class="w-full text-left border-collapse"><thead><tr class="bg-gradient-to-r from-[#8e1933] to-[#b11e24]">${headHtml}</tr></thead><tbody>${bodyHtml}</tbody></table></div>`
        );
        continue;
      }
    }

    // Handle Horizontal Rules
    if (processed === '---') {
      renderedBlocks.push('<div class="my-10 flex items-center justify-center gap-4"><span class="h-px flex-1 bg-gradient-to-r from-transparent via-rose-200 to-rose-200"></span><span class="text-[#b11e24]/70 text-sm">♥</span><span class="h-px flex-1 bg-gradient-to-l from-transparent via-rose-200 to-rose-200"></span></div>');
      continue;
    }

    // Handle Headers
    if (processed.startsWith('### ')) {
      renderedBlocks.push(`<h3 class="text-2xl font-[family-name:var(--font-display)] font-semibold text-slate-900 mt-8 mb-4 tracking-tight flex items-center gap-2.5"><span class="inline-block h-2 w-2 rounded-full bg-[#b11e24]"></span><span>${formatInline(processed.replace(/^###\s+/, ''))}</span></h3>`);
      continue;
    }

    if (processed.startsWith('## ')) {
      const headingText = processed.replace(/^##\s+/, '');
      const cleanTitle = headingText.replace(/\*\*/g, '').trim();
      const headingId = slugifyHeading(cleanTitle);
      tocItems.push({ id: headingId, title: cleanTitle });
      renderedBlocks.push(`<h2 id="${headingId}" class="scroll-mt-24 text-3xl font-[family-name:var(--font-display)] font-semibold text-slate-900 mt-12 mb-6 tracking-tight pb-3 border-b border-rose-100/80">${formatInline(headingText)}</h2>`);
      continue;
    }

    // Handle Blockquotes
    if (processed.startsWith('> ')) {
      renderedBlocks.push(`<blockquote class="my-7 border-l-4 border-[#b11e24] bg-gradient-to-r from-rose-50/80 via-white to-amber-50/40 px-6 py-5 rounded-r-2xl text-[1.06rem] text-slate-700 leading-relaxed shadow-sm border border-l-4 border-rose-100">${formatInline(processed.replace(/^>\s+/, ''))}</blockquote>`);
      continue;
    }

    // Handle Numbered Lists: 1. item
    const numberedMatch = processed.match(/^(\d+)\.\s+(.*)$/);
    if (numberedMatch) {
      renderedBlocks.push(`<p class="text-[1.1rem] text-slate-700 leading-[1.7] mb-3.5 font-normal ml-1 flex items-start gap-3.5"><span class="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-100 text-[#b11e24] text-xs font-extrabold mt-1">${numberedMatch[1]}</span><span>${formatInline(numberedMatch[2])}</span></p>`);
      continue;
    }

    // Handle Bullet Points with Heart icon
    if (processed.startsWith('- ')) {
      renderedBlocks.push(`<p class="text-[1.1rem] text-slate-700 leading-[1.7] mb-3 font-normal ml-2 flex items-start gap-3">${heartBulletSvg}<span>${formatInline(processed.replace(/^-\s+/, ''))}</span></p>`);
      continue;
    }

    // Handle Images: ![alt](url)
    const imgMatch = processed.match(/!\[(.*?)\]\((.*?)\)/);
    if (imgMatch) {
      renderedBlocks.push(`
        <figure class="my-12 relative">
          <img src="${imgMatch[2]}" alt="${imgMatch[1]}" loading="lazy" decoding="async" class="rounded-[2rem] w-full shadow-lg border border-slate-100" />
          <figcaption class="text-center text-sm text-slate-500 mt-4 italic">${imgMatch[1]}</figcaption>
        </figure>
      `);
      continue;
    }

    renderedBlocks.push(`<p class="text-[1.13rem] text-slate-700 leading-[1.78] mb-6 font-normal">${formatInline(processed)}</p>`);
  }

  const formattedContent = renderedBlocks.join('');

  const relatedPosts = getAllPosts()
    .filter(p => p.slug !== post.slug && p.category === post.category)
    .slice(0, 3);

  // ... (schemas stay same)
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    image: `https://rishtamaker.in${post.coverImage}`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://rishtamaker.in/blog/${post.slug}`,
    },
    author: {
      "@type": "Organization",
      name: post.author
    },
    publisher: {
      "@type": "Organization",
      name: "RishtaMaker",
      logo: {
        "@type": "ImageObject",
        url: "https://rishtamaker.in/images/short_logo.png"
      }
    },
    datePublished: post.date,
    dateModified: post.date,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://rishtamaker.in" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://rishtamaker.in/blog" },
      { "@type": "ListItem", position: 3, name: post.title, item: `https://rishtamaker.in/blog/${post.slug}` },
    ],
  };

  const faqSchema = post.faqs && post.faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faqs.map(faq => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  } : null;

  return (
    <PageShell>
      <BlogNavigationHandler>
      {/* Schema Markup for SEO */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}

      <div className="relative overflow-hidden bg-[#fffdfc]">
        {/* Decorative Background Elements & Category Pattern */}
        <DecorativePatternOverlay patternType={theme.patternType} />
        <div className={`absolute inset-0 bg-gradient-to-b ${theme.gradientClass} pointer-events-none`} />
        <div className="absolute top-0 right-0 h-[600px] w-[600px] rounded-full bg-red-500/[0.03] blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        
        <article className={`relative container mx-auto px-6 py-12 sm:py-20 ${layoutVariant === "immersive-banner" ? "max-w-5xl" : "max-w-6xl"}`}>
          
          {/* Breadcrumbs */}
          <nav className="flex items-center space-x-3 text-xs font-bold uppercase tracking-widest text-slate-600 mb-8 overflow-x-auto whitespace-nowrap pb-2 no-scrollbar">
            <Link href="/" className="hover:text-[#b11e24] transition-colors">Home</Link>
            <span className="text-slate-400">/</span>
            <Link href="/blog" className="hover:text-[#b11e24] transition-colors">Blog</Link>
            <span className="text-slate-400">/</span>
            <span className="text-[#b11e24] inline-flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5 fill-[#b11e24]/20" />
              {post.category}
            </span>
          </nav>

          {/* Header & Hero Showcase by Layout Variant */}
          {layoutVariant === "magazine-split" && (
            <header className="mb-16 rounded-[2.5rem] border border-rose-100/80 bg-gradient-to-br from-rose-50/70 via-white to-amber-50/40 p-7 sm:p-10 lg:p-12 shadow-[0_24px_60px_rgba(177,30,36,0.06)]">
              <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-8 lg:gap-12 items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-slate-600 mb-5">
                    <span className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-bold uppercase tracking-wider border ${theme.badgeBg} ${theme.badgeText}`}>
                      <CategoryBondingIcon category={post.category} className="w-3.5 h-3.5" />
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700">
                      <Clock className="w-3.5 h-3.5 text-[#b11e24]" />
                      {readingMinutes} min read
                    </span>
                  </div>
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-[family-name:var(--font-display)] font-semibold text-slate-900 tracking-tight leading-[1.1] mb-5">
                    {post.title}
                  </h1>
                  <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-600 pt-4 border-t border-rose-100/80">
                    <span>By <strong className="text-slate-900">{post.author}</strong></span>
                    <span className="w-1 h-1 rounded-full bg-slate-300" />
                    <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</time>
                  </div>
                </div>
                <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-slate-100 rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white ring-1 ring-rose-100">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    loading="eager"
                    fetchPriority="high"
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 520px"
                  />
                </div>
              </div>
            </header>
          )}

          {layoutVariant === "immersive-banner" && (
            <header className="mb-16">
              <div className="relative rounded-[2.5rem] bg-[#2a050c] text-white p-8 sm:p-12 lg:p-14 overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(215,163,71,0.18),_transparent_55%)] pointer-events-none" />
                <div className="relative z-10 max-w-4xl">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider mb-6">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#fcd071]">
                      <CategoryBondingIcon category={post.category} className="w-3.5 h-3.5" />
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 text-slate-200">
                      <Clock className="w-3.5 h-3.5 text-[#fcd071]" />
                      {readingMinutes} min read
                    </span>
                    <time className="text-slate-300 font-medium normal-case tracking-normal" dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </time>
                  </div>
                  <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-[family-name:var(--font-display)] font-semibold text-white tracking-tight leading-[1.1] mb-6">
                    {post.title}
                  </h1>
                  <p className="text-lg sm:text-xl text-slate-200 leading-relaxed max-w-3xl">
                    {post.excerpt}
                  </p>
                </div>
              </div>
              <div className="relative -mt-6 mx-3 sm:mx-8 aspect-[16/9] bg-slate-100 rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white ring-1 ring-rose-100">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  className="object-cover"
                  sizes="(max-width: 1200px) 100vw, 1080px"
                />
              </div>
              {tocItems.length > 0 && (
                <div className="mt-10 rounded-2xl border border-rose-100 bg-rose-50/40 p-5 sm:p-6">
                  <p className="text-xs font-black uppercase tracking-widest text-slate-600 mb-3 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#b11e24]" />
                    Inside This Guide
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {tocItems.map((item) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className="inline-flex items-center rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 border border-rose-100 hover:border-[#b11e24] hover:text-[#b11e24] transition-colors"
                      >
                        {item.title}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </header>
          )}

          {layoutVariant === "playbook-cards" && (
            <header className="mb-16">
              <div className="text-center max-w-3xl mx-auto mb-10">
                <div className="inline-flex flex-wrap justify-center items-center gap-2.5 text-xs font-semibold mb-6">
                  <span className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full font-bold uppercase tracking-wider border ${theme.badgeBg} ${theme.badgeText}`}>
                    <CategoryBondingIcon category={post.category} className="w-3.5 h-3.5" />
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-700">
                    <Clock className="w-3.5 h-3.5 text-[#b11e24]" />
                    {readingMinutes} min read
                  </span>
                </div>
                <h1 className="text-3xl sm:text-5xl font-[family-name:var(--font-display)] font-semibold text-slate-900 tracking-tight leading-[1.09] mb-6">
                  {post.title}
                </h1>
                <p className="text-lg sm:text-xl text-slate-600 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>
              <div className="relative aspect-[16/9] max-w-4xl mx-auto bg-slate-100 rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white ring-1 ring-amber-200/70">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 896px"
                />
                <div className="absolute bottom-5 left-5 z-10 inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-md px-4 py-2 text-xs font-bold text-[#b11e24] shadow-lg border border-rose-100">
                  <ListChecks className="w-4 h-4" />
                  <span>Practical Playbook • {new Date(post.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
                </div>
              </div>
            </header>
          )}

          {layoutVariant === "classic" && (
            <>
              <header className="mb-12 max-w-4xl">
                <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-slate-600 mb-8">
                  <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border ${theme.badgeBg} ${theme.badgeText}`}>
                    <CategoryBondingIcon category={post.category} className="w-3.5 h-3.5" />
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-50/80 border border-amber-200/60 text-amber-800 text-xs font-semibold">
                    <HeartHandshake className="w-3.5 h-3.5 text-[#b11e24]" />
                    {theme.bondingLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-600">
                    <Clock className="w-3.5 h-3.5 text-[#b11e24]" />
                    {readingMinutes} min read
                  </span>
                  <span className="w-1 h-1 rounded-full bg-slate-300" />
                  <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</time>
                </div>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-[family-name:var(--font-display)] font-semibold text-slate-900 tracking-tight leading-[1.08] mb-8">
                  {post.title}
                </h1>

                <p className="text-xl md:text-2xl text-slate-600 leading-relaxed font-normal">
                  {post.excerpt}
                </p>
              </header>

              <div className="relative mb-20">
                <div className="aspect-[16/9] w-full bg-slate-100 rounded-[2.5rem] overflow-hidden relative shadow-2xl border-4 border-white ring-1 ring-rose-100">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    loading="eager"
                    fetchPriority="high"
                    className="object-cover"
                    sizes="(max-width: 1200px) 100vw, 1200px"
                  />
                  <div className="absolute bottom-5 left-5 z-10 inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-md px-4 py-2 text-xs font-bold text-[#b11e24] shadow-lg border border-rose-100">
                    <Heart className="w-3.5 h-3.5 fill-[#b11e24]" />
                    <span>RishtaMaker Matchmaking Guide</span>
                  </div>
                </div>
              </div>
            </>
          )}

          <div className={layoutVariant === "immersive-banner" ? "max-w-4xl mx-auto" : "grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-16"}>
            {/* Main Content */}
            <div className={layoutVariant === "immersive-banner" ? "w-full" : "max-w-3xl"}>
              <div className="blog-content" dangerouslySetInnerHTML={{ __html: formattedContent }} />

              {/* FAQ Section */}
              {post.faqs && post.faqs.length > 0 && (
                <section className="mt-20 border-t border-rose-100 pt-16">
                  <div className="flex items-center gap-3 mb-10">
                    <div className="h-11 w-11 rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center text-[#b11e24]">
                      <MessageCircleHeart className="w-5 h-5" />
                    </div>
                    <h2 className="text-3xl font-[family-name:var(--font-display)] font-semibold text-slate-900 tracking-tight">Common Questions</h2>
                  </div>
                  <div className="space-y-6">
                    {post.faqs.map((faq, index) => (
                      <div key={index} className="bg-white rounded-3xl p-8 border border-rose-100/70 shadow-sm transition-all hover:shadow-md hover:border-rose-200">
                        <h3 className="text-xl font-bold text-slate-900 mb-3 flex items-start gap-3">
                          <Heart className="w-5 h-5 text-[#b11e24] fill-[#b11e24]/15 shrink-0 mt-1" />
                          <span>{faq.question}</span>
                        </h3>
                        <p className="text-[1.05rem] text-slate-600 leading-relaxed pl-8">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Sidebar / Secondary Area */}
            <aside className={layoutVariant === "immersive-banner" ? "mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-start" : "space-y-10"}>
              {/* Quick Jump Table of Contents in Sidebar */}
              {layoutVariant !== "immersive-banner" && tocItems.length > 0 && (
                <div className="p-6 rounded-[2rem] bg-white border border-rose-100/80 shadow-sm">
                  <h2 className="text-xs font-black uppercase tracking-widest text-slate-600 mb-4 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#b11e24]" />
                    In This Guide
                  </h2>
                  <nav className="flex flex-col gap-2.5">
                    {tocItems.map((item, idx) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className="text-xs sm:text-sm font-medium text-slate-700 hover:text-[#b11e24] transition-colors flex items-start gap-2"
                      >
                        <span className="text-[11px] font-bold text-[#b11e24]/80 mt-0.5">{idx + 1}.</span>
                        <span>{item.title}</span>
                      </a>
                    ))}
                  </nav>
                </div>
              )}

              {/* Author & Bonding Box */}
              <div className="p-7 rounded-[2rem] bg-gradient-to-br from-rose-50/70 via-white to-amber-50/50 border border-rose-100 shadow-sm">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-xs font-black uppercase tracking-widest text-slate-600">Curated With Care</h2>
                  <HandHeart className="w-5 h-5 text-[#b11e24]" />
                </div>
                <div className="flex items-center gap-4 mb-5">
                  <div className="h-12 w-12 rounded-full bg-[#b11e24] flex items-center justify-center text-white font-bold text-lg shadow-md">
                    <Heart className="w-5 h-5 fill-white" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">{post.author}</p>
                    <p className="text-xs text-slate-500">Matchmaking & Biodata Experts</p>
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-5">
                  Helping families begin meaningful conversations with warmth, clarity, and pride.
                </p>
                <Link
                  href="/#builder"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#b11e24] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md hover:bg-[#8b1c31] transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Create Your Biodata Free
                </Link>
              </div>

              {/* Related Posts */}
              {relatedPosts.length > 0 && (
                <div>
                  <h2 className="text-xs font-black uppercase tracking-widest text-slate-600 mb-6 flex items-center gap-2">
                    <HeartHandshake className="w-4 h-4 text-[#b11e24]" />
                    Related Articles
                  </h2>
                  <div className="space-y-8">
                    {relatedPosts.map(p => (
                      <Link key={p.slug} href={`/blog/${p.slug}`} className="group block">
                        <div className="aspect-[16/9] rounded-2xl overflow-hidden mb-3 bg-slate-100 border border-slate-100 relative">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={p.coverImage} alt={p.title} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                          <span className="absolute top-2.5 right-2.5 h-7 w-7 rounded-full bg-white/90 flex items-center justify-center text-[#b11e24] shadow-sm">
                            <Heart className="w-3.5 h-3.5 fill-[#b11e24]/20" />
                          </span>
                        </div>
                        <h3 className="font-bold text-slate-900 leading-snug group-hover:text-[#b11e24] transition-colors line-clamp-2">
                          {p.title}
                        </h3>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>

          {/* Call to Action */}
          <div className="mt-28 relative rounded-[3rem] overflow-hidden bg-[#2a050c] p-10 sm:p-20 text-center shadow-2xl">
            <DecorativePatternOverlay patternType="hearts" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(177,30,36,0.35),_transparent_55%)]" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#fcd071] mb-6">
                <HeartHandshake className="w-4 h-4" />
                Begin Your Beautiful Journey
              </div>
              <h2 className="text-3xl md:text-5xl font-[family-name:var(--font-display)] font-bold text-white mb-6">Create your perfect biodata now</h2>
              <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
                Join thousands of families who have started meaningful relationships with RishtaMaker&apos;s free biodata templates.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/#builder" className="inline-flex h-16 items-center justify-center gap-3 rounded-full bg-[#b11e24] px-10 text-lg font-bold text-white shadow-2xl transition-all hover:scale-105 hover:bg-[#8b1c31]">
                  <Heart className="w-5 h-5 fill-white" />
                  Start Creating Free
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link href="/templates" className="inline-flex h-16 items-center justify-center rounded-full border border-white/20 bg-white/10 px-10 text-lg font-bold text-white backdrop-blur-sm transition-all hover:bg-white/15">
                  View Templates
                </Link>
              </div>
            </div>
          </div>
        </article>
      </div>
      </BlogNavigationHandler>
    </PageShell>
  );
}
