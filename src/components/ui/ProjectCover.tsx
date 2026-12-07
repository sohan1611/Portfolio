import Image from "next/image";
import { siteCopy, type Project } from "@/data/portfolio";
import { ProjectGraphic } from "./ProjectGraphic";

export function ProjectCover({ project, eager }: { project: Project; eager?: boolean }) {
  if (!project.previewImage) return <ProjectGraphic domain={project.domains[0]} />;

  return (
    <div className="aspect-[16/10] overflow-hidden rounded-md border border-border bg-surface transition-colors group-hover:border-primary">
      <Image
        src={project.previewImage}
        alt={siteCopy.previewAlt(project.title)}
        width={1200}
        height={750}
        loading={eager ? "eager" : "lazy"}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="size-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
    </div>
  );
}
