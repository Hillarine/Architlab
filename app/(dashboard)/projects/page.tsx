import { Metadata } from "next";
import ProjectsPageContent from "@/components/projects/ProjectsPageContent";

export const metadata: Metadata = {
  title: "Projets - Architlab",
  description: "Gérez vos projets BTP",
};

export default function ProjectsPage() {
  return <ProjectsPageContent />;
}