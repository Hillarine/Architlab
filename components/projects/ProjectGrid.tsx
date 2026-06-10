"use client";

import { ProjectCardData } from "@/types/project";
import ProjectCard from "./ProjectCard";
import CreateProjectCard from "./CreateProjectCard";

interface ProjectGridProps {
  projects: ProjectCardData[];
  onProjectClick: (projectId: string) => void;
  onCreateProject: () => void;
}

export default function ProjectGrid({
  projects,
  onProjectClick,
  onCreateProject,
}: ProjectGridProps) {
  return (
    <>
    <div className={"grid"}>
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          onClick={() => onProjectClick(project.id)}
        />
      ))}
      <CreateProjectCard onClick={onCreateProject} />
    </div>

    <style jsx>{`
        .grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        @media (max-width: 1200px) {
          .grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}