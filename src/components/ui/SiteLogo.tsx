import { portfolioData } from "@/data/portfolio";

export function SiteLogo() {
  const initials = portfolioData.personal.name
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();

  return (
    <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#0B0F14] text-lg leading-none font-[800] text-[#F3F4F6]">
      {initials}
    </span>
  );
}
