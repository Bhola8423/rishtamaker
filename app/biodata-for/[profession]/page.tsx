import type { Metadata } from "next";
import { PageShell } from "@/components/shared/page-shell";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Briefcase, GraduationCap, CheckCircle2, Star, ChevronRight, Quote, ShieldCheck, Zap } from "lucide-react";
import { BiodataCTA } from "@/components/biodata/CTA";
import { PopularTemplatesSection } from "@/components/marketing/popular-templates";

import { createPageMetadata } from "@/lib/seo";

interface Props {
  params: Promise<{ profession: string }>;
}

function formatProfessionName(slug: string): string {
  return slug
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { profession } = await params;
  const name = formatProfessionName(profession);
  return createPageMetadata({
    title: `Marriage Biodata for ${name} | Professional ${name} Formats`,
    description: `Create a clean marriage biodata for ${name}s online without login or watermark. Highlight education, job profile, and family values and download your PDF free.`,
    path: `/biodata-for/${profession}`,
    keywords: [
      `marriage biodata for ${name.toLowerCase()}`,
      `biodata format for ${name.toLowerCase()}`,
      `${name.toLowerCase()} marriage biodata pdf`,
      "marriage biodata format",
    ],
    ogImage: "/images/profession-biodata-hero.png",
  });
}

export async function generateStaticParams() {
  const professions = ["engineer", "doctor", "teacher", "lawyer", "accountant", "software-developer", "business-owner", "architect", "nurse", "banker", "management-professional", "government-employee", "pharmacist", "professor", "chef", "artist", "designer", "scientist", "police", "defence-personnel"];
  return professions.map((p) => ({
    profession: p,
  }));
}

const professionDetails: Record<string, { intro: string; tips: string[]; guideLink?: { label: string; href: string } }> = {
  engineer: {
    intro: "For Engineers, a biodata should highlight both academic pedigree and career stability. Whether you work in IT, Mechanical, Civil, or Core Engineering, organize your degree, role, and location cleanly.",
    tips: [
      "Mention your B.Tech/B.E. or M.Tech branch and university clearly.",
      "Highlight your designation, company type (MNC/PSU), and current work city.",
      "Balance career highlights with hobbies and family values in your About Me section.",
    ],
    guideLink: { label: "Read IT & Engineer Biodata Guide", href: "/blog/marriage-biodata-for-it-professionals-software-engineers" },
  },
  "software-developer": {
    intro: "Software Developers and IT professionals benefit from clean, modern single-page biodata templates that communicate tech role, work city or remote flexibility, and balanced family culture.",
    tips: [
      "State your exact role (e.g., Senior Software Engineer, Product Engineer) without dense technical jargon.",
      "Include current work city and whether hybrid/relocation is open.",
      "Choose a modern slate or split template with a crisp portrait photo.",
    ],
    guideLink: { label: "IT Professionals Biodata Samples", href: "/blog/marriage-biodata-for-it-professionals-software-engineers" },
  },
  doctor: {
    intro: "Doctor matrimonial profiles require clarity across medical degrees, residency or practice status, and work schedule balance alongside warm family details.",
    tips: [
      "Clearly mention MBBS, MD, MS, BDS, or fellowship specialization.",
      "State hospital affiliation, government medical service, or private clinic details.",
      "Add supportive partner expectations suited for healthcare schedules.",
    ],
  },
  teacher: {
    intro: "A marriage biodata for Teachers highlights academic depth, patience, and strong family values—whether teaching in a school, coaching institute, or college.",
    tips: [
      "Mention your B.Ed/M.Ed/NET qualifications and subject specialization.",
      "Note your school or college city and permanent hometown clearly.",
      "Include personal interests like reading, music, or community activities.",
    ],
  },
  "government-employee": {
    intro: "Government employee biodatas (UPSC, State PSC, Banking, Railways, PSU, or SSC) should present cadre, department, current posting city, and transferability clearly and respectfully.",
    tips: [
      "Mention department/service, current designation, and posting location accurately.",
      "Include clear educational background alongside parent and sibling details.",
      "Use traditional maroon or clean classic border templates preferred by families.",
    ],
    guideLink: { label: "Government Employee Biodata Examples", href: "/blog/marriage-biodata-for-government-employees-format-examples" },
  },
  lawyer: {
    intro: "Advocates and Legal professionals can highlight law university pedigree, High Court or corporate practice area, and long-term career stability in a neat one-page format.",
    tips: [
      "Specify LL.B./LL.M. alma mater and practice focus (Litigation or Corporate Law).",
      "Present city of practice and bar enrollment details concisely.",
      "Keep formatting structured with clean typography and modest partner expectations.",
    ],
  },
  accountant: {
    intro: "Chartered Accountants and Finance professionals benefit from crisp formatting showing professional credentials (CA, CS, CFA, MBA Finance) and current advisory or corporate role.",
    tips: [
      "Highlight CA/CFA/MBA qualifications and firm or corporate employer.",
      "Mention work city and whether practice is independent or corporate.",
      "Keep income figures optional or framed respectfully based on family preference.",
    ],
  },
  banker: {
    intro: "Banking professionals in PSU or private banks should outline designation, branch/corporate location, and family background neatly for straightforward matching.",
    tips: [
      "State bank type (Public Sector Bank, RBI, or Private/Investment Bank) and role.",
      "Clarify current posting city and transfer expectations if applicable.",
      "Keep all personal, educational, and family sections concise on one A4 page.",
    ],
  },
  "business-owner": {
    intro: "Entrepreneurs and Business Owners should clearly explain their industry vertical, family enterprise heritage or startup role, and city of operation without vague phrasing.",
    tips: [
      "Describe the specific business sector (manufacturing, retail, tech, exports, etc.).",
      "Mention whether it is an established family business or self-founded venture.",
      "Pair career stability with warm details about family structure and lifestyle.",
    ],
  },
  "defence-personnel": {
    intro: "Armed Forces officers and defence personnel deserve dignified biodata formats reflecting service branch, rank/commission status, and strong family values.",
    tips: [
      "Mention service branch (Army, Navy, Air Force) and present posting/unit location as appropriate.",
      "Include educational academy or degree background clearly.",
      "Share honest expectations regarding posting life and family support.",
    ],
    guideLink: { label: "Defence & Govt Biodata Guide", href: "/blog/marriage-biodata-for-government-employees-format-examples" },
  },
  default: {
    intro: "A well-structured marriage biodata helps present your educational milestones, career stability, and family values clearly to prospective matches.",
    tips: [
      "Highlight your highest degree, institution, current job role, and work city.",
      "Use editable custom fields to write an authentic, warm About Me summary.",
      "Choose a clean single-page layout and export a print-ready PDF without watermarks.",
    ],
  },
};

export default async function ProfessionBiodataPage({ params }: Props) {
  const { profession } = await params;
  const name = formatProfessionName(profession);
  const details = professionDetails[profession.toLowerCase()] || professionDetails.default;

  return (
    <PageShell>
      {/* Premium Corporate Hero Section */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-slate-900 pt-16 pb-20">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(99,102,241,0.1),_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:16px_16px] opacity-25 pointer-events-none" />
        
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/templates" className="hover:text-white transition-colors">Templates</Link>
            <span aria-hidden="true">/</span>
            <span className="text-indigo-400" aria-current="page">Biodata for {name}</span>
          </nav>
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="text-left">
              <div className="inline-flex items-center gap-3 rounded-full border border-indigo-500/20 bg-indigo-500/5 px-4 py-2 mb-8 backdrop-blur-sm">
                <Briefcase className="h-4 w-4 text-indigo-400" />
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400">
                  Specialized {name} Format 2026
                </p>
              </div>
              <h1 className="text-5xl md:text-7xl font-[family-name:var(--font-display)] font-bold text-white leading-[1.1] mb-8 tracking-tight">
                Marriage Biodata <br />
                <span className="text-indigo-500 italic">for {name}s</span>
              </h1>
              <p className="text-xl text-slate-400 max-w-xl mb-12 leading-relaxed">
                {details.intro} Choose a professional format that respects your hard-earned career and achievements.
              </p>
              <div className="flex flex-wrap gap-5">
                <Link href="/#builder" className="inline-flex h-16 items-center justify-center gap-3 rounded-full bg-indigo-600 px-10 text-lg font-bold text-white shadow-[0_20px_50px_rgba(99,102,241,0.3)] transition-all hover:scale-105 hover:bg-indigo-700 active:scale-95">
                  Create {name} Biodata <ArrowRight className="w-6 h-6" />
                </Link>
                <Link href="#preview" className="inline-flex h-16 items-center justify-center gap-3 rounded-full border border-slate-700 bg-white/5 px-10 text-lg font-bold text-white backdrop-blur-sm transition-all hover:bg-white/10">
                  View Formats
                </Link>
              </div>

              {/* Authority Badge */}
              <div className="mt-12 flex items-center gap-6 p-6 rounded-3xl bg-white/5 border border-white/10 max-w-md">
                <div className="h-12 w-12 rounded-full bg-indigo-500/20 flex items-center justify-center">
                  <Star className="h-6 w-6 text-indigo-400" />
                </div>
                <div>
                  <p className="text-white font-bold">Trusted by Professionals</p>
                  <p className="text-slate-500 text-sm">Premium layouts for elite career profiles</p>
                </div>
              </div>
            </div>

            {/* Premium Preview Image */}
            <div className="relative group">
              <div className="absolute -inset-10 bg-indigo-500/20 rounded-[4rem] blur-3xl opacity-50 group-hover:opacity-75 transition-opacity" />
              <div className="relative z-10 rounded-[3.5rem] overflow-hidden shadow-2xl border-8 border-slate-800/50 backdrop-blur-md">
                <Image 
                  src="/images/profession-biodata-hero.png" 
                  alt={`Premium ${name} Biodata Design`} 
                  width={800} 
                  height={1000}
                  sizes="(max-width: 1024px) 90vw, 45vw"
                  className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expert Tips - Modern Cards */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-7xl">
           <div className="max-w-4xl mx-auto text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-[family-name:var(--font-display)] font-bold text-slate-900 mb-6">Expert Tips for <span className="text-indigo-600">{name}s</span></h2>
              <p className="text-xl text-slate-500 leading-relaxed">Stand out from the crowd with these professional recommendations tailored for your career path.</p>
           </div>
           
           <div className="grid md:grid-cols-3 gap-10">
              {details.tips.map((tip: string, i: number) => (
                <div key={i} className="group p-10 rounded-[2.5rem] border border-slate-100 bg-slate-50/30 transition-all hover:bg-white hover:shadow-2xl hover:-translate-y-2">
                  <div className="h-14 w-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <p className="text-lg text-slate-700 font-medium leading-relaxed">{tip}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Templates Section */}
      <section id="preview">
        <PopularTemplatesSection />
      </section>

      {/* Internal Linking SEO Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6 max-w-7xl text-center">
          <h3 className="text-2xl font-bold text-slate-900 mb-12">Browse Other Specialized Formats</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {["Engineer", "Doctor", "Teacher", "Government Employee", "Software Developer", "Lawyer", "Accountant", "Banker", "Business Owner"].map(p => (
              <Link 
                key={p} 
                href={`/biodata-for/${p.toLowerCase().replace(/\s+/g, "-")}`}
                className="px-6 py-3 rounded-2xl bg-white border border-slate-200 text-sm font-bold text-slate-600 hover:border-indigo-500 hover:text-indigo-600 hover:shadow-lg transition-all"
              >
                Biodata for {p}
              </Link>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/marriage-biodata-format" className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-medium text-slate-700 hover:text-indigo-600">
              Marriage Biodata Format
            </Link>
            <Link href="/marriage-biodata-pdf" className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-medium text-slate-700 hover:text-indigo-600">
              Marriage Biodata PDF
            </Link>
            <Link href="/biodata-for-boy" className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-medium text-slate-700 hover:text-indigo-600">
              Biodata for Boy
            </Link>
            <Link href="/biodata-for-girl" className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-medium text-slate-700 hover:text-indigo-600">
              Biodata for Girl
            </Link>
            {details.guideLink && (
              <Link href={details.guideLink.href} className="rounded-full border border-indigo-200 bg-indigo-50 px-5 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-100">
                {details.guideLink.label}
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Professional Quote */}
      <section className="py-24 bg-indigo-600 text-white">
        <div className="container mx-auto px-6 max-w-5xl text-center">
           <Quote className="h-16 w-16 mx-auto mb-10 opacity-20" />
           <h3 className="text-3xl md:text-4xl font-[family-name:var(--font-display)] font-medium italic leading-relaxed mb-10">
             "Your career is a testament to your discipline. Your biodata should be a testament to your legacy."
           </h3>
           <div className="h-px w-20 bg-white/20 mx-auto" />
        </div>
      </section>

      <div className="container mx-auto px-6 py-24 max-w-6xl">
        <BiodataCTA />
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": `How to create a marriage biodata for ${name}?`,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": `Choose a clean template on RishtaMaker, enter your career, education, and family details in the live form builder, and download your ${name} marriage biodata PDF in 2 minutes without login or watermark.`
                }
              },
              {
                "@type": "Question",
                "name": `Is there a specific format for ${name}s?`,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": `Yes. Our customizable templates highlight educational degrees, job profile, and family background cleanly on a single A4 page, making them ideal for ${name} matrimonial profiles.`
                }
              }
            ]
          })
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://rishtamaker.in" },
              { "@type": "ListItem", "position": 2, "name": "Templates", "item": "https://rishtamaker.in/templates" },
              { "@type": "ListItem", "position": 3, "name": `Biodata for ${name}`, "item": `https://rishtamaker.in/biodata-for/${profession}` }
            ]
          })
        }}
      />
    </PageShell>
  );
}
