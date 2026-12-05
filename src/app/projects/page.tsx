import { WorkCatalogue } from "@/components/WorkCatalogue";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { navigation, siteCopy } from "@/data/portfolio";
import { pageMetadata } from "@/lib/page-metadata";

const work = navigation[0];
export const metadata = pageMetadata(work);

export default function WorkPage() {
  return (
    <Section id="work" className="pt-28 md:pt-32">
      <Reveal className="mb-8 space-y-3">
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{work.name}</h1>
        <p className="text-muted-foreground">{siteCopy.workIntro}</p>
      </Reveal>
      <WorkCatalogue />
    </Section>
  );
}
