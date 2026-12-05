import { portfolioData, siteCopy } from "@/data/portfolio";
import { Section } from "../ui/Section";
import { Reveal } from "../ui/Reveal";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { ViewResumeButton } from "../ui/ViewResumeButton";

export function Hero() {
  const { personal, education } = portfolioData;

  return (
    <Section id="home" className="pb-12 pt-28 md:pb-16 md:pt-32">
      <div className="max-w-3xl space-y-5">
        <Reveal once={true}>
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl">{personal.headline}</h1>
        </Reveal>
        <Reveal delay={80} once={true}>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            {personal.subheadline}
          </p>
        </Reveal>
        
        <Reveal delay={150} once={true}>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="#selected-work"
              className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground shadow transition-all duration-200 hover:bg-primary/90 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              {siteCopy.exploreWork} <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
            <ViewResumeButton label={siteCopy.viewResume} className="inline-flex h-10 items-center justify-center rounded-md border border-border bg-background px-6 text-sm font-medium shadow-sm transition-all duration-200 hover:bg-muted hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring text-foreground" />
            <a
              href={personal.resumeUrl}
              download
              className="inline-flex h-10 items-center justify-center rounded-md border border-border bg-background px-6 text-sm font-medium shadow-sm transition-all duration-200 hover:bg-muted hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring text-foreground"
            >
              <FileText className="mr-2 h-4 w-4" aria-hidden="true" /> {siteCopy.downloadResume}
            </a>
          </div>
        </Reveal>
        
        <Reveal delay={200} once={true}>
          <p className="text-sm text-muted-foreground">
            {personal.availability} · {education[0].degree}, {education[0].institution}
          </p>
          <div className="mt-2 flex items-center gap-1 text-muted-foreground">
            <a href={personal.github} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
              <FaGithub className="h-5 w-5" />
              <span className="sr-only">{siteCopy.github}</span>
            </a>
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
              <FaLinkedin className="h-5 w-5" />
              <span className="sr-only">{siteCopy.linkedIn}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
