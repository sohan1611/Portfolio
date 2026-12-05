import Link from "next/link";
import { ContactLinks } from "@/components/ui/ContactLinks";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { navigation, portfolioData } from "@/data/portfolio";
import { pageMetadata } from "@/lib/page-metadata";

const [, , , resume, contact] = navigation;
export const metadata = pageMetadata(contact);

export default function ContactPage() {
  return (
    <Section id="contact" className="pt-28 md:pt-32">
      <Reveal className="space-y-6">
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{contact.name}</h1>
        <p className="text-muted-foreground">{portfolioData.personal.availability}</p>
        <ContactLinks copyEmail />
        <Link href={resume.href} className="inline-block rounded text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-1">
          {resume.name}
        </Link>
      </Reveal>
    </Section>
  );
}
