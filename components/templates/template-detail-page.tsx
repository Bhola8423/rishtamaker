"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { trackEvent } from "@/lib/analytics";
import { ArrowRight, CheckCircle2, Clock, Download, Heart, HeartHandshake, Palette, Sparkles, UserCheck } from "lucide-react";
import { PageShell } from "@/components/shared/page-shell";
import { BiodataCTA } from "@/components/biodata/CTA";
import { biodataTemplates } from "@/components/biodata/templates";
import { boyMockData, girlMockData } from "@/components/biodata/mock-data";
import { templateLongContent } from "@/lib/template-content";

interface TemplateDetailPageProps {
  templateId: string;
}

export function TemplateDetailPage({ templateId }: TemplateDetailPageProps) {
  const template = biodataTemplates.find((t) => t.id === templateId) ?? biodataTemplates[0];
  const content = templateLongContent[template.id];
  const DesignComponent = template.Component;
  const mockData = template.gender === "boy" ? boyMockData : girlMockData;

  useEffect(() => {
    trackEvent("template_viewed", {
      template_id: template.id,
      template_name: template.name,
      template_gender: template.gender,
    });
  }, [template.id, template.name, template.gender]);

  const relatedTemplates = biodataTemplates
    .filter((t) => t.id !== template.id)
    .slice(0, 3);

  const faqs = content?.faqs ?? [
    {
      q: `Is the ${template.name} template free?`,
      a: "Yes, all 10 standard templates on RishtaMaker are 100% free to customize and download as a high-resolution PDF.",
    },
    {
      q: "Can I customize fields and sections?",
      a: "Yes. You can add, rename, or remove any section or field row inside the live builder.",
    },
    {
      q: "Is registration required to download?",
      a: "No sign-up or login is required. Your details are processed locally in your browser.",
    },
  ];

  const breadcrumbItems = [
    { name: "Home", url: "https://rishtamaker.in" },
    { name: "Templates", url: "https://rishtamaker.in/templates" },
    { name: `${template.name} Biodata Template`, url: `https://rishtamaker.in/template/${template.id}` },
  ];

  return (
    <PageShell>
      {/* Hero with Live Single-Template Showcase */}
      <section className="relative overflow-hidden bg-[#fffcfb] pt-12 pb-20 border-b border-rose-100/60">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(177,30,36,0.06),_transparent_50%)]" />
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400 mb-10">
            <Link href="/" className="hover:text-[#b11e24] transition-colors">Home</Link>
            <span>/</span>
            <Link href="/templates" className="hover:text-[#b11e24] transition-colors">Templates</Link>
            <span>/</span>
            <span className="text-[#b11e24]">{template.name}</span>
          </nav>

          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center">
            <div className="text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#b11e24]/20 bg-[#b11e24]/5 px-4 py-2 mb-6">
                <HeartHandshake className="h-4 w-4 text-[#b11e24]" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#b11e24]">
                  {content?.styleLabel ?? "Free Standard Template"}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-[family-name:var(--font-display)] font-bold text-slate-900 leading-[1.08] mb-6 tracking-tight">
                {template.name}{" "}
                <span className="text-[#b11e24] italic">Marriage Biodata Template</span>
              </h1>

              <p className="text-lg sm:text-xl text-slate-600 max-w-xl mb-8 leading-relaxed">
                {content?.subtitle ?? template.description}
              </p>

              {/* Tags */}
              {template.tags && template.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-8">
                  {template.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white border border-slate-200 px-3.5 py-1 text-xs font-bold text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                  <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-bold text-emerald-700">
                    100% Free PDF
                  </span>
                </div>
              )}

              <div className="flex flex-wrap gap-4">
                <Link
                  href={`/?template=${template.id}#builder`}
                  onClick={() =>
                    trackEvent("select_template", {
                      template_id: template.id,
                      template_name: template.name,
                      source: "template_detail_hero",
                    })
                  }
                  className="inline-flex h-14 items-center justify-center gap-3 rounded-full bg-[#b11e24] px-8 text-base font-bold text-white shadow-[0_20px_40px_rgba(177,30,36,0.25)] transition-all hover:scale-105 hover:bg-[#8b1c31]"
                >
                  Use {template.name} Free <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/templates"
                  className="inline-flex h-14 items-center justify-center gap-2 rounded-full border-2 border-slate-200 bg-white px-7 text-base font-bold text-slate-700 transition-all hover:border-red-100 hover:bg-red-50"
                >
                  Compare All Templates
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6 text-sm font-medium text-slate-500">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#b11e24]" />
                  <span>Ready in 2 Minutes</span>
                </div>
                <div className="flex items-center gap-2">
                  <Download className="h-4 w-4 text-[#b11e24]" />
                  <span>Print-Ready A4 PDF</span>
                </div>
                <div className="flex items-center gap-2">
                  <Heart className="h-4 w-4 text-[#b11e24] fill-[#b11e24]/20" />
                  <span>No Sign-Up Needed</span>
                </div>
              </div>
            </div>

            {/* Live Rendered Preview of THIS Template Only */}
            <div className="relative">
              <div className="absolute -inset-6 bg-gradient-to-br from-rose-100/60 via-amber-100/40 to-transparent rounded-[3rem] blur-2xl" />
              <div
                className={`relative rounded-[2.5rem] border border-slate-200/70 ${template.thumbnailColor || "bg-slate-50"} p-6 shadow-2xl`}
              >
                <div
                  className="relative mx-auto aspect-[3/4] w-full max-w-[460px] overflow-hidden rounded-2xl bg-white shadow-xl border border-slate-100"
                  ref={(el) => {
                    if (el && !el.dataset.observerAttached) {
                      el.dataset.observerAttached = "true";
                      const child = el.querySelector(".single-template-preview") as HTMLElement;
                      const updateScale = () => {
                        if (!child) return;
                        const rect = el.getBoundingClientRect();
                        const scale = Math.min((rect.width - 16) / 675, (rect.height - 16) / (child.scrollHeight || 842), 1);
                        child.style.transform = `translate(-50%, -50%) scale(${scale})`;
                      };
                      const observer = new ResizeObserver(updateScale);
                      observer.observe(el);
                      if (child) observer.observe(child);
                      setTimeout(updateScale, 50);
                    }
                  }}
                >
                  <div
                    className="single-template-preview absolute top-1/2 left-1/2 origin-center bg-white pointer-events-none"
                    style={{ width: "675px" }}
                  >
                    <DesignComponent data={mockData} />
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between px-2 text-xs font-semibold text-slate-600">
                  <span>Live Preview: {template.name}</span>
                  <Link href={`/?template=${template.id}#builder`} className="text-[#b11e24] hover:underline font-bold">
                    Customize Now →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Template Specifications */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-6">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#b11e24] mb-2">
                <Palette className="h-4 w-4" />
                Color Palette
              </div>
              <p className="text-sm font-semibold text-slate-800">{content?.palette ?? "Balanced Signature Palette"}</p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-6">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#b11e24] mb-2">
                <UserCheck className="h-4 w-4" />
                Best Suited For
              </div>
              <p className="text-sm font-semibold text-slate-800">
                {content?.bestFor ??
                  (template.gender === "boy"
                    ? "Grooms seeking a clean, structured layout"
                    : template.gender === "girl"
                    ? "Brides seeking an elegant, warm layout"
                    : "Both boys and girls")}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-6">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#b11e24] mb-2">
                <Sparkles className="h-4 w-4" />
                Format &amp; Price
              </div>
              <p className="text-sm font-semibold text-slate-800">Single-Page A4 PDF • 100% Free</p>
            </div>
          </div>
        </div>
      </section>

      {/* Unique Long-Form Guide */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 font-[family-name:var(--font-display)] text-center mb-12">
            {content?.title ?? `About the ${template.name} Biodata Template`}
          </h2>

          <div className="grid gap-10 md:grid-cols-2">
            {(content?.blocks ?? []).map((block, idx) => (
              <div key={idx} className="space-y-4 rounded-3xl border border-slate-100 bg-slate-50/50 p-8">
                <h3 className="text-xl font-bold text-slate-900">{block.title}</h3>
                <div className="space-y-4 text-base text-slate-600 leading-relaxed">
                  {block.text.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {content?.benefits && (
            <div className="mt-12 rounded-3xl border border-rose-100 bg-gradient-to-br from-rose-50/50 to-white p-8">
              <h3 className="text-xl font-bold text-slate-900 mb-6 text-center">
                Why Choose the {template.name} Layout?
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {content.benefits.map((benefit, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-slate-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Template-Specific FAQs */}
      <section className="py-20 bg-slate-50/60 border-t border-slate-100">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl sm:text-4xl font-[family-name:var(--font-display)] font-bold text-slate-900 text-center mb-12">
            {template.name} Template FAQs
          </h2>
          <div className="space-y-5">
            {faqs.map((faq, idx) => (
              <div key={idx} className="rounded-3xl bg-white p-7 border border-slate-100 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-2">{faq.q}</h3>
                <p className="text-slate-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Template Pages (Internal Links to /template/*) */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-slate-900 font-[family-name:var(--font-display)]">
              Explore Other Free Biodata Templates
            </h2>
            <Link href="/templates" className="text-sm font-bold text-[#b11e24] hover:underline">
              View All 10 Designs →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {relatedTemplates.map((rel) => (
              <Link
                key={rel.id}
                href={`/template/${rel.id}`}
                className="group rounded-3xl border border-slate-200/80 bg-white p-6 transition-all hover:-translate-y-1 hover:border-[#b11e24]/30 hover:shadow-lg"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-black uppercase tracking-widest text-[#b11e24]">
                    {rel.gender === "both" ? "Boy & Girl" : `For ${rel.gender}`}
                  </span>
                  <Heart className="h-4 w-4 text-[#b11e24]/40 group-hover:text-[#b11e24] group-hover:fill-[#b11e24]/20 transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#b11e24] transition-colors mb-2">
                  {rel.name}
                </h3>
                <p className="text-sm text-slate-500 line-clamp-2 mb-4">{rel.description}</p>
                <span className="text-xs font-bold text-slate-700 group-hover:text-[#b11e24]">
                  View {rel.name} Details →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="container mx-auto px-6 py-20 max-w-6xl">
        <BiodataCTA />
      </div>

      {/* CreativeWork + FAQPage + BreadcrumbList Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: `${template.name} Marriage Biodata Template`,
            description: content?.subtitle ?? template.description,
            url: `https://rishtamaker.in/template/${template.id}`,
            isAccessibleForFree: true,
            creator: {
              "@type": "Organization",
              name: "RishtaMaker",
              url: "https://rishtamaker.in",
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: f.a,
              },
            })),
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: breadcrumbItems.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: item.name,
              item: item.url,
            })),
          }),
        }}
      />
    </PageShell>
  );
}
