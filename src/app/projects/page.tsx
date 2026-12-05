import { WorkCatalogue } from "@/components/WorkCatalogue";
import { Reveal } from "@/components/ui/Reveal";
import { projectsLink } from "@/data/portfolio";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(projectsLink);

export default function ProjectsPage() {
  return (
    <div className="page-shell">
      <Reveal once>
        <h1 className="page-title">{projectsLink.name}</h1>
        <p className="page-lead">{projectsLink.description}</p>
      </Reveal>
      <WorkCatalogue />
    </div>
  );
}
