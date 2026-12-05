import { PublicationsLibrary } from "@/components/PublicationsLibrary";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolioData, publicationsLink, siteCopy } from "@/data/portfolio";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(publicationsLink);

export default function PublicationsPage() {
  return (
    <div className="page-shell space-y-7">
      <Reveal once>
        <h1 className="page-title">{publicationsLink.name}</h1>
        <p className="page-lead">{publicationsLink.description}</p>
      </Reveal>
      <PublicationsLibrary />
      <section>
        <Reveal once>
          <SectionHeading>{siteCopy.researchInterests}</SectionHeading>
          <ul className="divide-y divide-border border-b border-border">
            {portfolioData.publicationInterests.map(({ title, detail }) => (
              <li key={title} className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-3">
                <div>
                  <p className="font-bold text-primary">{title}</p>
                  <p className="text-muted-foreground">{detail}</p>
                </div>
                <span className="text-sm text-muted-foreground">{siteCopy.interest}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </div>
  );
}
