import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { LegacyHomeHashes } from "@/components/LegacyHomeHashes";
import { OnThisPage } from "@/components/OnThisPage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ViewResumeButton } from "@/components/ui/ViewResumeButton";
import { certificationsLink, featuredProjects, homeLink, portfolioData, projectsLink, siteCopy } from "@/data/portfolio";

const sections = [
  { id: "introduction", label: siteCopy.introduction },
  { id: "selected-projects", label: siteCopy.selectedProjects },
  { id: "recent-certifications", label: siteCopy.recentCertifications },
];
const recent = portfolioData.achievements[0];

export default function Home() {
  return (
    <div className="page-shell page-with-rail">
      <LegacyHomeHashes />
      <div className="min-w-0 max-w-[48.75rem] space-y-8">
        <header id={sections[0].id} className="page-anchor">
          <Reveal once>
            <h1 className="page-title">{siteCopy.homeTitle}</h1>
            <p className="mt-2 text-xl font-bold text-primary lg:text-2xl">{siteCopy.homeSubtitle}</p>
            <p className="mt-2">{homeLink.description}</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-7">
              <Link href={projectsLink.href} className="action-primary">{siteCopy.exploreWork} <ArrowRight size={16} aria-hidden="true" /></Link>
              <ViewResumeButton className="action-secondary" />
            </div>
          </Reveal>
        </header>

        <section id={sections[1].id} className="page-anchor">
          <Reveal once>
            <SectionHeading action={
              <Link href={projectsLink.href} className="action-primary">{siteCopy.allProjects} <ChevronRight size={15} aria-hidden="true" /></Link>
            }>{siteCopy.selectedProjects}</SectionHeading>
            <ul className="divide-y divide-border">
              {featuredProjects.map((project) => (
                <li key={project.slug} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 py-2.5">
                  <div>
                    <Link href={`/projects/${project.slug}/`} className="row-link inline-flex min-h-11 items-center text-xl">{project.title}</Link>
                    <p className="text-sm text-muted-foreground">{project.tagline}{project.team && siteCopy.teamSuffix}</p>
                  </div>
                  <span className="pt-2 text-sm text-muted-foreground">{project.maturity}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        <section id={sections[2].id} className="page-anchor">
          <Reveal once>
            <SectionHeading action={
              <Link href={certificationsLink.href} className="action-primary">{siteCopy.viewAll} <ChevronRight size={15} aria-hidden="true" /></Link>
            }>{siteCopy.recentCertifications}</SectionHeading>
            <div className="py-2.5">
              <Link href={certificationsLink.href} className="row-link inline-flex min-h-11 items-center text-xl">{recent.shortTitle ?? recent.title}</Link>
              <p className="text-sm text-muted-foreground">{recent.shortDetail ?? recent.issuer}</p>
            </div>
          </Reveal>
        </section>
      </div>
      <OnThisPage sections={sections} />
    </div>
  );
}
