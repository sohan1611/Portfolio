import Link from "next/link";
import { Brain, Sparkles } from "lucide-react";
import { OnThisPage } from "@/components/OnThisPage";
import { GitHubActivity } from "@/components/sections/GitHubActivity";
import { SkillCard, skillGroupIcon } from "@/components/sections/SkillCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutLink, portfolioData, siteCopy } from "@/data/portfolio";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(aboutLink);

const { about, education, skillGroups, skillsInPractice, interests, currentlyLearning, aboutAchievements } = portfolioData;
const sections = [
  { id: "about", label: siteCopy.introduction },
  { id: "education", label: siteCopy.education },
  { id: "skills", label: siteCopy.engineeringSkills },
  { id: "interests", label: siteCopy.interestsAndLearning },
  { id: "achievements", label: siteCopy.achievements },
  { id: "github", label: siteCopy.githubActivity.heading },
];

export default function AboutPage() {
  return (
    <div className="page-shell page-with-rail">
      <div className="page-stack">
        <header id={sections[0].id} className="page-anchor">
          <Reveal once>
            <h1 className="page-title">{siteCopy.aboutTitle}</h1>
            <p className="page-lead">{about.intro}</p>
            <p className="mt-2">{about.content}</p>
          </Reveal>
        </header>
        <section id={sections[1].id} className="page-anchor">
          <Reveal once>
            <SectionHeading>{siteCopy.education}</SectionHeading>
            <ul className="divide-y divide-border">
              {education.map((item) => (
                <li key={item.institution} className="py-3">
                  <p className="font-bold text-primary">{item.fullDegree}</p>
                  <p className="text-muted-foreground">{item.institution} / {item.duration} / {siteCopy.cgpa} {item.cgpa}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
        <section id={sections[2].id} className="page-anchor">
          <Reveal once>
            <SectionHeading>{siteCopy.engineeringSkills}</SectionHeading>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {Object.entries(skillGroups).map(([title, items]) => (
                <SkillCard key={title} title={title} items={items} icon={skillGroupIcon(title)} />
              ))}
            </div>
            <h3 className="mt-10 text-lg font-bold">{siteCopy.skillsInPractice}</h3>
            <p className="text-sm text-muted-foreground">{siteCopy.skillsInPracticeNote}</p>
            <dl className="mt-3 divide-y divide-border border-y border-border">
              {skillsInPractice.map(({ skill, projects }) => (
                <div key={skill} className="grid gap-x-6 py-1.5 sm:grid-cols-[13rem_1fr] sm:items-center">
                  <dt className="pt-2 font-bold sm:pt-0">{skill}</dt>
                  <dd className="flex flex-wrap gap-x-5">
                    {projects.map((slug) => {
                      const project = portfolioData.projects.find((item) => item.slug === slug);
                      if (!project) throw new Error(`Unknown project slug in skillsInPractice: ${slug}`);

                      return (
                        <Link key={slug} href={`/projects/${slug}/`} className="row-link inline-flex min-h-11 items-center">
                          {project.title}
                        </Link>
                      );
                    })}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </section>
        <section id={sections[3].id} className="page-anchor">
          <Reveal once>
            <SectionHeading>{siteCopy.interestsAndLearning}</SectionHeading>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <SkillCard title={siteCopy.areasOfInterest} items={interests} icon={Brain} />
              <SkillCard title={siteCopy.currentlyLearning} items={currentlyLearning} icon={Sparkles} />
            </div>
          </Reveal>
        </section>
        <section id={sections[4].id} className="page-anchor">
          <Reveal once>
            <SectionHeading>{siteCopy.achievements}</SectionHeading>
            <ul className="divide-y divide-border">
              {aboutAchievements.map(({ title, href }) => (
                <li key={href}><Link href={href} className="row-link flex min-h-11 items-center py-2.5">{title}</Link></li>
              ))}
            </ul>
          </Reveal>
        </section>
        <GitHubActivity />
      </div>
      <OnThisPage sections={sections} />
    </div>
  );
}
