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
import { ProjectVideo } from "@/components/ui/ProjectVideo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SystemDesign } from "@/components/ui/SystemDesign";
import { portfolioData, siteCopy, type DemoAvailability } from "@/data/portfolio";
import { readVttCues } from "@/lib/vtt";

const { projects, liveDemoNotice } = portfolioData;
const demoLabels: Record<DemoAvailability, string> = {
  Available: siteCopy.demoAvailable,
  "Temporarily unavailable": siteCopy.demoPaused(liveDemoNotice.pausedLabel),
  Private: siteCopy.demoPrivate,
  "Not published": siteCopy.demoNotPublished,
};
const overview = { id: "overview", label: siteCopy.overview };
const demoVideoSection = { id: "demo-video", label: siteCopy.demoVideo };
const contributionSection = { id: "contribution", label: siteCopy.myContribution };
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

  const video = project.demoVideo;
  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.solution,
    url: canonicalUrl,
    codeRepository: project.githubUrl,
    ...(video
      ? {
          subjectOf: {
            "@type": "VideoObject",
            name: siteCopy.demoVideoName(project.title),
            description: video.caption,
            thumbnailUrl: `${portfolioData.personal.siteUrl}${video.poster}`,
            contentUrl: `${portfolioData.personal.siteUrl}${video.src}`,
            uploadDate: video.date,
            duration: video.duration,
          },
        }
      : {}),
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
    ...(video ? [demoVideoSection] : []),
    ...(project.contribution ? [contributionSection] : []),
    ...(project.results ? [resultsSection] : []),
    problem,
    ...(project.systemDesign ? [architecture] : []),
    features,
    related,
  ];
  const liveLabel = paused ? siteCopy.liveWebsitePaused(liveDemoNotice.pausedLabel) : siteCopy.liveWebsite;
  const images = [
    ...(project.previewImage ? [{
      src: project.previewImage,
      width: 1200,
      height: 750,
      caption: siteCopy.screenshotCaption(project.title),
      date: project.previewImageDate,
      alt: siteCopy.previewAlt(project.title),
    }] : []),
    ...(project.screenshots ?? []),
  ];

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
              {video && (
                <a href="#demo-video" className="action-secondary">{siteCopy.watchRecordedDemo(video.durationLabel)}</a>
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
            {images.length > 0 && <ProjectScreenshot title={project.title} images={images} />}
          </Reveal>
        </section>
        {video && (
          <section id={demoVideoSection.id} className="page-anchor">
            <Reveal once>
              <SectionHeading>{demoVideoSection.label}</SectionHeading>
              <div className="mt-5">
                <ProjectVideo title={project.title} video={video} transcript={video.captions ? readVttCues(video.captions.src) : undefined} />
              </div>
            </Reveal>
          </section>
        )}
        {project.contribution && (
          <section id={contributionSection.id} className="page-anchor">
            <Reveal once>
              <SectionHeading>{contributionSection.label}</SectionHeading>
              <p className="mt-3 font-bold">{project.contribution.role}</p>
              <ul className="divide-y divide-border border-b border-border text-muted-foreground">
                {project.contribution.points.map((point) => <li key={point} className="py-2.5">{point}</li>)}
              </ul>
            </Reveal>
          </section>
        )}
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
        {project.systemDesign && (
          <section id={architecture.id} className="page-anchor">
            <Reveal once>
              <SectionHeading>{architecture.label}</SectionHeading>
              <SystemDesign design={project.systemDesign} title={project.title} />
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
