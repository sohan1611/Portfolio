"use client";

import Link from "next/link";
import { Fragment, useState } from "react";
import { FilterTabs, SearchField } from "@/components/ui/PageFilters";
import { portfolioData, publicationTypes, siteCopy, type Publication } from "@/data/portfolio";
import { formatDate } from "@/lib/format-date";

const options = [{ key: "", label: siteCopy.all } as const, ...publicationTypes];
const publications = [...portfolioData.publications].sort((a, b) => b.date.localeCompare(a.date));

export function PublicationsLibrary() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<Publication["type"] | "">("");
  const term = query.trim().toLowerCase();
  const results = publications.filter((publication) =>
    (!type || type === publication.type) &&
    [
      publication.title,
      publication.type,
      publication.summary,
      publication.venue,
      ...publication.topics,
      ...(publication.authors ?? []),
    ].some((value) => value?.toLowerCase().includes(term)),
  );

  return (
    <div className="space-y-4">
      <SearchField label={siteCopy.publicationSearch} value={query} onChange={setQuery} />
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <div className="min-w-0 flex-1 basis-[30rem]">
          <FilterTabs label={siteCopy.publicationFilters} options={options} value={type} onChange={setType} />
        </div>
        <p className="ml-auto text-sm text-muted-foreground">{siteCopy.newestFirst}</p>
      </div>
      {results.length === 0 ? (
        <div className="rounded border border-border bg-surface p-4 sm:p-5">
          <h2 className="text-xl font-bold">{publications.length ? siteCopy.noFilteredPublications : siteCopy.noPublications}</h2>
          {publications.length === 0 && <p className="mt-1 max-w-[48.75rem] text-muted-foreground">{siteCopy.publicationEmptyDetail}</p>}
        </div>
      ) : (
        <ul className="divide-y divide-border border-y border-border">
          {results.map(({ slug, title, type, date, authors, venue, status, summary, topics, url, codeUrl }) => (
            <li key={slug} id={`publication-${slug}`} className="page-anchor py-3">
              <h2 className="text-xl font-bold text-primary">
                <Link href={`/publications/${slug}/`} className="row-link inline-flex min-h-11 items-center">
                  {title}
                </Link>
              </h2>
              {authors && authors.length > 0 && (
                <p className="text-sm text-muted-foreground">
                  {authors.map((author, index) => (
                    <Fragment key={`${author}-${index}`}>
                      {index > 0 && ", "}
                      {author === portfolioData.personal.name ? (
                        <strong className="font-bold text-foreground">{author}</strong>
                      ) : author}
                    </Fragment>
                  ))}
                </p>
              )}
              <p className="text-sm text-muted-foreground">
                {type} · <time dateTime={date}>{formatDate(date)}</time>{venue && ` · ${venue}`}
              </p>
              {status && <p className="text-sm text-muted-foreground">{status}</p>}
              <p className="mt-1">{summary}</p>
              <p className="text-sm text-muted-foreground">{topics.join(" / ")}</p>
              {(url || codeUrl) && (
                <div className="mt-2 flex flex-wrap gap-x-6">
                  {url && (
                    <a href={url} target="_blank" rel="noopener noreferrer" className="action-primary">
                      {siteCopy.readPaper}
                    </a>
                  )}
                  {codeUrl && (
                    <a href={codeUrl} target="_blank" rel="noopener noreferrer" className="action-secondary">
                      {siteCopy.viewCode}
                    </a>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
