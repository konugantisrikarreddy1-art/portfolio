import {
  ExternalLink,
  FileCode2,
  FolderGit2,
  Layers,
} from "lucide-react";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { PROJECTS, type ProjectLink } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

function ProjectLinkIcon({ variant }: { variant: ProjectLink["variant"] }) {
  if (variant === "primary") {
    return <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
  }
  if (variant === "secondary") {
    return <GitHubIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
  }
  return <FileCode2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
}

function getLinkClasses(variant: ProjectLink["variant"]) {
  if (variant === "primary") {
    return "border-emerald-500/40 bg-emerald-500/15 text-emerald-300 hover:border-emerald-400/70 hover:bg-emerald-500/25 hover:text-emerald-200";
  }
  if (variant === "secondary") {
    return "border-zinc-700 bg-zinc-950/70 text-zinc-200 hover:border-indigo-500/50 hover:text-indigo-300";
  }
  return "border-zinc-800 bg-zinc-950/50 text-zinc-300 hover:border-zinc-700 hover:bg-zinc-800/80 hover:text-zinc-100";
}

export function Projects() {
  return (
    <section
      id="projects"
      className="border-b border-zinc-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="02 // projects"
          title="Featured Projects"
          description="Production-oriented full-stack marketplaces and end-to-end machine learning pipelines."
          icon={FolderGit2}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-700 hover:bg-zinc-900/80 sm:p-7"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-1 font-mono text-xs text-indigo-300">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    {project.subtitle}
                  </span>
                  <span className="font-mono text-xs text-zinc-500">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="text-xl font-semibold tracking-tight text-zinc-50 sm:text-2xl">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {project.description}
                </p>

                {/* Key Highlights */}
                <div className="mt-5 rounded-xl border border-zinc-800/80 bg-zinc-950/50 p-4">
                  <p className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    Key Highlights
                  </p>
                  <ul className="space-y-2">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm text-zinc-300"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="mt-5">
                  <p className="mb-2 font-mono text-xs text-zinc-500">
                    Tech Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-zinc-800 bg-zinc-950/70 px-2.5 py-1 font-mono text-xs text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Project Links */}
              <div className="mt-6 border-t border-zinc-800/80 pt-5">
                <div className="flex flex-wrap gap-2.5">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60 ${getLinkClasses(
                        link.variant
                      )}`}
                    >
                      <ProjectLinkIcon variant={link.variant} />
                      <span>{link.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
