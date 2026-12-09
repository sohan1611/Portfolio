import Link from "next/link";
import { ArrowRight, ChevronRight, Paperclip } from "lucide-react";
import { LegacyHomeHashes } from "@/components/LegacyHomeHashes";
import { OnThisPage } from "@/components/OnThisPage";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { IconLink } from "@/components/ui/IconLink";
import { MaturityLabel } from "@/components/ui/MaturityLabel";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ViewResumeButton } from "@/components/ui/ViewResumeButton";
import {
  certificationsLink,
  homeProjects,
  portfolioData,
  projectsLink,
  publicationsLink,
  recentCertifications,
  siteCopy,
} from "@/data/portfolio";

const [latestPublication] = portfolioData.publications;
const publicationSection = { id: "latest-publication", label: siteCopy.latestPublication };
const certificationsSection = { id: "recent-certifications", label: siteCopy.recentCertifications };
const sections = [
  { id: "introduction", label: siteCopy.introduction },
  { id: "selected-projects", label: siteCopy.selectedProjects },
  ...(latestPublication ? [publicationSection] : []),
  certificationsSection,
];

export default function Home() {
  return (
    <div className="page-shell page-with-rail">
      <LegacyHomeHashes />
      <div className="page-stack">
        <header id={sections[0].id} className="page-anchor">
          <Reveal once>
            <h1 className="page-title">{siteCopy.homeTitle}</h1>
            <p className="mt-3 text-xl font-bold text-primary lg:text-2xl">{siteCopy.homeSubtitle}</p>
            <p className="mt-4 text-lg leading-relaxed">{portfolioData.home.lead}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-7">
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
            <ul className="mt-6 grid gap-x-6 gap-y-9 sm:grid-cols-2">
              {homeProjects.map((project, index) => (
                // The title link stretches over the whole card (after:inset-0), so a tap anywhere
                // opens the case study; the icon links sit above it (z-10) without nesting anchors.
                <li key={project.slug} className="group relative">
                  <ProjectCover project={project} eager={index < 2} />
                  <div className="mt-3 flex justify-between gap-4">
                    <div className="min-w-0">
                      <p className="flex flex-wrap items-baseline gap-x-3">
                        <Link
                          href={`/projects/${project.slug}/`}
                          className="rounded-sm text-xl font-bold text-primary underline-offset-4 after:absolute after:inset-0 after:rounded-md underline decoration-transparent transition-[text-decoration-color] duration-200 group-hover:decoration-current"
                        >
                          {project.title}
                        </Link>
                        {index === 0 && (
                          <span className="font-mono text-xs uppercase tracking-wide text-muted-foreground">{siteCopy.featuredLabel}</span>
                        )}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">{project.tagline}{project.team && siteCopy.teamSuffix}</p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end">
                      <MaturityLabel maturity={project.maturity} className="pt-1 text-sm" />
                      <div className="-mr-3 flex">
                        {project.githubUrl && (
                          <IconLink
                            href={project.githubUrl}
                            label={siteCopy.sourceCode}
                            ariaLabel={siteCopy.projectLinkLabel(siteCopy.sourceCode, project.title)}
                          >
                            <GitHubIcon className="size-5" />
                          </IconLink>
                        )}
                        {project.liveUrl && (() => {
                          const liveLabel = project.demo === "Temporarily unavailable"
                            ? siteCopy.liveDemoPaused(portfolioData.liveDemoNotice.pausedLabel)
                            : siteCopy.liveDemo;
                          return (
                            <IconLink href={project.liveUrl} label={liveLabel} ariaLabel={siteCopy.projectLinkLabel(liveLabel, project.title)}>
                              <Paperclip className="size-5" aria-hidden="true" />
                            </IconLink>
                          );
                        })()}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {latestPublication && (
          <section id={publicationSection.id} className="page-anchor">
            <Reveal once>
              <SectionHeading action={
                <Link href={publicationsLink.href} className="action-primary">{siteCopy.allPublications} <ChevronRight size={15} aria-hidden="true" /></Link>
              }>{publicationSection.label}</SectionHeading>
              <div className="py-4">
                <Link href={`/publications/${latestPublication.slug}/`} className="row-link inline-flex min-h-11 items-center text-xl">
                  {latestPublication.title}
                </Link>
                <p className="text-sm text-muted-foreground">{latestPublication.type}{latestPublication.status && ` · ${latestPublication.status}`}</p>
              </div>
            </Reveal>
          </section>
        )}

        <section id={certificationsSection.id} className="page-anchor">
          <Reveal once>
            <SectionHeading action={
              <Link href={certificationsLink.href} className="action-primary">{siteCopy.viewAll} <ChevronRight size={15} aria-hidden="true" /></Link>
            }>{siteCopy.recentCertifications}</SectionHeading>
            <ul className="divide-y divide-border">
              {recentCertifications.map((certificate) => (
                <li key={certificate.title} className="py-4">
                  <Link href={certificationsLink.href} className="row-link inline-flex min-h-11 items-center text-xl">{certificate.shortTitle ?? certificate.title}</Link>
                  <p className="text-sm text-muted-foreground">{certificate.shortDetail ?? certificate.issuer}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      </div>
      <OnThisPage sections={sections} />
    </div>
  );
}
