import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, FileText } from "lucide-react";
import { OnThisPage } from "@/components/OnThisPage";
import { BackToWork } from "@/components/ui/BackToWork";
import { LiveDemoNotice } from "@/components/ui/LiveDemoNotice";
import { DemoLabel } from "@/components/ui/DemoLabel";
import { MaturityLabel } from "@/components/ui/MaturityLabel";
import { PdfViewerButton } from "@/components/ui/PdfViewerButton";
import { ProjectResults } from "@/components/ui/ProjectResults";
import { ProjectScreenshot } from "@/components/ui/ProjectScreenshot";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SystemDesign } from "@/components/ui/SystemDesign";
import { portfolioData, siteCopy, type DemoAvailability } from "@/data/portfolio";

const { projects, liveDemoNotice } = portfolioData;
const demoLabels: Record<DemoAvailability, string> = {
  Available: siteCopy.demoAvailable,
  "Temporarily unavailable": siteCopy.demoPaused(liveDemoNotice.pausedLabel),
  Private: siteCopy.demoPrivate,
  "Not published": siteCopy.demoNotPublished,
};
const overview = { id: "overview", label: siteCopy.overview };
const resultsSection = { id: "results", label: siteCopy.results };
const problem = { id: "problem", label: siteCopy.problem };
const architecture = { id: "system-design", label: siteCopy.systemDesign };
const features = { id: "features", label: siteCopy.features };
const related = { id: "related-work", label: siteCopy.relatedWork };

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
  const relatedProjects = projects.filter((candidate) =>
    candidate !== project && candidate !== nextProject &&
    candidate.domains.some((domain) => project.domains.includes(domain)),
  ).slice(0, 2);
  const sections = [
    overview,
    ...(project.results ? [resultsSection] : []),
    problem,
    ...(project.systemDesign || project.architecture ? [architecture] : []),
    features,
    related,
  ];
  const liveLabel = paused ? siteCopy.liveWebsitePaused(liveDemoNotice.pausedLabel) : siteCopy.liveWebsite;

  return (
    <div className="page-shell page-with-rail">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd).replace(/</g, "\\u003c") }}
      />
      <article className="page-stack">
        <header>
          <Reveal once>
            <BackToWork />
            <h1 className="page-title mt-2">{project.title}</h1>
            <p className="page-lead">{project.technologies.join(" / ")}</p>
            <p className="mt-2 flex flex-wrap items-center gap-x-2 font-bold"><MaturityLabel maturity={project.maturity} /> <span aria-hidden="true" className="text-muted-foreground">·</span> <DemoLabel demo={project.demo}>{demoLabels[project.demo]}</DemoLabel></p>
            {(project.team || project.event) && (
              <p className="mt-1 text-sm text-muted-foreground">
                {[project.team && `${siteCopy.team} ${project.team}`, project.event].filter(Boolean).join(" / ")}
              </p>
            )}
            <div className="mt-2 flex flex-wrap items-center gap-x-6">
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="action-primary">
                  {liveLabel} <ArrowRight size={16} aria-hidden="true" />
                </a>
              )}
              {project.githubUrl ? (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="action-secondary">{siteCopy.sourceCode}</a>
              ) : <span className="text-sm text-muted-foreground">{siteCopy.sourceNotPublished}</span>}
              {project.additionalLinks?.map((link) => (
                <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="action-secondary">{link.label}</a>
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
                  icon={<FileText className="size-4 shrink-0" aria-hidden="true" />}
                  className="action-secondary"
                />
              ))}
            </div>
            {paused && <div className="mt-3"><LiveDemoNotice /></div>}
          </Reveal>
        </header>

        <section id={overview.id} className="page-anchor">
          <Reveal once>
            <SectionHeading>{overview.label}</SectionHeading>
            <p className="mt-3 text-lg font-bold">{project.summary}</p>
            <p className="mt-2 text-muted-foreground">{project.solution}</p>
            {project.previewImage && <ProjectScreenshot src={project.previewImage} title={project.title} />}
          </Reveal>
        </section>
        {project.results && (
          <section id={resultsSection.id} className="page-anchor">
            <Reveal once>
              <SectionHeading>{siteCopy.results}</SectionHeading>
              <ProjectResults results={project.results} />
            </Reveal>
          </section>
        )}
        <section id={problem.id} className="page-anchor">
          <Reveal once>
            <SectionHeading>{problem.label}</SectionHeading>
            <p className="mt-3 text-muted-foreground">{project.problemStatement}</p>
          </Reveal>
        </section>
        {(project.systemDesign || project.architecture) && (
          <section id={architecture.id} className="page-anchor">
            <Reveal once>
              <SectionHeading>{architecture.label}</SectionHeading>
              {project.systemDesign ? (
                <SystemDesign design={project.systemDesign} />
              ) : project.architecture && (
                <figure className="mt-4">
                  <ol
                    role="img"
                    aria-label={project.architecture.map(({ label, detail }) => `${label}: ${detail}`).join(" → ")}
                    className="grid gap-4 sm:auto-cols-fr sm:grid-flow-col"
                  >
                    {project.architecture.map(({ label, detail }) => (
                      <li key={label} className="relative rounded border border-border bg-surface p-3 before:absolute before:top-[calc(100%+10px)] before:left-1/2 before:size-[7px] before:-translate-x-1/2 before:bg-accent before:[clip-path:polygon(0_0,100%_0,50%_100%)] last:before:hidden sm:before:top-1/2 sm:before:left-[calc(100%+10px)] sm:before:translate-x-0 sm:before:-translate-y-1/2 sm:before:[clip-path:polygon(0_0,100%_50%,0_100%)] after:absolute after:top-full after:left-1/2 after:h-[11px] after:w-px after:-translate-x-1/2 after:bg-accent last:after:hidden sm:after:top-1/2 sm:after:left-full sm:after:h-px sm:after:w-[11px] sm:after:translate-x-0 sm:after:-translate-y-1/2">
                        <p className="text-sm font-bold text-primary">{label}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
                      </li>
                    ))}
                  </ol>
                  <figcaption className="mt-3 font-mono text-xs text-muted-foreground">{siteCopy.architectureCaption}</figcaption>
                </figure>
              )}
            </Reveal>
          </section>
        )}
        <section id={features.id} className="page-anchor">
          <Reveal once>
            <SectionHeading>{features.label}</SectionHeading>
            <ul className="divide-y divide-border border-b border-border text-muted-foreground">
              {project.keyFeatures.map((feature) => <li key={feature} className="py-2.5">{feature}</li>)}
            </ul>
          </Reveal>
        </section>
        <section id={related.id} className="page-anchor">
          <Reveal once>
            <SectionHeading>{related.label}</SectionHeading>
            <ul className="divide-y divide-border">
              {relatedProjects.map((item) => (
                <li key={item.slug} className="py-1.5">
                  <Link href={`/projects/${item.slug}/`} className="row-link inline-flex min-h-11 items-center">{item.title}</Link>
                  <p className="pb-1 text-sm text-muted-foreground">{item.tagline}</p>
                </li>
              ))}
            </ul>
            <Link href={`/projects/${nextProject.slug}/`} className="action-primary mt-2">
              {siteCopy.nextProject} · {nextProject.title} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
        </section>
      </article>
      <OnThisPage sections={sections} />
    </div>
  );
}
