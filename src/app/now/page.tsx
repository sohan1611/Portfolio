import { OnThisPage } from "@/components/OnThisPage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { nowLink, portfolioData, siteCopy } from "@/data/portfolio";
import { formatDate } from "@/lib/format-date";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(nowLink);

const { now } = portfolioData;
const sections = [
  { id: "current-focus", label: siteCopy.currentFocus },
  { id: "looking-ahead", label: siteCopy.lookingAhead },
];

export default function NowPage() {
  return (
    <div className="page-shell page-with-rail">
      <div className="min-w-0 max-w-[48.75rem] space-y-8">
        <Reveal once>
          <h1 className="page-title">{siteCopy.nowTitle}</h1>
          <p className="page-lead">{now.intro}</p>
        </Reveal>
        <section id={sections[0].id} className="page-anchor">
          <Reveal once>
            <SectionHeading>{siteCopy.currentFocus}</SectionHeading>
            <ul className="divide-y divide-border border-b border-border">
              {now.focus.map(({ title, detail }) => (
                <li key={title} className="flex flex-wrap items-start justify-between gap-x-5 gap-y-1 py-3">
                  <div>
                    <p className="font-bold text-primary">{title}</p>
                    <p className="text-muted-foreground">{detail}</p>
                  </div>
                  <span className="text-sm text-muted-foreground">{siteCopy.currentInterest}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
        <section id={sections[1].id} className="page-anchor">
          <Reveal once>
            <SectionHeading>{siteCopy.lookingAhead}</SectionHeading>
            <p className="pt-3 text-muted-foreground">{now.lookingAhead}</p>
            <p className="mt-6 rounded border border-border bg-surface p-3 font-mono text-xs text-muted-foreground">
              {siteCopy.lastUpdated}: <time dateTime={now.updated}>{formatDate(now.updated)}</time>
            </p>
          </Reveal>
        </section>
      </div>
      <OnThisPage sections={sections} />
    </div>
  );
}
