"use client";

import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { Section } from "../ui/Section";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { PdfViewerButton } from "../ui/PdfViewerButton";
import { LiveDemoNotice } from "../ui/LiveDemoNotice";
import { ArrowRight, ExternalLink, FileText, Trophy, Users } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export function Projects() {
  return (
    <Section id="projects" className="border-t border-border bg-muted/10">
      <div className="space-y-12">
        <Reveal>
          <SectionHeading>Featured Projects</SectionHeading>
        </Reveal>

        {portfolioData.projects.some((project) => project.liveDemoPaused) && (
          <Reveal delay={40}>
            <LiveDemoNotice />
          </Reveal>
        )}

        <div className="space-y-12">
          {portfolioData.projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 80}>
              <div
                className="flex flex-col rounded-xl glass-surface hover-glow overflow-hidden"
              >
                <div className="p-6 md:p-8 flex-grow space-y-6">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                    <div>
                      <h3
                        className={`text-2xl font-display font-bold text-foreground ${
                          project.team ? "mb-1" : "mb-3"
                        }`}
                      >
                        <Link
                          href={`/projects/${project.slug}`}
                          className="rounded text-inherit transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        >
                          {project.title}
                        </Link>
                      </h3>
                      {project.team && (
                        <p className={`${project.event ? "mb-1.5" : "mb-3"} flex items-center gap-1.5 text-xs font-display text-muted-foreground`}>
                          <Users className="h-3.5 w-3.5" aria-hidden="true" />
                          Team project · {project.team}
                        </p>
                      )}
                      {project.event && (
                        <p className="mb-3 flex items-start gap-1.5 text-xs font-display text-primary/90">
                          <Trophy className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {project.event}
                        </p>
                      )}
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded bg-primary/5 border border-primary/20 text-xs font-display font-semibold tracking-wider text-primary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-display font-semibold whitespace-nowrap border transition-opacity duration-300 ${
                      project.status === "In Progress" 
                        ? "bg-amber-500/10 text-amber-500 border-amber-500/20" 
                        : "bg-[#60A5FA]/10 text-[#60A5FA] border-[#60A5FA]/20"
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                    <div>
                      <h4 className="text-sm font-semibold text-foreground mb-2">Problem Statement</h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {project.problemStatement}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-foreground mb-2">Solution</h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {project.solution}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2">
                    <h4 className="text-sm font-semibold text-foreground mb-3">Key Features</h4>
                    <ul className="space-y-2 mb-6">
                      {project.keyFeatures.map((feature, i) => (
                        <li key={i} className="flex items-start text-sm text-muted-foreground">
                          <span className="text-accent mr-2 mt-0.5 opacity-70">▹</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 md:px-8 py-4 border-t border-border/50 bg-background/30 flex flex-wrap items-center gap-6">
                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`View Details for ${project.title}`}
                    className="flex items-center rounded text-sm font-display font-medium text-muted-foreground hover:text-accent transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    <ArrowRight className="mr-2 h-4 w-4" />
                    View Details
                  </Link>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Source Code for ${project.title}`}
                      className="flex items-center rounded text-sm font-display font-medium text-muted-foreground hover:text-accent transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      <FaGithub className="mr-2 h-4 w-4" />
                      Source Code
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Live Demo for ${project.title}${project.liveDemoPaused ? ` (${portfolioData.liveDemoNotice?.pausedLabel})` : ""}`}
                      className="flex items-center rounded text-sm font-display font-medium text-muted-foreground hover:text-accent transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Live Demo
                      {project.liveDemoPaused && (
                        <span className="ml-2 rounded border border-border/70 px-1.5 py-0.5 text-[11px] font-medium leading-none text-muted-foreground">
                          {portfolioData.liveDemoNotice?.pausedLabel}
                        </span>
                      )}
                    </a>
                  )}
                  {project.additionalLinks?.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${link.label} for ${project.title}`}
                      className="flex items-center rounded text-sm font-display font-medium text-muted-foreground hover:text-accent transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      {link.label}
                    </a>
                  ))}
                  {project.docs?.map((doc, i) => (
                      <PdfViewerButton
                        key={doc.url}
                        fileUrl={doc.url}
                        title={`${project.title} — ${doc.label}`}
                        label={doc.label}
                        ariaLabel={`${doc.label} for ${project.title}`}
                        iframeTitle={`${project.title} ${doc.label}`}
                        closeLabel={`Close ${project.title} ${doc.label.toLowerCase()} viewer`}
                        icon={<FileText className="mr-2 h-4 w-4" />}
                        className={`inline-flex items-center ${i === 0 ? "sm:ml-auto " : ""}rounded-md border border-primary/25 bg-primary/10 px-3 py-1.5 text-sm font-display font-medium text-primary transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/15 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring`}
                      />
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
