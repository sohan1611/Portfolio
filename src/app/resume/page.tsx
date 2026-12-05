import Link from "next/link";
import { ContactLinks } from "@/components/ui/ContactLinks";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ViewResumeButton } from "@/components/ui/ViewResumeButton";
import { featuredProjects, navigation, portfolioData, siteCopy } from "@/data/portfolio";
import { pageMetadata } from "@/lib/page-metadata";

const [, , credentials, resume] = navigation;
export const metadata = pageMetadata(resume);

const { achievements, education, personal, skills } = portfolioData;
const updated = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
}).format(new Date(personal.resumeUpdated));

const resumeSkills = [
  { label: siteCopy.programmingLanguages, items: skills.programmingLanguages },
  { label: siteCopy.frameworks, items: skills.frameworks },
  { label: siteCopy.databases, items: skills.databases },
  { label: siteCopy.ai, items: skills.ai },
];

const buttonClass = "inline-flex min-h-11 items-center rounded-md border border-border px-4 text-sm font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-1";

export default function ResumePage() {
  return (
    <Section id="resume" className="resume-page pt-28 md:pt-32">
      <div className="max-w-3xl space-y-9">
        <Reveal className="space-y-4">
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{resume.name}</h1>
          <p className="text-muted-foreground">{siteCopy.updated} <time dateTime={personal.resumeUpdated}>{updated}</time></p>
          <div className="resume-actions flex flex-wrap gap-3">
            <ViewResumeButton className={buttonClass} label={siteCopy.viewResume} />
            <a href={personal.resumeUrl} download className={buttonClass}>{siteCopy.downloadPdf}</a>
          </div>
          <ContactLinks />
        </Reveal>
        <section className="space-y-4">
          <SectionHeading>{siteCopy.education}</SectionHeading>
          {education.map((item) => (
            <div key={item.institution} className="space-y-1">
              <h3 className="font-semibold text-foreground">{item.degree}</h3>
              <p className="text-muted-foreground">{item.institution} · {item.duration}</p>
              <p className="text-muted-foreground">{siteCopy.cgpa}: {item.cgpa}</p>
            </div>
          ))}
        </section>
        <section className="space-y-4">
          <SectionHeading>{siteCopy.selectedProjects}</SectionHeading>
          <ul className="space-y-3">
            {featuredProjects.map((project) => (
              <li key={project.slug}>
                <Link href={`/projects/${project.slug}/`} className="rounded font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-1">
                  {project.title}
                </Link>
                <p className="text-muted-foreground">{project.summary}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="space-y-4">
          <SectionHeading>{siteCopy.skills}</SectionHeading>
          <dl className="space-y-3">
            {resumeSkills.map(({ label, items }) => (
              <div key={label}>
                <dt className="font-semibold text-foreground">{label}</dt>
                <dd className="text-muted-foreground">{items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="space-y-4">
          <SectionHeading>{credentials.name}</SectionHeading>
          <ul className="space-y-2 text-muted-foreground">
            {achievements.map(({ title, issuer }) => <li key={title}>{title} · {issuer}</li>)}
          </ul>
        </section>
      </div>
    </Section>
  );
}
