import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { Fragment } from "react";
import { OnThisPage } from "@/components/OnThisPage";
import { CopyTextButton } from "@/components/ui/CopyTextButton";
import { FigureLightbox } from "@/components/ui/FigureLightbox";
import { ProjectResults } from "@/components/ui/ProjectResults";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolioData, publicationsLink, siteCopy } from "@/data/portfolio";
import { sharedOpenGraph } from "@/lib/page-metadata";

const { personal, publications } = portfolioData;
const abstractSection = { id: "abstract", label: siteCopy.abstract };
const contributionSection = { id: "contribution", label: siteCopy.myContribution };
const resultsSection = { id: "results", label: siteCopy.results };
const methodSection = { id: "method", label: siteCopy.method };
const figuresSection = { id: "figures", label: siteCopy.figures };
const limitationsSection = { id: "limitations", label: siteCopy.limitations };
const topicsSection = { id: "topics", label: siteCopy.topics };

type PublicationPageProps = {
  params: Promise<{ slug: string }>;
};

const DESCRIPTION_LIMIT = 155;

function getMetadataDescription(summary: string) {
  const normalized = summary.trim().replace(/\s+/g, " ");
  if (normalized.length <= DESCRIPTION_LIMIT) return normalized;

  const truncated = normalized.slice(0, DESCRIPTION_LIMIT - 3);
  const lastSpace = truncated.lastIndexOf(" ");
  return `${lastSpace > 0 ? truncated.slice(0, lastSpace) : truncated}...`;
}

function BackToPublications() {
  return (
    <Link href={publicationsLink.href} className="action-primary">
      <ChevronLeft size={16} aria-hidden="true" />
      {siteCopy.allPublications}
    </Link>
  );
}

export function generateStaticParams() {
  return publications.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PublicationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const publication = publications.find((item) => item.slug === slug);
  if (!publication) return {};

  const title = `${publication.title} | ${personal.name}`;
  const description = getMetadataDescription(publication.summary);
  const canonical = `${publicationsLink.href}${slug}/`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { ...sharedOpenGraph, title, description, type: "article", url: canonical },
    twitter: { card: "summary_large_image", title, description, images: sharedOpenGraph.images.map(({ url }) => url) },
  };
}

export default async function PublicationPage({ params }: PublicationPageProps) {
  const { slug } = await params;
  const publication = publications.find((item) => item.slug === slug);
  if (!publication) notFound();

  const { title, authors, type, status, url, citation, abstract, contribution, results, method, figures, limitations, topics } = publication;
  const sections = [
    ...(abstract ? [abstractSection] : []),
    ...(contribution ? [contributionSection] : []),
    ...(results ? [resultsSection] : []),
    ...(method?.length ? [methodSection] : []),
    ...(figures?.length ? [figuresSection] : []),
    ...(limitations?.length ? [limitationsSection] : []),
    ...(topics.length ? [topicsSection] : []),
  ];

  const publicationJsonLd = {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: title,
    author: authors?.map((name) => ({
      "@type": "Person",
      name,
      ...(name === personal.name ? { "@id": `${personal.siteUrl}/#person` } : {}),
    })),
    url: `${personal.siteUrl}${publicationsLink.href}${slug}/`,
  };

  return (
    <div className="page-shell page-with-rail">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(publicationJsonLd).replace(/</g, "\\u003c") }}
      />
      <article className="page-stack">
        <header>
          <Reveal once>
            <BackToPublications />
            <h1 className="page-title mt-2">{title}</h1>
            {!!authors?.length && (
              <p className="page-lead">
                {authors.map((author, index) => (
                  <Fragment key={`${author}-${index}`}>
                    {index > 0 && ", "}
                    {author === personal.name ? <strong className="text-foreground">{author}</strong> : author}
                  </Fragment>
                ))}
              </p>
            )}
            <p className="mt-2 text-sm text-muted-foreground">{type}{status && ` · ${status}`}</p>
            {(url || citation) && (
              <div className="mt-2 flex flex-wrap items-center gap-x-6">
                {url && (
                  <>
                    <a href={url} target="_blank" rel="noopener noreferrer" className="action-primary">{siteCopy.readPaper}</a>
                    <a href={url} download className="action-secondary">{siteCopy.downloadPdf}</a>
                  </>
                )}
                {citation && <CopyTextButton text={citation} label={siteCopy.copyCitation} />}
              </div>
            )}
          </Reveal>
        </header>

        {abstract && (
          <section id={abstractSection.id} className="page-anchor">
            <Reveal once>
              <SectionHeading>{abstractSection.label}</SectionHeading>
              <p className="mt-3 text-muted-foreground">{abstract}</p>
            </Reveal>
          </section>
        )}
        {contribution && (
          <section id={contributionSection.id} className="page-anchor">
            <Reveal once>
              <SectionHeading>{contributionSection.label}</SectionHeading>
              <p className="mt-3 font-bold">{contribution.role}</p>
              <ul className="divide-y divide-border border-b border-border text-muted-foreground">
                {contribution.points.map((point) => <li key={point} className="py-2.5">{point}</li>)}
              </ul>
            </Reveal>
          </section>
        )}
        {results && (
          <section id={resultsSection.id} className="page-anchor">
            <Reveal once>
              <SectionHeading>{resultsSection.label}</SectionHeading>
              <ProjectResults results={results} />
            </Reveal>
          </section>
        )}
        {!!method?.length && (
          <section id={methodSection.id} className="page-anchor">
            <Reveal once>
              <SectionHeading>{methodSection.label}</SectionHeading>
              <ul className="divide-y divide-border border-b border-border text-muted-foreground">
                {method.map((item) => <li key={item} className="py-2.5">{item}</li>)}
              </ul>
            </Reveal>
          </section>
        )}
        {!!figures?.length && (
          <section id={figuresSection.id} className="page-anchor">
            <Reveal once>
              <SectionHeading>{figuresSection.label}</SectionHeading>
              <div className="mt-4 grid gap-6 md:grid-cols-2">
                {figures.map((figure) => <FigureLightbox key={figure.src} {...figure} />)}
              </div>
            </Reveal>
          </section>
        )}
        {!!limitations?.length && (
          <section id={limitationsSection.id} className="page-anchor">
            <Reveal once>
              <SectionHeading>{limitationsSection.label}</SectionHeading>
              <ul className="divide-y divide-border border-b border-border text-muted-foreground">
                {limitations.map((item) => <li key={item} className="py-2.5">{item}</li>)}
              </ul>
            </Reveal>
          </section>
        )}
        {topics.length > 0 && (
          <section id={topicsSection.id} className="page-anchor">
            <Reveal once>
              <SectionHeading>{topicsSection.label}</SectionHeading>
              <p className="mt-3 text-muted-foreground">{topics.join(" / ")}</p>
            </Reveal>
          </section>
        )}
      </article>
      <OnThisPage sections={sections} />
    </div>
  );
}
