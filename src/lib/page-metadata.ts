import type { Metadata } from "next";
import { portfolioData } from "@/data/portfolio";

// A route's own `openGraph` replaces the layout's instead of merging with it, so the site image,
// name and locale have to be repeated here or shared links lose their preview card.
export const sharedOpenGraph = {
  siteName: portfolioData.personal.name,
  locale: "en_US",
  images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${portfolioData.personal.name} portfolio` }],
};

export function pageMetadata(page: { name: string; href: string; description: string }): Metadata {
  const title = `${page.name} | ${portfolioData.personal.name}`;
  const { description, href } = page;

  return {
    title,
    description,
    alternates: { canonical: href },
    openGraph: { ...sharedOpenGraph, title, description, url: href, type: "website" },
    twitter: { card: "summary_large_image", title, description, images: sharedOpenGraph.images.map(({ url }) => url) },
  };
}
