"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ProjectCardData } from "@/types/project";
import ProjectsHeader from "./ProjectsHeader";
import ProjectFilters from "./ProjectFilters";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ProjectGrid from "./ProjectGrid";

// Mock data
const mockProjects: ProjectCardData[] = [
  {
    id: "1",
    name: "Résidence Horizon - Bloc A",
    description: "Construction d'un ensemble résidentiel de 45 logements avec parking souterrain et espaces verts communs.",
    coverImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400",
    phase: "PRO",
    visibility: "private",
    status: "active",
    members: [
      { id: "1", name: "Marc A.", avatar: "https://i.pravatar.cc/28?img=1", role: "owner" },
      { id: "2", name: "Sophie L.", avatar: "https://i.pravatar.cc/28?img=2", role: "editor" },
    ],
    totalMembers: 14,
    filesCount: 124,
    versionsCount: 8,
    lastModified: "il y a 2h",
    owner: "organization",
  },
  {
    id: "2",
    name: "Centre Culturel Luma",
    description: "Réhabilitation d'un ancien entrepôt industriel en centre d'art contemporain avec salle de spectacle.",
    coverImage: "https://images.unsplash.com/photo-1555636222-cae831e670b3?w=400",
    phase: "EXE",
    visibility: "public",
    status: "active",
    members: [
      { id: "1", name: "Marc A.", avatar: "https://i.pravatar.cc/28?img=3", role: "owner" },
    ],
    totalMembers: 5,
    filesCount: 45,
    versionsCount: 23,
    lastModified: "Hier",
    owner: "personal",
  },
  {
    id: "3",
    name: "Villa Séquoia",
    description: "Conception d'une villa bioclimatique à structure bois avec autonomie énergétique complète.",
    coverImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400",
    phase: "APS",
    visibility: "private",
    status: "active",
    members: [
      { id: "1", name: "Marc A.", avatar: "https://i.pravatar.cc/28?img=4", role: "owner" },
      { id: "2", name: "Julie P.", avatar: "https://i.pravatar.cc/28?img=5", role: "editor" },
      { id: "3", name: "Tom B.", avatar: "https://i.pravatar.cc/28?img=6", role: "viewer" },
    ],
    totalMembers: 3,
    filesCount: 12,
    versionsCount: 2,
    lastModified: "3 jours",
    owner: "personal",
  },
  {
    id: "4",
    name: "Passerelle des Arts",
    description: "Étude structurelle pour le franchissement piéton d'un axe routier majeur en centre-ville.",
    coverImage: "https://images.unsplash.com/photo-1545893835-abaa50cbe628?w=400",
    phase: "APD",
    visibility: "public",
    status: "active",
    members: [
      { id: "1", name: "Marc A.", avatar: "https://i.pravatar.cc/28?img=7", role: "owner" },
    ],
    totalMembers: 9,
    filesCount: 89,
    versionsCount: 14,
    lastModified: "1 semaine",
    owner: "organization",
  },
];

type FilterTab = "all" | "personal" | "organization";

export default function ProjectsPageContent() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<FilterTab>("all");

  const filteredProjects = mockProjects.filter((project) => {
    if (activeTab === "all") return true;
    return project.owner === activeTab;
  });

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Projets" },
        ]}
        onNavigate={(href) => router.push(href)}
      />

      <ProjectsHeader
        onNewProject={() => {
          console.log("New project");
        }}
      />

      <ProjectFilters
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <ProjectGrid
        projects={filteredProjects}
        onProjectClick={(id) => router.push(`/projects/${id}`)}
        onCreateProject={() => console.log("Create")}
      />
    </>
  );
}