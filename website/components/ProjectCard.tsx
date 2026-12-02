"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { ProjectSelection } from "./ProjectModal";
import type { Project } from "@/lib/projects";
import GlassFolder, { type ArtRecipe, type FolderFile } from "./GlassFolder";
import { mednowArt, filmArt, cretoxArt, filmFolderArt } from "@/lib/project-art";
import { withBasePath } from "@/lib/asset-path";

interface ProjectCardProps {
  project: Project;
  locale: "ua" | "en";
  exploreLabel: string;
  onSelect: (selection: ProjectSelection) => void;
  index: number;
  activeFileName?: string;
}

const artByProject: Record<string, ArtRecipe> = { mednow: mednowArt, "film-websites": filmFolderArt, "cretox-thermal": cretoxArt };
const glowByProject: Record<string, string> = { mednow: "50, 190, 110", "film-websites": "155, 102, 213", "cretox-thermal": "255, 106, 0", shelter: "126, 255, 40" };

export function ProjectCard({
  project,
  locale,
  exploreLabel,
  onSelect,
  index,
  activeFileName,
}: ProjectCardProps) {
  const container = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(300);
  const shelter = project.id === "shelter";
  const art = artByProject[project.id];
  const image = shelter ? withBasePath("/folder-art/shelter-icon.png") : undefined;
  const files: FolderFile[] = project.id === "film-websites"
    ? project.links.map((link, fileIndex) => ({ name: link.label, meta: locale === "ua" ? "Вебсайт" : "Website", art: filmArt[fileIndex], href: link.href }))
    : [{ name: project.title, meta: exploreLabel, art, image }];

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.min(340, entry.contentRect.width));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      className={`project-folder min-w-0 ${project.id === "film-websites" ? "project-folder-film" : ""}`}
      style={{ "--folder-glow": glowByProject[project.id] } as CSSProperties}
    >
      <div ref={container} className="w-full flex justify-center">
        <GlassFolder
          key={`${locale}:${project.id}:${files.length}`}
          label={project.title}
          meta={project.category[locale]}
          tone="dark"
          art={art ?? "none"}
          image={image}
          className={shelter ? "shelter-folder" : undefined}
          seed={index + 3}
          action="none"
          width={width}
          appear={false}
          files={files}
          open={activeFileName ? true : undefined}
          hiddenFileName={activeFileName}
          onFileSelect={(file, _, origin) => onSelect({ project, file, origin, viewportWidth: window.innerWidth, viewportHeight: window.innerHeight })}
        />
      </div>

    </article>
  );
}
