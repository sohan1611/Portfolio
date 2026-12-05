import type { Metadata } from "next";
import { portfolioData } from "@/data/portfolio";

export function pageMetadata(page: { name: string; href: string; description: string }): Metadata {
  const title = `${page.name} | ${portfolioData.personal.name}`;
  const { description, href } = page;

  return {
    title,
    description,
    alternates: { canonical: href },
    openGraph: { title, description, url: href },
    twitter: { card: "summary_large_image", title, description },
  };
}
