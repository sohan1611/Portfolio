import type { Metadata } from "next";
import Link from "next/link";
import { SearchButton } from "@/components/ui/SearchButton";
import { homeLink, navigation, siteCopy } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Page Not Found | Sohan Mandal",
  description: siteCopy.missingPage,
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-5 px-4 pb-12 pt-28 text-center">
      <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">{siteCopy.pageNotFound}</h1>
      <p className="max-w-md text-muted-foreground">{siteCopy.missingPage}</p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        {[navigation[0], homeLink].map((link) => (
          <Link key={link.href} href={link.href} className="inline-flex min-h-11 items-center rounded-md border border-border px-4 text-sm font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-1">
            {link.name}
          </Link>
        ))}
        <SearchButton />
      </div>
    </div>
  );
}
