import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink, FileText } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import { homeLink, navigation, portfolioData, siteCopy } from "@/data/portfolio";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { PdfViewerButton } from "@/components/ui/PdfViewerButton";
import { LiveDemoNotice } from "@/components/ui/LiveDemoNotice";

import { BackToWork } from "@/components/ui/BackToWork";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DemoBadge, MaturityBadge } from "@/components/ui/StatusBadges";

const [work] = navigation;
const { projects, liveDemoNotice } = portfolioData;
const sections = [
  { id: "overview", label: siteCopy.overview },
  { id: "features", label: siteCopy.features },
  { id: "links", label: siteCopy.links },
];
const linkClass = "inline-flex flex-wrap items-center gap-2 rounded text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-1";
const termClass = "mb-1 text-sm text-muted-foreground";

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
  const canonical = `/projects/${project.slug}/`;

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

  const paused = project.demo === "Temporarily unavailable";
  const nextProject = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <Section id="project" className="bg-muted/10 pt-28 md:pt-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="space-y-10">
        <Reveal className="space-y-4">
          <nav aria-label={siteCopy.breadcrumb}>
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
              <li><Link href={homeLink.href} className={linkClass}>{homeLink.name}</Link></li>
              <li>
                <span aria-hidden="true" className="mr-2">/</span>
                <Link href={work.href} className={linkClass}>{work.name}</Link>
              </li>
              <li aria-current="page" className="text-foreground">
                <span aria-hidden="true" className="mr-2">/</span>
                {project.title}
              </li>
            </ol>
          </nav>
          <BackToWork />
          <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">{project.title}</h1>
          <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">{project.summary}</p>
          <dl className="grid gap-x-8 gap-y-4 rounded-xl border border-border bg-card p-5 sm:grid-cols-2 md:grid-cols-3">
            <div>
              <dt className={termClass}>{siteCopy.maturity}</dt>
              <dd><MaturityBadge maturity={project.maturity} /></dd>
            </div>
            <div>
              <dt className={termClass}>{siteCopy.demo}</dt>
              <dd><DemoBadge demo={project.demo} /></dd>
            </div>
            {project.team && (
              <div>
                <dt className={termClass}>{siteCopy.team}</dt>
                <dd>{project.team}</dd>
              </div>
            )}
            {project.event && (
              <div>
                <dt className={termClass}>{siteCopy.event}</dt>
                <dd>{project.event}</dd>
              </div>
            )}
            {!project.githubUrl && (
              <div>
                <dt className={termClass}>{siteCopy.source}</dt>
                <dd>{siteCopy.notPublished}</dd>
              </div>
            )}
          </dl>
          <ul className="flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <li key={technology} className="rounded border border-border bg-card px-2.5 py-1 text-xs text-muted-foreground">{technology}</li>
            ))}
          </ul>
          <nav aria-label={siteCopy.onThisPage} className="border-y border-border py-3">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {sections.map(({ id, label }) => (
                <li key={id}><a href={`#${id}`} className={linkClass}>{label}</a></li>
              ))}
            </ul>
          </nav>
        </Reveal>

        <section id="overview" className="scroll-mt-24">
          <Reveal className="space-y-5">
            <SectionHeading>{siteCopy.overview}</SectionHeading>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <h3 className="font-display text-lg font-semibold">{siteCopy.problemStatement}</h3>
                <p className="leading-relaxed text-muted-foreground">{project.problemStatement}</p>
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-lg font-semibold">{siteCopy.solution}</h3>
                <p className="leading-relaxed text-muted-foreground">{project.solution}</p>
              </div>
            </div>
          </Reveal>
        </section>

        <section id="features" className="scroll-mt-24">
          <Reveal className="space-y-5">
            <SectionHeading>{siteCopy.features}</SectionHeading>
            <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
              {project.keyFeatures.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </Reveal>
        </section>

        <section id="links" className="scroll-mt-24">
          <Reveal className="space-y-5">
            <SectionHeading>{siteCopy.links}</SectionHeading>
            {paused && <LiveDemoNotice />}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={siteCopy.sourceCodeLabel(project.title)}
                  className={linkClass}
                >
                  <FaGithub className="h-4 w-4" aria-hidden="true" />
                  {siteCopy.sourceCode}
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={siteCopy.projectLinkLabel(siteCopy.liveDemo, project.title) + (paused ? ` (${liveDemoNotice.pausedLabel})` : "")}
                  className={linkClass}
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  {siteCopy.liveDemo}
                  {project.demo !== "Available" && <DemoBadge demo={project.demo} />}
                </a>
              )}
              {project.additionalLinks?.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={siteCopy.projectLinkLabel(link.label, project.title)}
                  className={linkClass}
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  {link.label}
                </a>
              ))}
              {project.docs?.map((doc) => (
                <PdfViewerButton
                  key={doc.url}
                  fileUrl={doc.url}
                  title={`${project.title} — ${doc.label}`}
                  label={doc.label}
                  ariaLabel={siteCopy.projectLinkLabel(doc.label, project.title)}
                  iframeTitle={`${project.title} ${doc.label}`}
                  closeLabel={siteCopy.closeProjectDocument(project.title, doc.label)}
                  icon={<FileText className="mr-2 h-4 w-4" aria-hidden="true" />}
                  className="inline-flex items-center rounded-md border border-primary/25 bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary transition-colors hover:bg-primary/15 focus-visible:outline-none focus-visible:ring-1"
                />
              ))}
            </div>
          </Reveal>
        </section>

        <Reveal className="border-t border-border pt-6">
          <Link href={`/projects/${nextProject.slug}/`} className={linkClass}>
            {siteCopy.nextProject} <span className="font-semibold text-foreground">{nextProject.title}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </Section>
  );
}
