import { MetadataRoute } from 'next';
import { navigation, portfolioData } from '@/data/portfolio';

// Rendered once at build time for the static export.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const changeFrequency = 'monthly' as const;

  return [
    ...navigation.map(({ href }) => ({
      url: `${portfolioData.personal.siteUrl}${href}`,
      changeFrequency,
      priority: href === "/" ? 1 : 0.8,
    })),
    ...portfolioData.projects.map((project) => ({
      url: `${portfolioData.personal.siteUrl}/projects/${project.slug}/`,
      changeFrequency,
      priority: 0.7,
    })),
    ...portfolioData.publications.map((publication) => ({
      url: `${portfolioData.personal.siteUrl}/publications/${publication.slug}/`,
      changeFrequency,
      priority: 0.7,
    })),
  ];
}
