import ProjectDetailContent from "@/components/projects/ProjectDetailContent";
import { Metadata } from "next";


export const metadata: Metadata = {
  title: "Détail Projet - Architlab",
};

export default function ProjectDetailPage({
  params,
}: {
  params: { projectId: string };
}) {
  return <ProjectDetailContent projectId={params.projectId} />;
}