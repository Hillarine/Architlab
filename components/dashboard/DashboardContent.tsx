"use client";

import { Project, ActivityItem, projects } from "@/types/project";
import ActivityFeed from "./ActivityFeed";
import ProjectsTable from "./ProjectsTable";
import QuickActions from "./QuickActions";
import StatCard from "./StatCard";
import WelcomeBanner from "./WelcomeBanner";

const mockActivities: ActivityItem[] = [
  {
    id: "1",
    type: "comment",
    title: "Nouveau commentaire sur",
    fileName: "Devis global",
    timestamp: "Hier",
    projectName: "Parking Centre-Ville",
    iconBg: "#E0E3E5",
  },
  {
    id: "2",
    type: "upload",
    title: "Vous avez uploadé",
    fileName: "Plan_Final_v2.dwg",
    timestamp: "il y a 2h",
    projectName: "Projet Belle-Vue",
    iconBg: "#1B4D89",
  },
  {
    id: "3",
    type: "edit",
    title: "Sophie L. a modifié",
    fileName: "Structure.pdf",
    timestamp: "il y a 5h",
    projectName: "Extension Mairie",
    iconBg: "#D5E4F7",
  },
];

export default function DashboardContent() {
  const handleNewProject = () => {
    console.log("New project clicked");
  };

  return (
    <>
      <WelcomeBanner
        userName="Marc-Antoine"
        date="Lundi 24 Mai 2024"
        onNewProject={handleNewProject}
      />

          <div className="grid">
            <StatCard label="Projets actifs" value={12} type="projects" />
            <StatCard label="Fichiers uploadés" value={156} type="files" />
            <StatCard
                label="Stockage"
                value={0}
                type="storage"
                storageUsed={7.2}
                storageTotal={10}
            />
            <StatCard
                label="Collaborateurs"
                value={5}
                type="collaborators"
                collaborators={[
                { name: "Alice D.", src: "https://picsum.photos/seed/a/28/28" },
                { name: "Marc L.", src: "https://picsum.photos/seed/b/28/28" },
                { name: "Sophie R.", src: "https://picsum.photos/seed/c/28/28" },
                ]}
            />
          </div>

      <div className="contentGrid">
        <ProjectsTable
          projects={projects}
          onViewAll={() => console.log("View all")}
        />

        <div className="rightColumn">
          <ActivityFeed activities={mockActivities} />
          <QuickActions />
        </div>
      </div>

      <style jsx>{`
        .contentGrid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 24px;
        }
            
        .rightColumn {
          display: flex;
          flex-direction: column;
          gap: 32px;
        }

        .grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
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
            
        @media (max-width: 1200px) {
          .contentGrid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}