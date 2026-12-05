import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, FileText, Trophy, Users } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import { portfolioData } from "@/data/portfolio";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { PdfViewerButton } from "@/components/ui/PdfViewerButton";
import { LiveDemoNotice } from "@/components/ui/LiveDemoNotice";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

const DESCRIPTION_LIMIT = 155;

function findProject(slug: string) {
  return portfolioData.projects.find((project) => project.slug === slug);
}

function getMetadataDescription(description: string) {
  const normalized = description.trim().replace(/\s+/g, " ");

  if (normalized.length <= DESCRIPTION_LIMIT) {
    return normalized;
  }

  const truncated = normalized.slice(0, DESCRIPTION_LIMIT - 3);
  const lastSpace = truncated.lastIndexOf(" ");
  const wordBoundary = lastSpace > 0 ? truncated.slice(0, lastSpace) : truncated;

  return `${wordBoundary.trim()}...`;
}

export function generateStaticParams() {
  return portfolioData.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);

  if (!project) {
    return {};
  }

  const title = `${project.title} | ${portfolioData.personal.name}`;
  const description = getMetadataDescription(project.problemStatement);
  const canonical = `/projects/${project.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      type: "article",
      url: canonical,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = findProject(slug);

  if (!project) {
    notFound();
  }

  const canonicalUrl = `${portfolioData.personal.siteUrl}/projects/${project.slug}/`;

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.solution,
    url: canonicalUrl,
    codeRepository: project.githubUrl,
    ...(project.team
      ? {
          author: { "@type": "Organization", name: project.team },
          contributor: {
            "@type": "Person",
            "@id": `${portfolioData.personal.siteUrl}/#person`,
            name: portfolioData.personal.name,
          },
        }
      : {
          author: {
            "@type": "Person",
            "@id": `${portfolioData.personal.siteUrl}/#person`,
            name: portfolioData.personal.name,
          },
        }),
    ...(project.liveUrl
      ? {
          targetProduct: {
            "@type": "SoftwareApplication",
            name: project.title,
            url: project.liveUrl,
            applicationCategory: "WebApplication",
          },
        }
      : {}),
  };

  return (
    <Section id="project" className="border-t border-border bg-muted/10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="space-y-12">
        <Reveal>
          <Link
            href="/#projects"
            className="inline-flex items-center rounded text-sm font-display font-medium text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:text-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to projects
          </Link>
        </Reveal>

        <Reveal delay={80}>
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="space-y-5">
              <div className="space-y-2">
                <h1 className="text-4xl font-display font-bold tracking-tight text-foreground md:text-5xl">
                  {project.title}
                </h1>
                {project.team && (
                  <p className="flex items-center gap-1.5 text-xs font-display text-muted-foreground">
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    Team project · {project.team}
                  </p>
                )}
                {project.event && (
                  <p className="flex items-start gap-1.5 text-xs font-display text-primary/90">
                    <Trophy className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {project.event}
                  </p>
                )}
              </div>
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
        </Reveal>

        <Reveal delay={160}>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <section>
              <h2 className="text-sm font-semibold text-foreground mb-2">
                Problem Statement
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                {project.problemStatement}
              </p>
            </section>

            <section>
              <h2 className="text-sm font-semibold text-foreground mb-2">
                Solution
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                {project.solution}
              </p>
            </section>
          </div>
        </Reveal>

        <Reveal delay={240}>
          <section>
            <h2 className="text-sm font-semibold text-foreground mb-3">
              Key Features
            </h2>
            <ul className="space-y-2">
              {project.keyFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start text-sm text-muted-foreground"
                >
                  <span className="text-accent mr-2 mt-0.5 opacity-70">▹</span>
                  {feature}
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        {project.liveDemoPaused && (
          <Reveal delay={300}>
            <LiveDemoNotice />
          </Reveal>
        )}

        <Reveal delay={320}>
          <div className="border-t border-border/50 pt-6 flex flex-wrap items-center gap-6">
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
        </Reveal>
      </div>
    </Section>
  );
}
