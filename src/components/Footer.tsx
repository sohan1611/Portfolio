"use client";

import Link from "next/link";
import { navigation, portfolioData, siteCopy } from "@/data/portfolio";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Mail } from "lucide-react";
import { Reveal } from "./ui/Reveal";

export function Footer() {
  return (
    <footer className="w-full border-t border-border bg-background py-8">
      <Reveal>
        <div className="mx-auto flex max-w-content flex-col items-center justify-center px-4 md:px-6 space-y-4">
          <nav aria-label={siteCopy.footer} className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {navigation.map((link) => (
              <Link key={link.href} href={link.href} className="rounded text-sm text-muted-foreground hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-1">
                {link.name}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-6">
            <a href={`mailto:${portfolioData.personal.email}`} className="inline-flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" aria-label={siteCopy.email}>
              <Mail className="h-5 w-5" />
            </a>
            <a href={portfolioData.personal.github} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" aria-label={siteCopy.github}>
              <FaGithub className="h-5 w-5" />
            </a>
            <a href={portfolioData.personal.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" aria-label={siteCopy.linkedIn}>
              <FaLinkedin className="h-5 w-5" />
            </a>
          </div>
          <p className="text-sm font-display text-muted-foreground/80 tracking-wide text-center">
            © {new Date().getFullYear()} {portfolioData.personal.name}. {siteCopy.rightsReserved}
          </p>
        </div>
      </Reveal>
    </footer>
  );
}
