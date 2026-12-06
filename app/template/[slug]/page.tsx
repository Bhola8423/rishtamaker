import { Metadata } from "next";
import { notFound } from "next/navigation";
import { biodataTemplates } from "@/components/biodata/templates";
import { TemplateDetailPage } from "@/components/templates/template-detail-page";
import { templateLongContent } from "@/lib/template-content";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return biodataTemplates.map((template) => ({
    slug: template.id,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const template = biodataTemplates.find((t) => t.id === slug);

  if (!template) {
    return {
      title: "Template Not Found | RishtaMaker",
    };
  }

  const content = templateLongContent[slug];
  const title = `${template.name} Marriage Biodata Template | Free PDF Format`;
  const description = content
    ? `${content.subtitle} Customize ${template.name} online and download your print-ready marriage biodata PDF free.`
    : `Create a beautiful biodata with the ${template.name} template. ${template.description} 100% free to edit and download.`;

  return {
    title,
    description,
    keywords: [
      `${template.name.toLowerCase()} biodata template`,
      `${template.name.toLowerCase()} marriage biodata`,
      "marriage biodata format",
      "free marriage biodata template",
      ...(template.tags ?? []),
    ],
    alternates: {
      canonical: `https://rishtamaker.in/template/${slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://rishtamaker.in/template/${slug}`,
      siteName: "RishtaMaker",
      images: [
        {
          url: "https://rishtamaker.in/images/templates-hero-3d.png",
          width: 1200,
          height: 630,
          alt: `${template.name} Marriage Biodata Template`,
        },
      ],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["https://rishtamaker.in/images/templates-hero-3d.png"],
    },
  };
}

export default async function TemplatePage({ params }: Props) {
  const { slug } = await params;
  const template = biodataTemplates.find((t) => t.id === slug);

  if (!template) {
    notFound();
  }

  return <TemplateDetailPage templateId={template.id} />;
}
