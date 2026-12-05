import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ViewResumeButton } from "@/components/ui/ViewResumeButton";
import { certificationsLink, contactLink, featuredProjects, portfolioData, resumeLink, siteCopy } from "@/data/portfolio";
import { formatDate } from "@/lib/format-date";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(resumeLink);

const { achievements, education, personal, resumeSkills } = portfolioData;
const degree = education[0];
const labelClass = "font-mono text-xs font-bold text-primary uppercase";

export default function ResumePage() {
  return (
    <div className="page-shell resume-page">
      <Reveal once>
        <h1 className="page-title">{resumeLink.name}</h1>
        <p className="page-lead">{resumeLink.description}</p>
        <p className="mt-2 text-sm text-muted-foreground">{siteCopy.updated} <time dateTime={personal.resumeUpdated}>{formatDate(personal.resumeUpdated)}</time></p>
        <div className="resume-actions mt-2 flex flex-wrap gap-x-6">
          <a className="action-primary" href={personal.resumeUrl} download>{siteCopy.downloadPdf} <ArrowRight size={16} aria-hidden="true" /></a>
          <ViewResumeButton className="action-secondary" label={siteCopy.openResume} />
        </div>
      </Reveal>
      <div className="mt-6 grid gap-8 md:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]">
        <Reveal once className="min-w-0 rounded border border-border bg-surface p-4">
          <section className="rounded-sm border border-border bg-background p-5 sm:p-6">
            <h2 className="text-2xl font-bold">{personal.name}</h2>
            <p className="border-b border-border pb-3 text-sm text-muted-foreground">{degree.discipline}</p>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className={labelClass}>{siteCopy.education}</dt>
                <dd>{degree.institution} / {degree.degree} / {degree.duration} / {siteCopy.cgpa} {degree.cgpa}</dd>
              </div>
              <div>
                <dt className={labelClass}>{siteCopy.selectedProjects}</dt>
                <dd className="flex flex-wrap items-center gap-x-2">
                  {featuredProjects.map((project, index) => (
                    <span key={project.slug} className="inline-flex items-center gap-2">
                      {index > 0 && <span aria-hidden="true">/</span>}
                      <Link className="action-secondary" href={`/projects/${project.slug}/`}>{project.title}</Link>
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt className={labelClass}>{siteCopy.technicalSkills}</dt>
                <dd>{resumeSkills}</dd>
              </div>
              <div>
                <dt className={labelClass}>{certificationsLink.name}</dt>
                <dd>{achievements.slice(0, 2).map(({ title }) => title).join(" / ")}</dd>
              </div>
            </dl>
          </section>
        </Reveal>
        <Reveal once>
          <section>
            <SectionHeading>{siteCopy.getInTouch}</SectionHeading>
            <p className="pt-3 text-muted-foreground">{siteCopy.resumeContact}</p>
            <div className="resume-actions mt-2 space-y-1">
              <Link href={contactLink.href} className="action-primary">{contactLink.name} <ChevronRight size={15} aria-hidden="true" /></Link>
              <div className="flex items-center gap-2">
                <a className="action-primary" href={personal.linkedin} target="_blank" rel="noopener noreferrer">{siteCopy.linkedIn}</a>
                <span aria-hidden="true">/</span>
                <a className="action-primary" href={personal.github} target="_blank" rel="noopener noreferrer">{siteCopy.github}</a>
              </div>
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
