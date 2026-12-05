import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { contactLink, portfolioData, projectsLink, siteCopy } from "@/data/portfolio";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(contactLink);

const { personal } = portfolioData;
const profiles = [
  { label: siteCopy.linkedIn, url: personal.linkedin },
  { label: siteCopy.github, url: personal.github },
];

export default function ContactPage() {
  return (
    <div className="page-shell">
      <div className="max-w-[48.75rem] space-y-7">
        <Reveal once>
          <h1 className="page-title">{siteCopy.connect}</h1>
          <p className="page-lead">{contactLink.description}</p>
        </Reveal>
        <Reveal once>
          <dl className="divide-y divide-border border-b border-border">
            <div className="grid items-start gap-x-4 py-3 sm:grid-cols-[minmax(0,1fr)_auto]">
              <dt className="font-bold text-primary">{siteCopy.email}</dt>
              <dd className="min-w-0 sm:col-start-1 sm:row-start-2">
                <a href={`mailto:${personal.email}`} className="action-secondary break-all">{personal.email}</a>
              </dd>
              <dd className="flex min-w-0 flex-wrap sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:max-w-60 sm:justify-end">
                <CopyEmailButton />
              </dd>
            </div>
            {profiles.map(({ label, url }) => (
              <div key={label} className="grid items-start gap-x-4 py-3 sm:grid-cols-[minmax(0,1fr)_auto]">
                <dt className="font-bold text-primary">{label}</dt>
                <dd className="text-sm break-all text-muted-foreground sm:col-start-1 sm:row-start-2">{url.replace(/^https:\/\/(?:www\.)?/, "")}</dd>
                <dd className="sm:col-start-2 sm:row-span-2 sm:row-start-1">
                  <a className="action-primary" href={url} target="_blank" rel="noopener noreferrer" aria-label={`${siteCopy.openProfile} · ${label}`}>{siteCopy.openProfile}</a>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <section>
          <Reveal once>
            <SectionHeading>{siteCopy.interestedInWork}</SectionHeading>
            <p className="mt-3 text-muted-foreground">{siteCopy.contactPrompt}</p>
            <div className="mt-3 flex flex-wrap gap-x-6">
              <Link className="action-primary" href={projectsLink.href}>{siteCopy.exploreWork} <ArrowRight size={16} aria-hidden="true" /></Link>
              <a className="action-secondary" href={personal.resumeUrl} download>{siteCopy.downloadResume}</a>
            </div>
          </Reveal>
        </section>
      </div>
    </div>
  );
}
