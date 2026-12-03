import { ArrowUpRight } from "lucide-react";
import { Project } from "@/data/projects";

export function ProjectEntry({ project }: { project: Project }) {
  return (
    <article>
      <div className="flex items-baseline justify-between gap-4 mb-3">
        <h3 className="font-serif text-md">{project.title}</h3>
        {project.codeUrl && (
          <a
            href={project.codeUrl}
            className="group inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-900 transition-colors duration-300 shrink-0"
            target="_blank"
            rel="noopener noreferrer"
          >
            <ArrowUpRight
              size={12}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
            />
            <span className="tracking-wider uppercase">Code</span>
          </a>
        )}
      </div>
      {project.imageUrl && (
        <figure className="mb-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.imageUrl}
            alt={project.imageAlt ?? project.title}
            loading="lazy"
            className="w-full rounded-lg"
          />
          {project.imageCaption && (
            <figcaption className="font-serif text-xs leading-relaxed text-zinc-500 mt-2">
              {project.imageCaption}
            </figcaption>
          )}
        </figure>
      )}
      <p className="font-serif text-sm leading-relaxed text-zinc-700">
        {project.summary}
      </p>
      {project.tags && (
        <div className="flex gap-2 mt-3 flex-wrap">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs text-zinc-600 px-2 py-1 bg-zinc-100 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
