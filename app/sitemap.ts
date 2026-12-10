import { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/blog';
import { biodataTemplates } from '@/components/biodata/templates';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://rishtamaker.in';

  const staticRoutes = [
    { url: '', changeFrequency: 'daily' as const, priority: 1 },
    { url: '/templates', changeFrequency: 'daily' as const, priority: 0.9 },
    { url: '/premium-templates', changeFrequency: 'daily' as const, priority: 0.95 },
    { url: '/premium-templates/floral-royal', changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: '/biodata-for-boy', changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: '/biodata-for-girl', changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: '/hindi-biodata', changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: '/biodata-for-marriage', changeFrequency: 'weekly' as const, priority: 0.95 },
    { url: '/shaadi-biodata', changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: '/matrimonial-biodata', changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: '/marriage-biodata-template', changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: '/modern-marriage-biodata-template', changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: '/elegant-marriage-biodata-design', changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: '/royal-marriage-biodata-template', changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: '/attractive-bio-data-for-marriage', changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: '/marriage-biodata-download', changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: '/blank-biodata-for-marriage-pdf', changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: '/marriage-biodata-format-in-word', changeFrequency: 'weekly' as const, priority: 0.95 },
    { url: '/marriage-biodata-format', changeFrequency: 'weekly' as const, priority: 0.85 },
    { url: '/marriage-biodata-pdf', changeFrequency: 'weekly' as const, priority: 0.85 },
    { url: '/simple-biodata-format', changeFrequency: 'weekly' as const, priority: 0.85 },
    { url: '/community-marriage-biodata-formats', changeFrequency: 'weekly' as const, priority: 0.85 },
    { url: '/second-marriage-biodata-format', changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: '/marriage-biodata-with-photo', changeFrequency: 'weekly' as const, priority: 0.85 },
    { url: '/blog', changeFrequency: 'daily' as const, priority: 0.85 },
    { url: '/blog/how-to-make-marriage-biodata', changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: '/about', changeFrequency: 'monthly' as const, priority: 0.5 },
    { url: '/contact', changeFrequency: 'monthly' as const, priority: 0.5 },
    { url: '/privacy-policy', changeFrequency: 'monthly' as const, priority: 0.3 },
    { url: '/terms-and-conditions', changeFrequency: 'monthly' as const, priority: 0.3 },
  ];

  const professions = ["engineer", "doctor", "teacher", "lawyer", "accountant", "software-developer", "business-owner", "architect", "nurse", "banker", "management-professional", "government-employee", "pharmacist", "professor", "chef", "artist", "designer", "scientist", "police", "defence-personnel"];
  const professionRoutes = professions.map(p => ({
    url: `/biodata-for/${p}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7
  }));

  const templateRoutes = biodataTemplates.map(t => ({
    url: `/template/${t.id}`,
    changeFrequency: 'weekly' as const,
    priority: 0.8
  }));

  const sitemapRoutes: MetadataRoute.Sitemap = [...staticRoutes, ...professionRoutes, ...templateRoutes].map((route) => ({
    url: `${baseUrl}${route.url}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  // Dynamically add all blog posts
  const posts = getAllPosts();
  const blogRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [...sitemapRoutes, ...blogRoutes];
}
