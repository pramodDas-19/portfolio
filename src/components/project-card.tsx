"use client";

import Image from "next/image";
import Link from "next/link";
import { Project } from "@/types/project";
import { ExternalLink, ArrowRight } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  priority?: boolean;
}

export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  const desktopImg =
    project.images.find((img) => img.kind === "desktop") || project.images[0];

  return (
    <article className="group relative flex flex-col rounded-2xl border border-sand-300/80 dark:border-coastal-800 bg-sand-50/70 dark:bg-coastal-900/60 overflow-hidden shadow-sm hover:shadow-xl dark:hover:shadow-2xl dark:hover:shadow-black/40 transition-all duration-300">
      {/* Hero Screenshot Frame — Clicking opens the Live Site */}
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block relative w-full aspect-[16/10] sm:aspect-[16/11] bg-sand-200/50 dark:bg-coastal-950/80 overflow-hidden border-b border-sand-200 dark:border-coastal-800/80 group/preview"
        title={`Visit live site for ${project.name}`}
      >
        {/* Device top chrome / mockup bar */}
        <div className="absolute top-0 left-0 right-0 z-20 h-7 bg-sand-100/90 dark:bg-coastal-950/90 backdrop-blur-sm border-b border-sand-200/60 dark:border-coastal-800/60 px-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-clay-400/80" />
            <span className="w-2 h-2 rounded-full bg-sand-400/80" />
            <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
          </div>
          <div className="text-[10px] font-mono tracking-tight text-coastal-600/70 dark:text-sand-400/70 truncate max-w-[200px]">
            {project.liveUrl.replace(/^https?:\/\//, "")}
          </div>
          <ExternalLink className="w-3 h-3 text-coastal-500/70 dark:text-sand-400/70 group-hover/preview:text-coastal-900 dark:group-hover/preview:text-sand-100 transition-colors" />
        </div>

        {/* Clean, static image preview */}
        <div className="relative w-full h-full pt-7 overflow-hidden">
          <div className="relative w-full h-full overflow-hidden">
            <Image
              src={desktopImg.src}
              alt={desktopImg.alt}
              width={1440}
              height={900}
              priority={priority}
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/preview:scale-[1.02]"
            />
          </div>
        </div>
      </a>

      {/* Card Content */}
      <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-5">
        <div className="space-y-3">
          {/* Header Row: Client Type Badge & Live Indicator */}
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center px-2.5 py-0.8 rounded-full text-xs font-semibold bg-sand-200/80 dark:bg-coastal-800 text-coastal-900 dark:text-sand-200">
              {project.clientType}
            </span>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:underline"
              title={`Visit ${project.name} live site`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Live Site</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Project Name — Links to Live Site */}
          <h2 className="font-display text-2xl font-bold text-coastal-950 dark:text-sand-50 transition-colors">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-coastal-600 dark:hover:text-coastal-300 inline-flex items-center gap-2 group/title"
            >
              <span>{project.name}</span>
              <ExternalLink className="w-4 h-4 opacity-0 group-hover/title:opacity-100 transition-opacity" />
            </a>
          </h2>

          {/* One-line result / summary */}
          <p className="text-sm text-coastal-800/85 dark:text-sand-300/85 line-clamp-2 leading-relaxed">
            {project.summary}
          </p>
        </div>

        {/* Footer: Tech Stack Tags & CTAs (Primary Live Site, Secondary Case Study) */}
        <div className="pt-3 border-t border-sand-200/80 dark:border-coastal-800/60 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {project.stack.slice(0, 3).map((tech, idx) => (
              <span
                key={idx}
                className="text-[11px] font-mono font-medium px-2 py-0.5 rounded-md bg-sand-100 dark:bg-coastal-950 text-coastal-700 dark:text-sand-400 border border-sand-200/60 dark:border-coastal-800/60"
              >
                {tech}
              </span>
            ))}
            {project.stack.length > 3 && (
              <span className="text-[11px] font-mono text-coastal-500 dark:text-sand-500">
                +{project.stack.length - 3}
              </span>
            )}
          </div>

          {/* Actions: Secondary Case Study, Primary Visit Live Site */}
          <div className="flex items-center gap-2.5">
            <Link
              href={`/work/${project.slug}`}
              className="inline-flex items-center gap-1 text-xs font-semibold text-coastal-700 dark:text-sand-300 hover:text-coastal-950 dark:hover:text-sand-100 transition-colors py-1.5 px-2.5 rounded hover:bg-sand-200/60 dark:hover:bg-coastal-800/60"
              title={`Read case study for ${project.name}`}
            >
              <span>Case Study</span>
              <ArrowRight className="w-3 h-3 text-clay-600 dark:text-clay-400" />
            </Link>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-coastal-900 dark:bg-sand-100 text-sand-50 dark:text-coastal-950 font-semibold text-xs shadow-sm hover:bg-coastal-800 dark:hover:bg-sand-200 transition-all hover:scale-[1.02] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-coastal-500"
            >
              <span>Visit Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

