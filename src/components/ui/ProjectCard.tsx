import Link from "next/link";
import { ArrowRight, Trophy, Users } from "lucide-react";
import { siteCopy, type Project } from "@/data/portfolio";
import { StatusBadges } from "./StatusBadges";

export function ProjectCard({ project, flagship }: { project: Project; flagship?: boolean }) {
  const href = `/projects/${project.slug}/`;

  return (
    <article className={`flex min-w-0 flex-col gap-4 rounded-xl border border-border bg-card p-5 transition-[translate,border-color] duration-200 hover:-translate-y-0.5 hover:border-primary/35 sm:p-6${flagship ? " md:col-span-2" : ""}`}>
      <div className="space-y-2">
        <h3 className="font-display text-xl font-bold text-foreground sm:text-2xl">
          <Link href={href} className="rounded hover:underline focus-visible:outline-none focus-visible:ring-1">
            {project.title}
          </Link>
        </h3>
        {project.team && (
          <p className="flex items-start gap-1.5 text-xs text-muted-foreground">
            <Users className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {siteCopy.teamProject} · {project.team}
          </p>
        )}
        {project.event && (
          <p className="flex items-start gap-1.5 text-xs text-muted-foreground">
            <Trophy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {project.event}
          </p>
        )}
      </div>
      <p className="max-w-3xl leading-relaxed text-muted-foreground">{project.summary}</p>
      {project.proofPoint && <p className="text-sm font-medium text-foreground">{project.proofPoint}</p>}
      <div className="mt-auto space-y-3">
        <StatusBadges maturity={project.maturity} demo={project.demo} />
        <ul className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
          {project.technologies.slice(0, 3).map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      </div>
      <Link
        href={href}
        aria-label={siteCopy.readCaseStudyLabel(project.title)}
        className="inline-flex w-fit items-center gap-2 rounded text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-1"
      >
        {siteCopy.readCaseStudy} <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </article>
  );
}
