import { portfolioData } from "@/data/portfolio";

export function About() {
  return (
    <p className="text-lg leading-relaxed text-muted-foreground">{portfolioData.about.content}</p>
  );
}
