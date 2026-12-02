import { MetadataRoute } from 'next';
import { portfolioData } from '@/data/portfolio';

// Rendered once at build time for the static export.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${portfolioData.personal.siteUrl}/sitemap.xml`,
  };
}
