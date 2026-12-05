import { portfolioData, siteCopy } from "@/data/portfolio";
import { CopyEmailButton } from "./CopyEmailButton";

export function ContactLinks({ copyEmail = false }: { copyEmail?: boolean }) {
  const { email, github, linkedin } = portfolioData.personal;
  const linkClass = "break-words rounded text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-1";

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
      <a href={`mailto:${email}`} className={linkClass}>{email}</a>
      <a href={linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>{siteCopy.linkedIn}</a>
      <a href={github} target="_blank" rel="noopener noreferrer" className={linkClass}>{siteCopy.github}</a>
      {copyEmail && <CopyEmailButton />}
    </div>
  );
}
