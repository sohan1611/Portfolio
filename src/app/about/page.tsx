import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import { GitHubActivity } from "@/components/sections/GitHubActivity";
import { Skills } from "@/components/sections/Skills";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { navigation, portfolioData, siteCopy } from "@/data/portfolio";
import { pageMetadata } from "@/lib/page-metadata";

const [, about] = navigation;
export const metadata = pageMetadata(about);

export default function AboutPage() {
  return (
    <>
      <Section id="about" className="pb-12 pt-28 md:pb-16 md:pt-32">
        <Reveal className="max-w-3xl space-y-5">
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{about.name}</h1>
          <About />
        </Reveal>
      </Section>
      <Education />
      <Skills />
      <Section id="current-focus" className="border-t border-border">
        <Reveal className="space-y-5">
          <SectionHeading>{siteCopy.currentFocus}</SectionHeading>
          <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
            {portfolioData.futureGoals.map((goal) => <li key={goal}>{goal}</li>)}
          </ul>
        </Reveal>
      </Section>
      <GitHubActivity />
    </>
  );
}
