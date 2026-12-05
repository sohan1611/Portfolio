import Link from "next/link";
import { LegacyHomeHashes } from "@/components/LegacyHomeHashes";
import { Hero } from "@/components/sections/Hero";
import { ContactLinks } from "@/components/ui/ContactLinks";
import { LiveDemoNotice } from "@/components/ui/LiveDemoNotice";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredProjects, navigation, portfolioData, siteCopy } from "@/data/portfolio";

const [work, , credentials, , contact] = navigation;
const linkClass = "w-fit rounded text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-1";

export default function Home() {
  return (
    <>
      <LegacyHomeHashes />
      <Hero />
      <Section id="selected-work" className="border-t border-border bg-muted/10 py-12 md:py-16">
        <Reveal className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <SectionHeading>{siteCopy.selectedWork}</SectionHeading>
          <Link href={work.href} className={linkClass}>{siteCopy.viewAllProjects(portfolioData.projects.length)}</Link>
        </Reveal>
        {featuredProjects.some((project) => project.demo === "Temporarily unavailable") && (
          <LiveDemoNotice className="mb-5" />
        )}
        <Reveal className="grid gap-4 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} flagship={project.slug === "aspirova"} />
          ))}
        </Reveal>
      </Section>
      <Section id="credential-preview" className="border-t border-border py-12 md:py-16">
        <Reveal className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading>{credentials.name}</SectionHeading>
            <Link href={credentials.href} className={linkClass}>{siteCopy.viewAllCredentials}</Link>
          </div>
          <ul className="divide-y divide-border rounded-lg border border-border bg-card">
            {portfolioData.achievements.slice(0, 2).map(({ title, issuer, programType }) => (
              <li key={title} className="grid gap-x-6 gap-y-1 px-4 py-3 text-sm sm:grid-cols-2">
                <p className="font-medium text-foreground">{title}</p>
                <p className="text-muted-foreground">{issuer}{programType && ` · ${programType}`}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>
      <Section id="connect" className="border-t border-border py-12 md:py-16">
        <Reveal className="space-y-5">
          <SectionHeading>{siteCopy.connect}</SectionHeading>
          <ContactLinks copyEmail />
          <Link href={contact.href} className={linkClass}>{siteCopy.contactPage}</Link>
        </Reveal>
      </Section>
    </>
  );
}
